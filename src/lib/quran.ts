/**
 * Accès aux données du Coran.
 *
 * Les sourates sont chargées à la demande (une sourate = un fichier), puis
 * gardées en mémoire. Le service worker les met en cache : après une première
 * lecture, la sourate reste disponible hors connexion.
 */

import surahsIndex from '../../data/surahs.json';
import rootsIndex from '../../data/roots.json';

export interface Mot {
  ar: string;
  translit: string | null;
  /** Glose anglaise de Quran.com — filet de sécurité, pas une traduction. */
  en: string | null;
  root: string | null;
  lemma: string | null;
  pos: string | null;
  /**
   * Lemmes des préfixes attachés au mot (« wa- », « bi- », « al- »…).
   * Absent quand le mot n'en porte aucun.
   */
  pre?: string[];
}

export interface Verset {
  n: number;
  ar: string;
  fr: Record<string, string>;
  words: Mot[];
}

export interface Sourate {
  number: number;
  nameAr: string;
  nameFr: string;
  nameTranslit: string;
  revelation: string;
  bismillahPre: boolean;
  verses: Verset[];
}

export interface SourateMeta {
  number: number;
  nameAr: string;
  nameTranslit: string;
  nameFr: string;
  verses: number;
  revelation: string;
  revelationOrder: number;
  bismillahPre: boolean;
  pages: number[];
}

export interface RacineStat {
  root: string;
  rank: number;
  count: number;
  /** Part cumulée du Coran couverte jusqu'à ce rang. */
  coverage: number;
}

export const SOURATES = surahsIndex as SourateMeta[];
export const RACINES_STATS = rootsIndex as RacineStat[];

const RACINES_STATS_INDEX = new Map(RACINES_STATS.map((r) => [r.root, r]));

export function statRacine(root: string): RacineStat | undefined {
  return RACINES_STATS_INDEX.get(root);
}

export function metaSourate(n: number): SourateMeta | undefined {
  return SOURATES[n - 1];
}

/** Traductions françaises disponibles, dans l'ordre d'affichage. */
export const TRADUCTIONS = [
  { cle: 'hamidullah', nom: 'Muhammad Hamidullah', note: 'La référence historique en français' },
  { cle: 'maash', nom: 'Rashid Maash', note: 'Plus récente, formulation plus fluide' },
] as const;

export type CleTraduction = (typeof TRADUCTIONS)[number]['cle'];

const cache = new Map<number, Sourate>();
const enCours = new Map<number, Promise<Sourate>>();

/** Charge une sourate. Les appels concurrents partagent la même requête. */
export function chargerSourate(n: number): Promise<Sourate> {
  const memo = cache.get(n);
  if (memo) return Promise.resolve(memo);

  const dejaEnCours = enCours.get(n);
  if (dejaEnCours) return dejaEnCours;

  const p = fetch(`${import.meta.env.BASE_URL}data/quran/surah-${n}.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((s: Sourate) => {
      cache.set(n, s);
      enCours.delete(n);
      return s;
    })
    .catch((err) => {
      enCours.delete(n);
      throw new Error(`Impossible de charger la sourate ${n} : ${err.message}`);
    });

  enCours.set(n, p);
  return p;
}

export async function chargerVerset(sourate: number, verset: number): Promise<Verset | undefined> {
  const s = await chargerSourate(sourate);
  return s.verses.find((v) => v.n === verset);
}

/** Clé canonique d'un verset : "2:255". */
export function cleVerset(sourate: number, verset: number): string {
  return `${sourate}:${verset}`;
}

export function parseCleVerset(cle: string): { sourate: number; verset: number } | null {
  const m = /^(\d+):(\d+)$/.exec(cle);
  if (!m) return null;
  const sourate = Number(m[1]);
  const verset = Number(m[2]);
  if (sourate < 1 || sourate > 114) return null;
  return { sourate, verset };
}

// ---------------------------------------------------------------------------
// Audio
// ---------------------------------------------------------------------------

export interface Recitateur {
  cle: string;
  nom: string;
  /** Identifiant de dossier sur everyayah.com. */
  dossier: string;
}

export const RECITATEURS: Recitateur[] = [
  { cle: 'alafasy', nom: 'Mishary Al-Afasy', dossier: 'Alafasy_128kbps' },
  { cle: 'husary', nom: 'Mahmoud Al-Husary', dossier: 'Husary_128kbps' },
  { cle: 'husary-mujawwad', nom: 'Al-Husary (mujawwad)', dossier: 'Husary_Mujawwad_64kbps' },
  { cle: 'minshawi', nom: 'Al-Minshawi', dossier: 'Minshawy_Murattal_128kbps' },
  { cle: 'sudais', nom: 'Abdurrahmane As-Sudais', dossier: 'Abdurrahmaan_As-Sudais_192kbps' },
  { cle: 'shatri', nom: 'Abu Bakr Ash-Shatri', dossier: 'Abu_Bakr_Ash-Shaatree_128kbps' },
  // Récitation lente et articulée, enregistrée pour l'enseignement : c'est
  // celle à privilégier pour la mémorisation.
  { cle: 'husary-muallim', nom: 'Al-Husary (enseignant, lent)', dossier: 'Husary_Muallim_128kbps' },
];

/** URL du fichier audio d'un verset. */
export function urlAudio(sourate: number, verset: number, recitateur: Recitateur): string {
  const s = String(sourate).padStart(3, '0');
  const v = String(verset).padStart(3, '0');
  return `https://everyayah.com/data/${recitateur.dossier}/${s}${v}.mp3`;
}

// ---------------------------------------------------------------------------
// Recherche
// ---------------------------------------------------------------------------

export interface ResultatSourate {
  meta: SourateMeta;
  score: number;
}

/** Recherche une sourate par nom français, translittéré, arabe ou numéro. */
export function chercherSourate(requete: string): ResultatSourate[] {
  const q = normaliser(requete);
  if (!q) return SOURATES.map((meta) => ({ meta, score: 0 }));

  const numero = Number(q);
  if (Number.isInteger(numero) && numero >= 1 && numero <= 114) {
    return [{ meta: SOURATES[numero - 1], score: 100 }];
  }

  const resultats: ResultatSourate[] = [];
  for (const meta of SOURATES) {
    const translit = normaliser(meta.nameTranslit);
    const fr = normaliser(meta.nameFr);

    let score = 0;
    if (translit.startsWith(q) || fr.startsWith(q)) score = 10;
    else if (translit.includes(q) || fr.includes(q)) score = 5;
    else if (meta.nameAr.includes(requete.trim())) score = 8;

    if (score > 0) resultats.push({ meta, score });
  }

  return resultats.sort((a, b) => b.score - a.score || a.meta.number - b.meta.number);
}

/** Minuscules sans accents ni apostrophes — pour comparer « Al-An'am » et « alanam ». */
function normaliser(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/['’\-\s]/g, '');
}
