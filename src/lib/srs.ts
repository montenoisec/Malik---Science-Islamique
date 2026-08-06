/**
 * Moteur de révision espacée — algorithme SM-2 (SuperMemo 2).
 *
 * Partagé par tous les modules : un verset à mémoriser, une racine arabe, un
 * hadith ou une doua sont tous des « cartes » vues par le même moteur. C'est ce
 * qui permet au tableau de bord d'afficher une seule file de révisions.
 *
 * Principe : plus une carte est rappelée facilement, plus l'intervalle avant la
 * prochaine révision s'allonge. Un échec ramène la carte au début du cycle.
 */

/** Qualité du rappel, telle que l'utilisateur la déclare après avoir vu la réponse. */
export type Grade = 'oublie' | 'difficile' | 'correct' | 'facile';

/** Correspondance vers l'échelle 0–5 de SM-2. */
const GRADE_VALUE: Record<Grade, number> = {
  oublie: 1,
  difficile: 3,
  correct: 4,
  facile: 5,
};

export interface SrsState {
  /** Nombre de rappels réussis consécutifs. */
  repetitions: number;
  /** Intervalle courant, en jours. */
  interval: number;
  /** Facteur de facilité (1.3 = très difficile, 2.5 = valeur de départ). */
  ease: number;
  /** Date de la prochaine révision (timestamp ms). */
  due: number;
  /** Date de la dernière révision (timestamp ms), nulle si jamais révisée. */
  lastReviewed: number | null;
  /** Nombre total de révisions, tous résultats confondus. */
  reviews: number;
  /** Nombre d'oublis — sert à repérer les cartes à retravailler autrement. */
  lapses: number;
}

const DAY = 24 * 60 * 60 * 1000;

export const MIN_EASE = 1.3;
const START_EASE = 2.5;

/** État d'une carte jamais étudiée : due immédiatement. */
export function newCard(now: number = Date.now()): SrsState {
  return {
    repetitions: 0,
    interval: 0,
    ease: START_EASE,
    due: now,
    lastReviewed: null,
    reviews: 0,
    lapses: 0,
  };
}

/**
 * Applique une note à une carte et renvoie son nouvel état.
 *
 * Les intervalles des deux premières réussites sont fixes (1 jour, puis 6
 * jours) : c'est le comportement classique de SM-2, il évite d'envoyer une
 * carte fraîchement apprise à trois semaines.
 */
export function review(state: SrsState, grade: Grade, now: number = Date.now()): SrsState {
  const q = GRADE_VALUE[grade];
  const failed = q < 3;

  // Le facteur de facilité évolue à chaque révision, y compris en cas d'échec.
  const ease = Math.max(
    MIN_EASE,
    state.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  );

  if (failed) {
    return {
      repetitions: 0,
      interval: 0,
      ease,
      // Revue dans la même session, après une courte pause.
      due: now + 10 * 60 * 1000,
      lastReviewed: now,
      reviews: state.reviews + 1,
      lapses: state.lapses + 1,
    };
  }

  const repetitions = state.repetitions + 1;
  let interval: number;
  if (repetitions === 1) interval = 1;
  else if (repetitions === 2) interval = 6;
  else interval = Math.round(state.interval * ease);

  // « Facile » sur une carte déjà connue mérite un saut supplémentaire.
  if (grade === 'facile' && repetitions > 2) interval = Math.round(interval * 1.3);

  interval = Math.min(interval, 365 * 2);

  return {
    repetitions,
    interval,
    ease,
    due: now + interval * DAY,
    lastReviewed: now,
    reviews: state.reviews + 1,
    lapses: state.lapses,
  };
}

/** Une carte est-elle à réviser maintenant ? */
export function isDue(state: SrsState, now: number = Date.now()): boolean {
  return state.due <= now;
}

/**
 * Niveau de maîtrise, de 0 à 1 — sert aux barres de progression.
 * Une carte est considérée solide au-delà de 21 jours d'intervalle.
 */
export function mastery(state: SrsState): number {
  if (state.repetitions === 0) return 0;
  return Math.min(1, state.interval / 21);
}

export type MasteryLevel = 'nouveau' | 'en-cours' | 'consolide' | 'maitrise';

export function masteryLevel(state: SrsState): MasteryLevel {
  if (state.repetitions === 0) return 'nouveau';
  if (state.interval < 6) return 'en-cours';
  if (state.interval < 21) return 'consolide';
  return 'maitrise';
}

/** Formule en français le délai avant la prochaine révision. */
export function formatDue(due: number, now: number = Date.now()): string {
  const diff = due - now;
  if (diff <= 0) return 'à réviser';

  const minutes = Math.round(diff / 60000);
  if (minutes < 60) return `dans ${minutes} min`;

  const hours = Math.round(diff / 3600000);
  if (hours < 24) return `dans ${hours} h`;

  const days = Math.round(diff / DAY);
  if (days < 31) return days === 1 ? 'demain' : `dans ${days} jours`;

  const months = Math.round(days / 30);
  return months === 1 ? 'dans 1 mois' : `dans ${months} mois`;
}
