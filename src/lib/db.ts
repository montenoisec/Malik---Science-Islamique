/**
 * Base locale (IndexedDB via Dexie).
 *
 * Toute la progression de l'utilisateur vit ici, sur son appareil : aucun
 * compte, aucun serveur. La sauvegarde se fait par export/import de fichier
 * (voir `exportProgress` / `importProgress`).
 */

import Dexie, { type Table } from 'dexie';
import { newCard, type SrsState } from './srs';
import type { Routine } from './routines';

/** Types de cartes gérés par la file de révision unique. */
export type CardKind = 'lettre' | 'racine' | 'nom' | 'verset' | 'hadith' | 'doua';

/**
 * Une carte de révision, quel que soit le module.
 * `id` est composé : "lettre:ع", "racine:كتب", "nom:1", "verset:2:255"…
 */
export interface Card {
  id: string;
  kind: CardKind;
  /** Référence dans le module d'origine (racine arabe, clé de verset, etc.). */
  ref: string;
  srs: SrsState;
  /** Ajout manuel au deck par l'utilisateur. */
  addedAt: number;
}

/** Progression de mémorisation d'une sourate. */
export interface HifdhEntry {
  surah: number;
  /** Versets déclarés mémorisés. */
  memorized: number[];
  /** Dernier verset travaillé, pour reprendre où l'on s'est arrêté. */
  lastVerse: number;
  updatedAt: number;
}

/** Marque-page et notes personnelles sur un verset. */
export interface Bookmark {
  id: string; // "2:255"
  surah: number;
  verse: number;
  note: string | null;
  createdAt: number;
}

/** Journal quotidien — alimente la série de jours et les statistiques. */
export interface DayLog {
  /** Date au format "AAAA-MM-JJ", en heure locale. */
  date: string;
  reviews: number;
  versesRead: number;
  newCards: number;
}

export interface Setting {
  key: string;
  value: unknown;
}

/**
 * Accomplissement d'une routine un jour donné.
 * La clé composée `routineId|date` permet un seul enregistrement par jour.
 */
export interface RoutineLog {
  id: string;
  routineId: string;
  /** "AAAA-MM-JJ", heure locale. */
  date: string;
  /** Étapes terminées, par identifiant. */
  faites: string[];
  /** Horodatage de l'achèvement complet, nul tant que la routine est en cours. */
  termineeLe: number | null;
}

class MalikDB extends Dexie {
  cards!: Table<Card, string>;
  hifdh!: Table<HifdhEntry, number>;
  bookmarks!: Table<Bookmark, string>;
  days!: Table<DayLog, string>;
  settings!: Table<Setting, string>;
  routines!: Table<Routine, string>;
  routineLogs!: Table<RoutineLog, string>;

  constructor() {
    super('malik');
    this.version(1).stores({
      cards: 'id, kind, srs.due, ref',
      hifdh: 'surah, updatedAt',
      bookmarks: 'id, surah, createdAt',
      days: 'date',
      settings: 'key',
    });

    // v2 : ajout des routines. Dexie conserve les données existantes.
    this.version(2).stores({
      routines: 'id, moment, active',
      routineLogs: 'id, routineId, date',
    });
  }
}

export const db = new MalikDB();

// ---------------------------------------------------------------------------
// Cartes de révision
// ---------------------------------------------------------------------------

export function cardId(kind: CardKind, ref: string): string {
  return `${kind}:${ref}`;
}

/** Ajoute une carte au deck si elle n'y est pas déjà. Renvoie true si créée. */
export async function addCard(kind: CardKind, ref: string): Promise<boolean> {
  const id = cardId(kind, ref);
  const existing = await db.cards.get(id);
  if (existing) return false;

  await db.cards.add({ id, kind, ref, srs: newCard(), addedAt: Date.now() });
  await bumpToday({ newCards: 1 });
  return true;
}

export async function removeCard(kind: CardKind, ref: string): Promise<void> {
  await db.cards.delete(cardId(kind, ref));
}

export async function saveCardState(id: string, srs: SrsState): Promise<void> {
  await db.cards.update(id, { srs });
  await bumpToday({ reviews: 1 });
}

/**
 * Cartes à réviser maintenant, les plus en retard d'abord.
 * `kind` restreint à un module ; sans lui, c'est la file globale.
 */
export async function dueCards(kind?: CardKind, limit = 100): Promise<Card[]> {
  const now = Date.now();
  const collection = kind ? db.cards.where('kind').equals(kind) : db.cards.toCollection();
  const all = await collection.toArray();
  return all
    .filter((c) => c.srs.due <= now)
    .sort((a, b) => a.srs.due - b.srs.due)
    .slice(0, limit);
}

// ---------------------------------------------------------------------------
// Journal quotidien
// ---------------------------------------------------------------------------

/** Clé du jour en heure locale — `toISOString()` décalerait la date le soir. */
export function todayKey(d: Date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export async function bumpToday(delta: Partial<Omit<DayLog, 'date'>>): Promise<void> {
  const date = todayKey();
  await db.transaction('rw', db.days, async () => {
    const current = (await db.days.get(date)) ?? {
      date,
      reviews: 0,
      versesRead: 0,
      newCards: 0,
    };
    await db.days.put({
      date,
      reviews: current.reviews + (delta.reviews ?? 0),
      versesRead: current.versesRead + (delta.versesRead ?? 0),
      newCards: current.newCards + (delta.newCards ?? 0),
    });
  });
}

/** Nombre de jours consécutifs avec au moins une activité, aujourd'hui inclus. */
export async function currentStreak(): Promise<number> {
  const logs = await db.days.toArray();
  const active = new Set(
    logs.filter((l) => l.reviews > 0 || l.versesRead > 0).map((l) => l.date)
  );
  if (active.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();

  // Une journée entamée mais sans activité ne casse pas la série avant minuit.
  if (!active.has(todayKey(cursor))) cursor.setDate(cursor.getDate() - 1);

  while (active.has(todayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

// ---------------------------------------------------------------------------
// Hifdh
// ---------------------------------------------------------------------------

export async function markMemorized(surah: number, verse: number, done: boolean): Promise<void> {
  await db.transaction('rw', db.hifdh, async () => {
    const entry = (await db.hifdh.get(surah)) ?? {
      surah,
      memorized: [],
      lastVerse: verse,
      updatedAt: Date.now(),
    };
    const set = new Set(entry.memorized);
    if (done) set.add(verse);
    else set.delete(verse);

    await db.hifdh.put({
      surah,
      memorized: [...set].sort((a, b) => a - b),
      lastVerse: verse,
      updatedAt: Date.now(),
    });
  });
}

// ---------------------------------------------------------------------------
// Routines
// ---------------------------------------------------------------------------

function cleLog(routineId: string, date = todayKey()): string {
  return `${routineId}|${date}`;
}

export async function enregistrerRoutine(routine: Routine): Promise<void> {
  await db.routines.put(routine);
}

export async function supprimerRoutine(id: string): Promise<void> {
  await db.transaction('rw', db.routines, db.routineLogs, async () => {
    await db.routines.delete(id);
    // On efface aussi l'historique : garder des logs orphelins fausserait les
    // statistiques de l'accueil.
    const logs = await db.routineLogs.where('routineId').equals(id).toArray();
    await db.routineLogs.bulkDelete(logs.map((l) => l.id));
  });
}

/** Journal du jour pour une routine, créé à la volée s'il n'existe pas. */
export async function logDuJour(routineId: string): Promise<RoutineLog> {
  const id = cleLog(routineId);
  const existant = await db.routineLogs.get(id);
  if (existant) return existant;

  return { id, routineId, date: todayKey(), faites: [], termineeLe: null };
}

/**
 * Coche ou décoche une étape.
 * `total` sert à détecter l'achèvement et à le journaliser une seule fois.
 */
export async function basculerEtape(
  routineId: string,
  etapeId: string,
  total: number
): Promise<void> {
  const id = cleLog(routineId);

  await db.transaction('rw', db.routineLogs, db.days, async () => {
    const log = (await db.routineLogs.get(id)) ?? {
      id,
      routineId,
      date: todayKey(),
      faites: [],
      termineeLe: null,
    };

    const faites = new Set(log.faites);
    if (faites.has(etapeId)) faites.delete(etapeId);
    else faites.add(etapeId);

    const etaitTerminee = log.termineeLe !== null;
    const estTerminee = faites.size >= total && total > 0;

    await db.routineLogs.put({
      ...log,
      faites: [...faites],
      termineeLe: estTerminee ? (log.termineeLe ?? Date.now()) : null,
    });

    // La première complétion du jour compte comme activité.
    if (estTerminee && !etaitTerminee) {
      const date = todayKey();
      const jour = (await db.days.get(date)) ?? {
        date,
        reviews: 0,
        versesRead: 0,
        newCards: 0,
      };
      await db.days.put({ ...jour, reviews: jour.reviews + 1 });
    }
  });
}

export async function reinitialiserJour(routineId: string): Promise<void> {
  await db.routineLogs.delete(cleLog(routineId));
}

/** Nombre de jours consécutifs où une routine a été menée à son terme. */
export async function serieRoutine(routineId: string): Promise<number> {
  const logs = await db.routineLogs.where('routineId').equals(routineId).toArray();
  const jours = new Set(logs.filter((l) => l.termineeLe !== null).map((l) => l.date));
  if (jours.size === 0) return 0;

  let serie = 0;
  const curseur = new Date();
  // La journée en cours ne casse pas la série tant qu'elle n'est pas finie.
  if (!jours.has(todayKey(curseur))) curseur.setDate(curseur.getDate() - 1);

  while (jours.has(todayKey(curseur))) {
    serie++;
    curseur.setDate(curseur.getDate() - 1);
  }
  return serie;
}

// ---------------------------------------------------------------------------
// Réglages
// ---------------------------------------------------------------------------

export async function getSetting<T>(key: string, fallback: T): Promise<T> {
  const row = await db.settings.get(key);
  return row === undefined ? fallback : (row.value as T);
}

export async function setSetting(key: string, value: unknown): Promise<void> {
  await db.settings.put({ key, value });
}

// ---------------------------------------------------------------------------
// Sauvegarde
// ---------------------------------------------------------------------------

/** Exporte toute la progression — à conserver hors de l'appareil. */
export async function exportProgress(): Promise<string> {
  const [cards, hifdh, bookmarks, days, settings, routines, routineLogs] = await Promise.all([
    db.cards.toArray(),
    db.hifdh.toArray(),
    db.bookmarks.toArray(),
    db.days.toArray(),
    db.settings.toArray(),
    db.routines.toArray(),
    db.routineLogs.toArray(),
  ]);
  return JSON.stringify(
    {
      format: 'malik-progress',
      version: 2,
      exportedAt: Date.now(),
      cards,
      hifdh,
      bookmarks,
      days,
      settings,
      routines,
      routineLogs,
    },
    null,
    2
  );
}

/** Remplace la progression locale par celle d'une sauvegarde. */
export async function importProgress(json: string): Promise<void> {
  const data = JSON.parse(json);
  if (data?.format !== 'malik-progress') {
    throw new Error("Ce fichier n'est pas une sauvegarde Malik.");
  }

  // Forme tableau : Dexie ne type les transactions que jusqu'à cinq tables.
  await db.transaction(
    'rw',
    [db.cards, db.hifdh, db.bookmarks, db.days, db.settings, db.routines, db.routineLogs],
    async () => {
      await Promise.all([
        db.cards.clear(),
        db.hifdh.clear(),
        db.bookmarks.clear(),
        db.days.clear(),
        db.settings.clear(),
        db.routines.clear(),
        db.routineLogs.clear(),
      ]);
      await Promise.all([
        db.cards.bulkAdd(data.cards ?? []),
        db.hifdh.bulkAdd(data.hifdh ?? []),
        db.bookmarks.bulkAdd(data.bookmarks ?? []),
        db.days.bulkAdd(data.days ?? []),
        db.settings.bulkAdd(data.settings ?? []),
        // Absents des sauvegardes v1 : on tolère leur absence.
        db.routines.bulkAdd(data.routines ?? []),
        db.routineLogs.bulkAdd(data.routineLogs ?? []),
      ]);
    }
  );
}
