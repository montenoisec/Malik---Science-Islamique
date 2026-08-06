/**
 * Routines.
 *
 * Une routine est une suite d'étapes que l'on accomplit dans l'ordre : les
 * adhkâr du matin, ce qui se dit après chaque prière, un tour de révision avant
 * de dormir. Elle assemble ce qui existe déjà dans l'application — douas, noms
 * d'Allah, sourates, dhikr comptés — plutôt que de dupliquer du contenu.
 *
 * Le suivi est volontairement quotidien et non horaire : Malik ne notifie pas
 * et ne surveille pas l'heure. Il montre ce qui reste à faire aujourd'hui.
 */

import { DOUAS, getDoua } from '@/data/douas';
import { getNom, NOMS } from '@/data/noms-allah';
import { metaSourate } from './quran';

export type MomentRoutine = 'matin' | 'soir' | 'apres-priere' | 'nuit' | 'libre';

export const MOMENTS: { cle: MomentRoutine; nom: string; icone: string }[] = [
  { cle: 'matin', nom: 'Au réveil', icone: '☀' },
  { cle: 'apres-priere', nom: 'Après la prière', icone: '⌖' },
  { cle: 'soir', nom: 'En fin de journée', icone: '◐' },
  { cle: 'nuit', nom: 'Avant de dormir', icone: '☾' },
  { cle: 'libre', nom: 'À tout moment', icone: '◈' },
];

/**
 * Types d'étape.
 * `dhikr` est le seul à porter son texte : c'est une formule libre que
 * l'utilisateur saisit lui-même. Les autres pointent vers du contenu existant.
 */
export type TypeEtape = 'doua' | 'nom' | 'sourate' | 'dhikr' | 'revision' | 'lecture';

export interface Etape {
  id: string;
  type: TypeEtape;
  /** Identifiant du contenu visé : id de doua, rang de nom, n° de sourate… */
  ref: string;
  /** Nombre de répétitions. 1 pour une simple lecture. */
  repetitions: number;
  /** Texte libre, pour les étapes de type `dhikr`. */
  texte?: string;
}

export interface Routine {
  id: string;
  nom: string;
  moment: MomentRoutine;
  etapes: Etape[];
  /** Une routine désactivée reste enregistrée mais n'apparaît plus à l'accueil. */
  active: boolean;
  creeLe: number;
}

// ---------------------------------------------------------------------------
// Description d'une étape
// ---------------------------------------------------------------------------

export interface EtapeDecrite {
  titre: string;
  /** Le texte arabe à réciter, quand il y en a un. */
  ar: string | null;
  translit: string | null;
  fr: string | null;
  source: string | null;
  /** Lien interne vers le contenu complet. */
  lien: string | null;
  /** L'étape renvoie-t-elle vers un autre écran plutôt qu'un texte à réciter ? */
  action: boolean;
}

/** Rend une étape affichable, quel que soit son type. */
export function decrire(etape: Etape): EtapeDecrite {
  switch (etape.type) {
    case 'doua': {
      const d = getDoua(etape.ref);
      if (!d) return introuvable('Doua introuvable');
      return {
        titre: d.quand,
        ar: d.ar,
        translit: d.translit,
        fr: d.fr,
        source: d.source,
        lien: '/douas',
        action: false,
      };
    }

    case 'nom': {
      const n = getNom(Number(etape.ref));
      if (!n) return introuvable("Nom d'Allah introuvable");
      return {
        titre: `${n.translit} — ${n.fr}`,
        ar: n.ar,
        translit: n.translit,
        fr: n.sens,
        source: null,
        lien: '/noms',
        action: false,
      };
    }

    case 'sourate': {
      const meta = metaSourate(Number(etape.ref));
      if (!meta) return introuvable('Sourate introuvable');
      return {
        titre: `Lire la sourate ${meta.nameTranslit}`,
        ar: meta.nameAr,
        translit: null,
        fr: `${meta.nameFr} · ${meta.verses} versets`,
        source: null,
        lien: `/coran/${meta.number}`,
        action: true,
      };
    }

    case 'dhikr':
      return {
        titre: 'Dhikr',
        ar: etape.texte ?? null,
        translit: null,
        fr: null,
        source: null,
        lien: null,
        action: false,
      };

    case 'revision':
      return {
        titre: 'Faire ses révisions du jour',
        ar: null,
        translit: null,
        fr: 'Racines, lettres, versets et douas à revoir.',
        source: null,
        lien: '/revision',
        action: true,
      };

    case 'lecture':
      return {
        titre: etape.texte || 'Lecture du Coran',
        ar: null,
        translit: null,
        fr: 'Poursuivre là où tu t’es arrêté.',
        source: null,
        lien: '/coran',
        action: true,
      };
  }
}

function introuvable(titre: string): EtapeDecrite {
  return { titre, ar: null, translit: null, fr: null, source: null, lien: null, action: false };
}

// ---------------------------------------------------------------------------
// Modèles pré-remplis
// ---------------------------------------------------------------------------

let compteur = 0;
function idEtape(): string {
  compteur += 1;
  return `e${Date.now().toString(36)}${compteur}`;
}

export function creerEtape(type: TypeEtape, ref: string, repetitions = 1, texte?: string): Etape {
  return { id: idEtape(), type, ref, repetitions, texte };
}

export interface Modele {
  cle: string;
  nom: string;
  moment: MomentRoutine;
  description: string;
  construire: () => Etape[];
}

/**
 * Modèles proposés au premier lancement.
 *
 * Ils ne contiennent que des invocations dont la source est établie, et
 * restent volontairement courts : une routine qu'on tient trois minutes vaut
 * mieux qu'une routine de vingt minutes qu'on abandonne au bout d'une semaine.
 */
export const MODELES: Modele[] = [
  {
    cle: 'matin',
    nom: 'Adhkâr du matin',
    moment: 'matin',
    description: 'Le socle du matin, en quelques minutes.',
    construire: () => [
      creerEtape('doua', 'reveil'),
      creerEtape('doua', 'sayyid-istighfar'),
      creerEtape('doua', 'matin-asbahna'),
      creerEtape('doua', 'ayat-kursi-priere'),
      creerEtape('doua', 'trois-quls', 3),
      creerEtape('doua', 'bismillah-protection', 3),
      creerEtape('doua', 'protection-mots', 3),
      creerEtape('doua', 'ilm-rizq-amal'),
      creerEtape('doua', 'protection-shirk'),
    ],
  },
  {
    cle: 'soir',
    nom: 'Adhkâr du soir',
    moment: 'soir',
    description: 'Les mêmes protections, en fin de journée.',
    construire: () => [
      creerEtape('doua', 'matin-asbahna'),
      creerEtape('doua', 'sayyid-istighfar'),
      creerEtape('doua', 'ayat-kursi-priere'),
      creerEtape('doua', 'trois-quls', 3),
      creerEtape('doua', 'bismillah-protection', 3),
      creerEtape('doua', 'protection-mots', 3),
      creerEtape('doua', 'thabbit-qalbi'),
    ],
  },
  {
    cle: 'apres-priere',
    nom: 'Après chaque prière',
    moment: 'apres-priere',
    description: 'Ce qui se dit juste après le salut final.',
    construire: () => [
      creerEtape('doua', 'apres-priere'),
      creerEtape('doua', 'tasbih-apres-priere'),
      creerEtape('doua', 'tahlil'),
      creerEtape('doua', 'ayat-kursi-priere'),
      creerEtape('doua', 'jannah-nar'),
    ],
  },
  {
    cle: 'nuit',
    nom: 'Avant de dormir',
    moment: 'nuit',
    description: 'Se coucher en ayant réglé sa journée.',
    construire: () => [
      creerEtape('doua', 'trois-quls', 3),
      creerEtape('doua', 'ayat-kursi-priere'),
      creerEtape('doua', 'istighfar', 3),
      creerEtape('doua', 'coucher'),
    ],
  },
  {
    cle: 'etude',
    nom: 'Séance d’étude',
    moment: 'libre',
    description: 'Vingt minutes : révisions, lecture, mémorisation.',
    construire: () => [
      creerEtape('doua', 'rabbi-zidni-ilma'),
      creerEtape('revision', ''),
      creerEtape('lecture', '', 1, 'Lire une page du Coran avec le mot à mot'),
      creerEtape('doua', 'kaffarat-majlis'),
    ],
  },
  {
    cle: 'noms',
    nom: 'Les 99 noms',
    moment: 'libre',
    description: 'Parcourir les noms d’Allah, dix par dix.',
    construire: () =>
      NOMS.slice(0, 10).map((n) => creerEtape('nom', String(n.n))),
  },
];

// ---------------------------------------------------------------------------
// Aides
// ---------------------------------------------------------------------------

/** Estimation de la durée, en minutes. Volontairement grossière. */
export function dureeEstimee(routine: Routine): number {
  let secondes = 0;
  for (const e of routine.etapes) {
    if (e.type === 'revision') secondes += 300;
    else if (e.type === 'lecture') secondes += 420;
    else if (e.type === 'sourate') secondes += 120;
    else secondes += 12 * e.repetitions;
  }
  return Math.max(1, Math.round(secondes / 60));
}

export function totalRepetitions(routine: Routine): number {
  return routine.etapes.reduce((n, e) => n + e.repetitions, 0);
}

/** Douas proposées à l'ajout, groupées par moment pour l'éditeur. */
export function douasDisponibles() {
  return DOUAS.map((d) => ({ id: d.id, libelle: d.quand, categorie: d.categorie }));
}
