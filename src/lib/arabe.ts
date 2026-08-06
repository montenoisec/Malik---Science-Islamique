/**
 * Comparaison de mots arabes.
 *
 * Deux écritures d'un même mot peuvent différer en mémoire tout en étant
 * identiques à l'œil : les sources ne posent pas les diacritiques dans le même
 * ordre (lām+shadda+fatha contre lām+fatha+shadda). La normalisation NFC
 * d'Unicode règle ce cas — elle réordonne les signes combinants sans rien
 * perdre.
 *
 * Retirer complètement les voyelles serait tentant, mais destructeur : إِنّ
 * (« certes », 1 328 occurrences) et إِن (« si », 361) deviendraient le même
 * mot. La dévocalisation ne sert donc que de dernier recours, et seulement
 * quand elle ne crée aucune ambiguïté.
 */

/** Signes vocaliques, marques de récitation et tatweel. */
const DIACRITIQUES = /[ً-ٰۖ-ۭـ]/g;

/** Variantes de l'alif : آ أ إ ٱ */
const ALIFS = /[آأإٱ]/g;

/** Clé exacte : réordonne les diacritiques, ne perd aucune information. */
export function normaliserArabe(texte: string): string {
  return texte.normalize('NFC').trim();
}

/** Clé approchée : sans voyelles, alifs et finales unifiés. Destructive. */
export function cleArabe(texte: string): string {
  return texte
    .normalize('NFC')
    .replace(DIACRITIQUES, '')
    .replace(ALIFS, 'ا')
    .replace(/ة/g, 'ه') // ة → ه
    .replace(/ى/g, 'ي') // ى → ي
    .trim();
}

/**
 * Index de recherche à deux niveaux.
 *
 * Le niveau exact fait foi. Le niveau approché ne retient que les clés sans
 * collision : si deux entrées se confondent une fois dévocalisées, aucune des
 * deux n'y figure — mieux vaut ne rien afficher qu'afficher le mauvais sens.
 */
export function indexArabe<T>(entrees: T[], cleDe: (e: T) => string) {
  const exact = new Map<string, T>();
  const approche = new Map<string, T>();
  const collisions = new Set<string>();

  for (const e of entrees) {
    const brut = cleDe(e);
    exact.set(normaliserArabe(brut), e);

    const approx = cleArabe(brut);
    if (collisions.has(approx)) continue;
    if (approche.has(approx)) {
      approche.delete(approx);
      collisions.add(approx);
    } else {
      approche.set(approx, e);
    }
  }

  return {
    get(texte: string | null | undefined): T | undefined {
      if (!texte) return undefined;
      return exact.get(normaliserArabe(texte)) ?? approche.get(cleArabe(texte));
    },
    /** Nombre d'entrées écartées du niveau approché pour cause d'ambiguïté. */
    ambigues: collisions.size,
  };
}
