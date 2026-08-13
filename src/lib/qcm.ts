/**
 * Génération des questionnaires à choix multiples.
 *
 * Principe : une même connaissance est interrogée dans les deux sens. Savoir
 * reconnaître ص quand on la voit ne garantit pas qu'on saura la retrouver
 * quand on entend « ṣ » — ce sont deux acquis distincts, et c'est le second
 * qui manque le plus souvent au débutant.
 *
 * Les mauvaises réponses ne sont pas tirées au hasard : on choisit des leurres
 * plausibles. Pour une lettre, des lettres de forme voisine ou de son proche ;
 * pour une racine, des racines de sens éloigné mais de fréquence comparable.
 * Un QCM dont les leurres sont absurdes n'apprend rien.
 */

import { LETTRES, type Lettre } from '@/data/alphabet';
import { RACINES, type RacineFr } from '@/data/racines-fr';
import { phonetiqueMot } from './phonetique';

export type Theme = 'lettres' | 'racines' | 'mixte';

export type Sens =
  /** On montre l'arabe, on demande le sens ou le nom. */
  | 'arabe-vers-francais'
  /** On montre le français, on demande la forme arabe. */
  | 'francais-vers-arabe'
  /** On montre la phonétique, on demande la lettre ou le mot. */
  | 'son-vers-arabe'
  /** On montre l'arabe, on demande comment ça se prononce. */
  | 'arabe-vers-son';

export interface Proposition {
  id: string;
  /** Texte affiché sur le bouton. */
  texte: string;
  /** Affiché en arabe plutôt qu'en français. */
  arabe: boolean;
  /** Complément affiché après réponse (le nom de la lettre, par exemple). */
  detail?: string;
}

export interface Question {
  id: string;
  theme: 'lettre' | 'racine';
  sens: Sens;
  /** L'énoncé, en français. */
  consigne: string;
  /** Ce qui est montré. */
  enonce: string;
  /** L'énoncé est-il en arabe ? */
  enonceArabe: boolean;
  /** Phonétique de l'énoncé, quand elle aide sans donner la réponse. */
  enonceSon?: string;
  propositions: Proposition[];
  /** Identifiant de la bonne proposition. */
  bonneReponse: string;
  /** Ce qu'on explique après coup. */
  explication?: string;
  /** Référence pour la file de révision : « lettre:ع » ou « racine:كتب ». */
  ref: { kind: 'lettre' | 'racine'; valeur: string };
}

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------

function melanger<T>(liste: T[]): T[] {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function auHasard<T>(liste: T[]): T {
  return liste[Math.floor(Math.random() * liste.length)];
}

/**
 * Leurres pour une lettre : on privilégie celles qui se confondent
 * réellement — même forme à un point près, ou même point d'articulation.
 */
function leurresLettre(bonne: Lettre, nombre: number): Lettre[] {
  const memeMakhraj = LETTRES.filter(
    (l) => l.ar !== bonne.ar && l.makhraj === bonne.makhraj
  );
  const memeDifficulte = LETTRES.filter(
    (l) => l.ar !== bonne.ar && l.difficile === bonne.difficile
  );
  const autres = LETTRES.filter((l) => l.ar !== bonne.ar);

  const candidats = [...melanger(memeMakhraj), ...melanger(memeDifficulte), ...melanger(autres)];

  const retenus: Lettre[] = [];
  for (const c of candidats) {
    if (retenus.length >= nombre) break;
    if (!retenus.some((r) => r.ar === c.ar)) retenus.push(c);
  }
  return retenus;
}

/** Leurres pour une racine : des sens nettement distincts, pour rester lisible. */
function leurresRacine(bonne: RacineFr, nombre: number): RacineFr[] {
  return melanger(RACINES.filter((r) => r.root !== bonne.root && r.sens !== bonne.sens)).slice(
    0,
    nombre
  );
}

// ---------------------------------------------------------------------------
// Questions sur les lettres
// ---------------------------------------------------------------------------

function questionLettre(bonne: Lettre, sens: Sens, nbChoix: number): Question {
  const leurres = leurresLettre(bonne, nbChoix - 1);
  const base = { theme: 'lettre' as const, ref: { kind: 'lettre' as const, valeur: bonne.ar } };

  if (sens === 'arabe-vers-son') {
    const props = melanger([
      { id: bonne.ar, texte: bonne.translit, arabe: false, detail: bonne.nom },
      ...leurres.map((l) => ({ id: l.ar, texte: l.translit, arabe: false, detail: l.nom })),
    ]);
    return {
      ...base,
      id: `lettre-son-${bonne.ar}`,
      sens,
      consigne: 'Comment se prononce cette lettre ?',
      enonce: bonne.ar,
      enonceArabe: true,
      propositions: props,
      bonneReponse: bonne.ar,
      explication: `${bonne.nom} — ${bonne.prononciation}`,
    };
  }

  if (sens === 'son-vers-arabe') {
    const props = melanger([
      { id: bonne.ar, texte: bonne.ar, arabe: true, detail: bonne.nom },
      ...leurres.map((l) => ({ id: l.ar, texte: l.ar, arabe: true, detail: l.nom })),
    ]);
    return {
      ...base,
      id: `lettre-arabe-${bonne.ar}`,
      sens,
      consigne: `Quelle lettre se prononce « ${bonne.translit} » ?`,
      enonce: bonne.nom,
      enonceArabe: false,
      propositions: props,
      bonneReponse: bonne.ar,
      explication: `${bonne.ar} — ${bonne.prononciation}`,
    };
  }

  // arabe-vers-francais : on demande le nom de la lettre.
  const props = melanger([
    { id: bonne.ar, texte: bonne.nom, arabe: false, detail: bonne.translit },
    ...leurres.map((l) => ({ id: l.ar, texte: l.nom, arabe: false, detail: l.translit })),
  ]);
  return {
    ...base,
    id: `lettre-nom-${bonne.ar}`,
    sens: 'arabe-vers-francais',
    consigne: 'Comment s’appelle cette lettre ?',
    enonce: bonne.ar,
    enonceArabe: true,
    propositions: props,
    bonneReponse: bonne.ar,
    explication: bonne.memo ?? bonne.prononciation,
  };
}

// ---------------------------------------------------------------------------
// Questions sur les racines
// ---------------------------------------------------------------------------

function questionRacine(bonne: RacineFr, sens: Sens, nbChoix: number): Question {
  const leurres = leurresRacine(bonne, nbChoix - 1);
  const base = { theme: 'racine' as const, ref: { kind: 'racine' as const, valeur: bonne.root } };

  if (sens === 'francais-vers-arabe') {
    const props = melanger([
      { id: bonne.root, texte: bonne.root, arabe: true, detail: bonne.translit },
      ...leurres.map((r) => ({ id: r.root, texte: r.root, arabe: true, detail: r.translit })),
    ]);
    return {
      ...base,
      id: `racine-ar-${bonne.root}`,
      sens,
      consigne: 'Quelle racine porte cette idée ?',
      enonce: bonne.sens,
      enonceArabe: false,
      propositions: props,
      bonneReponse: bonne.root,
      explication: bonne.champ,
    };
  }

  if (sens === 'son-vers-arabe') {
    // On part d'un mot dérivé : c'est ainsi qu'on rencontre la racine en lecture.
    const derive = auHasard(bonne.derives);
    // La consigne et l'énoncé utilisent la même transcription. Les `translit`
    // des fiches suivent une convention savante (jazā'), la phonétique une
    // convention française (djazâ) : afficher les deux côte à côte pour le même
    // mot embrouille au lieu d'aider.
    const son = phonetiqueMot(derive.ar);
    const props = melanger([
      { id: bonne.root, texte: derive.fr, arabe: false, detail: bonne.root },
      ...leurres.map((r) => {
        const d = auHasard(r.derives);
        return { id: r.root, texte: d.fr, arabe: false, detail: r.root };
      }),
    ]);
    return {
      ...base,
      id: `racine-son-${bonne.root}-${derive.ar}`,
      sens,
      consigne: `Que signifie « ${son} » ?`,
      enonce: derive.ar,
      enonceArabe: true,
      enonceSon: son,
      propositions: props,
      bonneReponse: bonne.root,
      explication: `Racine ${bonne.root} — ${bonne.sens}. ${bonne.champ}`,
    };
  }

  // arabe-vers-francais : la racine est montrée, on demande son sens.
  const props = melanger([
    { id: bonne.root, texte: bonne.sens, arabe: false, detail: bonne.translit },
    ...leurres.map((r) => ({ id: r.root, texte: r.sens, arabe: false, detail: r.translit })),
  ]);
  return {
    ...base,
    id: `racine-fr-${bonne.root}`,
    sens: 'arabe-vers-francais',
    consigne: 'Que signifie cette racine ?',
    enonce: bonne.root,
    enonceArabe: true,
    enonceSon: bonne.translit,
    propositions: props,
    bonneReponse: bonne.root,
    explication: bonne.memo ?? bonne.champ,
  };
}

// ---------------------------------------------------------------------------
// Composition d'une série
// ---------------------------------------------------------------------------

export interface Reglages {
  theme: Theme;
  nombre: number;
  nbChoix: number;
  /** Restreindre aux lettres dont le son n'existe pas en français. */
  seulementDifficiles: boolean;
  /** Restreindre aux N racines les plus fréquentes. */
  limiteRacines: number | null;
}

export const REGLAGES_DEFAUT: Reglages = {
  theme: 'mixte',
  nombre: 10,
  nbChoix: 4,
  seulementDifficiles: false,
  limiteRacines: null,
};

const SENS_LETTRE: Sens[] = ['arabe-vers-francais', 'arabe-vers-son', 'son-vers-arabe'];
const SENS_RACINE: Sens[] = ['arabe-vers-francais', 'francais-vers-arabe', 'son-vers-arabe'];

/**
 * Compose une série de questions.
 *
 * On évite de reposer deux fois la même question dans une série : croiser le
 * même item sous deux angles à trois secondes d'intervalle donne l'illusion de
 * savoir, sans rien fixer.
 */
export function composerSerie(reglages: Reglages): Question[] {
  const lettres = reglages.seulementDifficiles
    ? LETTRES.filter((l) => l.difficile)
    : LETTRES;

  const racines = reglages.limiteRacines
    ? RACINES.slice(0, reglages.limiteRacines)
    : RACINES;

  const questions: Question[] = [];
  const dejaVus = new Set<string>();

  let garde = 0;
  while (questions.length < reglages.nombre && garde < reglages.nombre * 20) {
    garde++;

    const surLettre =
      reglages.theme === 'lettres' ||
      (reglages.theme === 'mixte' && Math.random() < 0.45);

    if (surLettre && lettres.length > 0) {
      const l = auHasard(lettres);
      if (dejaVus.has(`l:${l.ar}`)) continue;
      dejaVus.add(`l:${l.ar}`);
      questions.push(questionLettre(l, auHasard(SENS_LETTRE), reglages.nbChoix));
    } else if (racines.length > 0) {
      const r = auHasard(racines);
      if (dejaVus.has(`r:${r.root}`)) continue;
      dejaVus.add(`r:${r.root}`);
      questions.push(questionRacine(r, auHasard(SENS_RACINE), reglages.nbChoix));
    } else {
      break;
    }
  }

  return questions;
}
