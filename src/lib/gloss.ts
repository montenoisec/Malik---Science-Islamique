/**
 * Traduction mot à mot.
 *
 * La présence d'une racine tranche : un mot bâti sur une racine est un mot de
 * sens, jamais une particule. On interroge donc le dictionnaire des racines
 * pour lui, et celui des mots-outils uniquement pour les mots qui n'en ont pas.
 *
 * L'ordre inverse produisait de vraies erreurs : le lemme رَبّ (« Seigneur »)
 * se confond avec la particule رُب (« combien de fois ») dès qu'on retire les
 * voyelles, et رَبِّ العالمين se traduisait « combien de fois ».
 *
 * Quand rien n'est trouvé, on retombe sur la glose anglaise de Quran.com,
 * marquée `source: 'en'` pour que l'interface la signale comme telle — elle
 * n'est jamais présentée comme du français.
 */

import { getRacine, type RacineFr } from '@/data/racines-fr';
import { getOutil, type MotOutil } from '@/data/outils-fr';
import type { Mot } from './quran';

export type GlossSource = 'racine' | 'outil' | 'en' | 'aucune';

export interface Gloss {
  /** Le texte affiché sous le mot arabe. */
  fr: string;
  source: GlossSource;
  /** Entrée complète, pour le panneau de détail. */
  racine?: RacineFr;
  outil?: MotOutil;
  /** Sens des préfixes attachés, dans l'ordre (« et », « par »…). */
  prefixes: MotOutil[];
}

export function glose(mot: Mot): Gloss {
  const prefixes = (mot.pre ?? [])
    .map((p) => getOutil(p))
    .filter((p): p is MotOutil => p !== undefined);

  if (mot.root) {
    const racine = getRacine(mot.root);
    if (racine) return { fr: racine.sens, source: 'racine', racine, prefixes };
  } else {
    const outil = getOutil(mot.lemma);
    if (outil) return { fr: outil.fr, source: 'outil', outil, prefixes };
  }

  if (mot.en) {
    return { fr: mot.en, source: 'en', prefixes };
  }

  return { fr: '—', source: 'aucune', prefixes };
}

/** Le sens est-il disponible en français ? */
export function estEnFrancais(g: Gloss): boolean {
  return g.source === 'racine' || g.source === 'outil';
}

export interface CouvertureVerset {
  total: number;
  enFrancais: number;
  pourcentage: number;
}

/** Part des mots d'un verset dont le sens est disponible en français. */
export function couverture(mots: Mot[]): CouvertureVerset {
  const total = mots.length;
  if (total === 0) return { total: 0, enFrancais: 0, pourcentage: 100 };

  const enFrancais = mots.filter((m) => estEnFrancais(glose(m))).length;
  return {
    total,
    enFrancais,
    pourcentage: Math.round((enFrancais / total) * 100),
  };
}
