/**
 * Vertus des sourates — quelle sourate lire, et pour quoi.
 *
 * ATTENTION, ce domaine demande de la rigueur.
 *
 * La plupart des listes qui circulent (« lis telle sourate et tu obtiendras
 * telle chose ») descendent d'une longue narration attribuée à Ubayy ibn Ka‘b
 * qui énumère une vertu pour chacune des 114 sourates. Les spécialistes du
 * hadith — d'Ibn al-Jawzî à as-Suyûtî — s'accordent à la déclarer **forgée**
 * (mawdû‘). Son auteur aurait avoué l'avoir inventée « pour détourner les gens
 * vers le Coran ». Une bonne intention ne rend pas un mensonge vrai.
 *
 * Ce fichier ne retient donc que ce qui repose sur une chaîne acceptable, avec
 * le degré indiqué à chaque fois. Les attributions répandues sans base sont
 * listées à part, dans MISES_EN_GARDE, plutôt que passées sous silence : les
 * rencontrer ailleurs sans savoir quoi en penser est le vrai risque.
 *
 * Un mot sur le sens : ces vertus sont des récompenses et des protections
 * promises par Allah, pas des formules à effet automatique. Le Coran n'est pas
 * un talisman.
 */

export type Degre = 'authentique' | 'bon' | 'discute';

export const DEGRES: Record<Degre, { nom: string; explication: string }> = {
  authentique: {
    nom: 'authentique',
    explication: 'Rapporté par al-Bukhârî ou Muslim, ou d’une chaîne de même solidité.',
  },
  bon: {
    nom: 'bon',
    explication: 'Chaîne acceptable (hasan) : on peut s’y appuyer pour les mérites.',
  },
  discute: {
    nom: 'authenticité discutée',
    explication:
      'Les savants divergent sur cette chaîne. À connaître, sans en faire un pilier de sa pratique.',
  },
};

export type Besoin =
  | 'protection'
  | 'pardon'
  | 'sommeil'
  | 'recompense'
  | 'guerison'
  | 'vendredi'
  | 'quotidien';

export const BESOINS: { cle: Besoin; nom: string; icone: string }[] = [
  { cle: 'protection', nom: 'Se protéger', icone: '⛨' },
  { cle: 'sommeil', nom: 'Avant de dormir', icone: '☾' },
  { cle: 'quotidien', nom: 'Chaque jour', icone: '☀' },
  { cle: 'vendredi', nom: 'Le vendredi', icone: '◐' },
  { cle: 'guerison', nom: 'En cas de mal', icone: '✚' },
  { cle: 'pardon', nom: 'Pardon et intercession', icone: '◇' },
  { cle: 'recompense', nom: 'Récompense multipliée', icone: '✦' },
];

export interface Vertu {
  id: string;
  /** Numéro de sourate, pour lier au lecteur. */
  sourate: number;
  /** Passage précis, s'il ne s'agit pas de la sourate entière. */
  passage?: string;
  titre: string;
  besoins: Besoin[];
  /** Ce que dit le texte, en français. */
  texte: string;
  source: string;
  degre: Degre;
  note?: string;
}

export const VERTUS: Vertu[] = [
  {
    id: 'fatiha-ruqya',
    sourate: 1,
    titre: 'Al-Fâtiha — la guérison',
    besoins: ['guerison', 'quotidien'],
    texte:
      "Un compagnon récita la Fâtiha sur un homme mordu par un scorpion, qui se leva guéri. Le Prophète ﷺ approuva et demanda : « Qu'est-ce qui t'a fait savoir qu'elle était une roqya ? »",
    source: 'Sahih al-Bukhari, Sahih Muslim',
    degre: 'authentique',
    note: "La Fâtiha est aussi appelée « ash-Shifâ' » (la guérison) et « la plus grande sourate du Coran » — un hadith rapporté par al-Bukhârî.",
  },
  {
    id: 'baqara-maison',
    sourate: 2,
    titre: 'Al-Baqara — la maison',
    besoins: ['protection'],
    texte:
      "« Ne faites pas de vos maisons des tombes. Le diable fuit la maison dans laquelle la sourate Al-Baqara est récitée. »",
    source: 'Sahih Muslim',
    degre: 'authentique',
  },
  {
    id: 'baqara-fin',
    sourate: 2,
    passage: 'les deux derniers versets (285-286)',
    titre: 'Les deux derniers versets d’Al-Baqara',
    besoins: ['sommeil', 'protection'],
    texte: "« Les deux derniers versets d'Al-Baqara : qui les récite la nuit, ils lui suffisent. »",
    source: 'Sahih al-Bukhari, Sahih Muslim',
    degre: 'authentique',
    note: "Les savants entendent « ils lui suffisent » comme : contre tout mal, et en tenant lieu de veillée.",
  },
  {
    id: 'ayat-kursi-nuit',
    sourate: 2,
    passage: 'verset 255',
    titre: 'Le Verset du Trône, avant de dormir',
    besoins: ['sommeil', 'protection'],
    texte:
      "Le Prophète ﷺ dit à Abû Hurayra : « Quand tu gagnes ton lit, récite le Verset du Trône : un protecteur d'Allah ne cessera de veiller sur toi, et aucun diable ne t'approchera jusqu'au matin. »",
    source: 'Sahih al-Bukhari',
    degre: 'authentique',
    note: "C'est un cas rare : le Prophète ﷺ confirma qu'un menteur — le diable lui-même — avait, cette fois, dit vrai.",
  },
  {
    id: 'ayat-kursi-priere',
    sourate: 2,
    passage: 'verset 255',
    titre: 'Le Verset du Trône, après chaque prière',
    besoins: ['quotidien', 'recompense'],
    texte:
      "« Qui récite le Verset du Trône après chaque prière obligatoire, rien ne l'empêchera d'entrer au Paradis, hormis la mort. »",
    source: 'Sunan an-Nasa’i (al-Kubrâ)',
    degre: 'bon',
  },
  {
    id: 'kahf-dajjal',
    sourate: 18,
    passage: 'les dix premiers versets',
    titre: 'Al-Kahf — contre l’Antéchrist',
    besoins: ['protection'],
    texte:
      "« Qui mémorise dix versets du début de la sourate Al-Kahf est protégé contre l'Antéchrist. »",
    source: 'Sahih Muslim',
    degre: 'authentique',
    note: "Une autre version de Muslim mentionne les dix derniers versets. Les deux sont rapportées.",
  },
  {
    id: 'kahf-vendredi',
    sourate: 18,
    titre: 'Al-Kahf le vendredi',
    besoins: ['vendredi'],
    texte:
      "« Qui récite la sourate Al-Kahf le jour du vendredi, une lumière l'éclaire d'un vendredi à l'autre. »",
    source: 'Al-Hakim, al-Bayhaqi',
    degre: 'bon',
    note: "Rapporté avec des chaînes discutées mais que plusieurs savants renforcent l'une par l'autre. La pratique est largement suivie.",
  },
  {
    id: 'mulk',
    sourate: 67,
    titre: 'Al-Mulk — l’intercession',
    besoins: ['sommeil', 'pardon'],
    texte:
      "« Une sourate du Coran, de trente versets, a intercédé pour un homme jusqu'à ce qu'il soit pardonné : c'est Tabâraka-lladhî bi-yadihi-l-mulk. »",
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    degre: 'bon',
    note: 'Le Prophète ﷺ ne dormait pas avant de l’avoir récitée.',
  },
  {
    id: 'ikhlas-tiers',
    sourate: 112,
    titre: 'Al-Ikhlâs — un tiers du Coran',
    besoins: ['recompense', 'quotidien'],
    texte: "« Qul huwa-Llâhu Ahad équivaut à un tiers du Coran. »",
    source: 'Sahih al-Bukhari, Sahih Muslim',
    degre: 'authentique',
    note: "Le Coran se partage entre le tawhîd, les récits et les règles. Cette sourate porte à elle seule tout le premier tiers — non qu'elle dispense de lire le reste.",
  },
  {
    id: 'muawwidhatayn',
    sourate: 113,
    passage: 'avec An-Nâs (114)',
    titre: 'Al-Falaq et An-Nâs — les deux protectrices',
    besoins: ['protection', 'sommeil'],
    texte:
      "« N'as-tu pas vu ces versets révélés cette nuit, dont on n'a jamais vu les pareils ? Qul a‘ûdhu bi-rabbi-l-falaq et Qul a‘ûdhu bi-rabbi-n-nâs. »",
    source: 'Sahih Muslim',
    degre: 'authentique',
  },
  {
    id: 'trois-quls',
    sourate: 112,
    passage: 'avec Al-Falaq et An-Nâs, trois fois',
    titre: 'Les trois Qul, matin et soir',
    besoins: ['protection', 'quotidien'],
    texte:
      "« Récite Al-Ikhlâs et les deux protectrices, trois fois le matin et trois fois le soir : elles te suffiront contre toute chose. »",
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    degre: 'bon',
  },
  {
    id: 'roqya-nuit',
    sourate: 112,
    passage: 'les trois, soufflées dans les mains',
    titre: 'Les trois Qul au coucher',
    besoins: ['sommeil', 'guerison'],
    texte:
      "Chaque nuit, le Prophète ﷺ joignait ses mains, y soufflait en récitant les trois dernières sourates, puis s'en essuyait le corps autant qu'il pouvait, en commençant par la tête. Il répétait trois fois.",
    source: 'Sahih al-Bukhari',
    degre: 'authentique',
  },
  {
    id: 'kafirun',
    sourate: 109,
    titre: 'Al-Kâfirûn — l’acquittement du polythéisme',
    besoins: ['sommeil', 'protection'],
    texte:
      "Le Prophète ﷺ dit à un compagnon : « Récite Qul yâ ayyuha-l-kâfirûn puis dors sur sa fin : c'est un acquittement du polythéisme. »",
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    degre: 'bon',
  },
  {
    id: 'sajda-insan',
    sourate: 32,
    passage: 'avec Al-Insân (76)',
    titre: 'As-Sajda et Al-Insân au fajr du vendredi',
    besoins: ['vendredi'],
    texte:
      "Le Prophète ﷺ récitait, à la prière du fajr le vendredi, Alif Lâm Mîm — Tanzîl (As-Sajda) et Hal atâ ‘ala-l-insân (Al-Insân).",
    source: 'Sahih al-Bukhari, Sahih Muslim',
    degre: 'authentique',
  },
  {
    id: 'ala-ghashiya',
    sourate: 87,
    passage: 'avec Al-Ghâshiya (88)',
    titre: 'Al-A‘lâ et Al-Ghâshiya au vendredi et aux fêtes',
    besoins: ['vendredi'],
    texte:
      "Le Prophète ﷺ récitait Sabbihi-sma rabbika-l-A‘lâ et Hal atâka hadîthu-l-ghâshiya aux prières du vendredi et des deux fêtes.",
    source: 'Sahih Muslim',
    degre: 'authentique',
  },
  {
    id: 'zalzala-baqara',
    sourate: 2,
    passage: 'trois nuits de suite',
    titre: 'Al-Baqara pendant trois nuits',
    besoins: ['protection'],
    texte:
      "« Le diable n'entre pas dans une maison où l'on récite la sourate Al-Baqara trois nuits durant. »",
    source: 'Sunan at-Tirmidhi',
    degre: 'discute',
  },
];

// ---------------------------------------------------------------------------
// Ce qui circule sans base
// ---------------------------------------------------------------------------

export interface MiseEnGarde {
  affirmation: string;
  verdict: string;
  explication: string;
}

/**
 * Attributions très répandues, sans base authentique.
 *
 * Elles figurent ici précisément parce qu'on les rencontre partout : les
 * ignorer laisserait croire qu'elles sont simplement « absentes » de la liste.
 */
export const MISES_EN_GARDE: MiseEnGarde[] = [
  {
    affirmation: 'Sourate Al-Wâqi‘a (56) préserve de la pauvreté.',
    verdict: 'Chaîne faible.',
    explication:
      "Le hadith « qui récite Al-Wâqi‘a chaque nuit ne connaîtra jamais la pauvreté » est jugé faible (da‘îf) par les spécialistes. Rien n'interdit de lire cette sourate — elle est magnifique — mais lui prêter cet effet précis n'a pas de fondement solide.",
  },
  {
    affirmation: 'Yâ-Sîn est « le cœur du Coran » et exauce les besoins du matin.',
    verdict: 'Chaîne faible.',
    explication:
      "Les narrations sur les mérites propres de Yâ-Sîn — « le cœur du Coran », la lecture du matin qui comble les besoins, la lecture sur le mourant — sont toutes jugées faibles. Yâ-Sîn reste une sourate du Coran, avec la récompense de toute lecture.",
  },
  {
    affirmation: 'Chaque sourate a sa vertu propre, listée sourate par sourate.',
    verdict: 'Narration forgée.',
    explication:
      "C'est la longue narration attribuée à Ubayy ibn Ka‘b, qui donne une vertu à chacune des 114 sourates. Les spécialistes du hadith la déclarent forgée (mawdû‘) ; son fabricant aurait avoué l'avoir inventée pour « ramener les gens au Coran ». C'est la source de presque toutes les listes qui circulent aujourd'hui.",
  },
  {
    affirmation: 'Telle sourate pour l’argent, telle autre pour le mariage ou la beauté.',
    verdict: 'Sans fondement.',
    explication:
      "Ces associations n'apparaissent dans aucune source. Elles transforment le Coran en catalogue de recettes, alors qu'il a été révélé pour être compris et suivi. Pour un besoin précis, l'invocation (du‘â') est la voie enseignée.",
  },
];

export const CADRE =
  "Ces vertus sont des récompenses et des protections promises par Allah, pas des formules à effet automatique. Le Coran a été révélé pour être compris et mis en pratique ; le lire pour ses bienfaits est bon, s'y arrêter serait passer à côté.";

export function vertusPour(besoin: Besoin): Vertu[] {
  return VERTUS.filter((v) => v.besoins.includes(besoin));
}

export function vertusDeLaSourate(n: number): Vertu[] {
  return VERTUS.filter((v) => v.sourate === n);
}
