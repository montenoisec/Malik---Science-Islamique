/**
 * Formules de rappel comptées.
 *
 * L'istighfâr en premier, puis les formules du tasbîh. Chacune porte sa source
 * et, quand la Sunna en fixe un, son nombre de répétitions.
 *
 * Aucune formule sans source n'est proposée : le dhikr chiffré est un domaine
 * où circulent beaucoup d'inventions (« telle formule mille fois donne telle
 * chose »). Quand un nombre n'est pas fixé par un texte, c'est dit.
 */

export type FamilleDhikr = 'istighfar' | 'tasbih' | 'salat-nabi' | 'tawhid';

export interface Formule {
  id: string;
  famille: FamilleDhikr;
  ar: string;
  translit: string;
  fr: string;
  source: string;
  /** Nombre fixé par la Sunna. Nul si le texte n'en fixe aucun. */
  nombreSunna: number | null;
  /** Objectifs proposés dans le compteur. */
  objectifs: number[];
  note?: string;
}

export const FAMILLES: { cle: FamilleDhikr; nom: string; icone: string; texte: string }[] = [
  {
    cle: 'istighfar',
    nom: 'Istighfâr',
    icone: '◇',
    texte: 'Demander pardon. Le Prophète ﷺ le faisait plus de soixante-dix fois par jour.',
  },
  {
    cle: 'tasbih',
    nom: 'Tasbîh',
    icone: '◈',
    texte: 'Déclarer Allah exempt de tout défaut, Le louer, proclamer Sa grandeur.',
  },
  {
    cle: 'tawhid',
    nom: 'Tahlîl',
    icone: '۩',
    texte: "L'attestation de l'unicité, sous ses différentes formes.",
  },
  {
    cle: 'salat-nabi',
    nom: 'Prière sur le Prophète ﷺ',
    icone: '✿',
    texte: 'Une prière sur lui vaut dix prières d’Allah sur toi.',
  },
];

export const FORMULES: Formule[] = [
  // ------------------------------------------------------------- istighfâr
  {
    id: 'astaghfirullah',
    famille: 'istighfar',
    ar: 'أَسْتَغْفِرُ اللَّهَ',
    translit: 'Astaghfiru-Llâh',
    fr: 'Je demande pardon à Allah.',
    source: 'Sahih Muslim',
    nombreSunna: 3,
    objectifs: [3, 33, 100, 300],
    note: "Trois fois après chaque prière obligatoire. Au-delà, il n'y a pas de nombre fixé : le Prophète ﷺ disait le faire « plus de soixante-dix fois par jour ».",
  },
  {
    id: 'astaghfirullah-atubu',
    famille: 'istighfar',
    ar: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ',
    translit:
      'Astaghfiru-Llâha-l-‘Azîm, alladhî lâ ilâha illâ huwa-l-Hayyu-l-Qayyûm, wa atûbu ilayh',
    fr: 'Je demande pardon à Allah l’Immense, hormis Qui il n’est point de divinité, le Vivant, Celui qui subsiste par Lui-même, et je reviens à Lui.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    nombreSunna: null,
    objectifs: [10, 33, 100],
    note: "Qui la dit voit ses péchés pardonnés, « même s'il avait fui devant l'ennemi ».",
  },
  {
    id: 'sayyid-istighfar-compteur',
    famille: 'istighfar',
    ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...',
    translit: 'Allâhumma anta rabbî, lâ ilâha illâ ant, khalaqtanî wa anâ ‘abduk…',
    fr: 'Le maître des demandes de pardon — texte complet dans le module Douas.',
    source: 'Sahih al-Bukhari',
    nombreSunna: 1,
    objectifs: [1, 3],
    note: "À dire une fois le matin et une fois le soir. Qui la dit le matin avec conviction et meurt dans la journée entre au Paradis.",
  },
  {
    id: 'rabbighfirli',
    famille: 'istighfar',
    ar: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
    translit: 'Rabbi-ghfir lî wa tub ‘alayya, innaka anta-t-Tawwâbu-r-Rahîm',
    fr: 'Seigneur, pardonne-moi et agrée mon repentir. Tu es Celui qui agrée le repentir, le Très-Miséricordieux.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    nombreSunna: 100,
    objectifs: [33, 100],
    note: "Ibn ‘Umar rapporte l'avoir comptée cent fois dans une seule assemblée du Prophète ﷺ.",
  },

  // ---------------------------------------------------------------- tasbîh
  {
    id: 'subhanallah',
    famille: 'tasbih',
    ar: 'سُبْحَانَ اللَّهِ',
    translit: 'SubhânAllâh',
    fr: 'Allah est exempt de tout défaut.',
    source: 'Sahih Muslim',
    nombreSunna: 33,
    objectifs: [33, 100],
    note: "Ne veut pas dire « gloire à Allah » au sens de louange : c'est une déclaration de pureté, Le déclarer au-dessus de tout ce qu'on Lui prête d'indigne.",
  },
  {
    id: 'alhamdulillah',
    famille: 'tasbih',
    ar: 'الْحَمْدُ لِلَّهِ',
    translit: 'Al-hamdu li-Llâh',
    fr: 'Louange à Allah.',
    source: 'Sahih Muslim',
    nombreSunna: 33,
    objectifs: [33, 100],
  },
  {
    id: 'allahu-akbar',
    famille: 'tasbih',
    ar: 'اللَّهُ أَكْبَرُ',
    translit: 'Allâhu akbar',
    fr: 'Allah est plus grand.',
    source: 'Sahih Muslim',
    nombreSunna: 33,
    objectifs: [33, 34, 100],
    note: "Après la prière : 33 subhânAllâh, 33 al-hamdu li-Llâh, 33 Allâhu akbar, puis le tahlîl pour compléter à cent.",
  },
  {
    id: 'subhanallah-bihamdihi',
    famille: 'tasbih',
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    translit: 'SubhânAllâhi wa bi-hamdih',
    fr: 'Allah est exempt de tout défaut, et à Lui la louange.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
    nombreSunna: 100,
    objectifs: [100],
    note: "Qui la dit cent fois par jour voit ses péchés effacés, « fussent-ils comme l'écume de la mer ».",
  },
  {
    id: 'subhanallah-adhim',
    famille: 'tasbih',
    ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ',
    translit: 'SubhânAllâhi wa bi-hamdih, subhânAllâhi-l-‘Azîm',
    fr: 'Allah est exempt de tout défaut et à Lui la louange ; Allah l’Immense est exempt de tout défaut.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
    nombreSunna: null,
    objectifs: [10, 33, 100],
    note: "« Deux mots légers sur la langue, lourds dans la balance, aimés du Miséricordieux. »",
  },

  // ---------------------------------------------------------------- tawhîd
  {
    id: 'tahlil-court',
    famille: 'tawhid',
    ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
    translit: 'Lâ ilâha illâ-Llâh',
    fr: 'Il n’est de divinité qu’Allah.',
    source: 'Sunan at-Tirmidhi',
    nombreSunna: null,
    objectifs: [33, 100],
    note: "« Le meilleur des rappels est lâ ilâha illâ-Llâh. »",
  },
  {
    id: 'tahlil-complet',
    famille: 'tawhid',
    ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    translit:
      'Lâ ilâha illâ-Llâhu wahdahu lâ sharîka lah, lahu-l-mulku wa lahu-l-hamdu wa huwa ‘alâ kulli shay’in qadîr',
    fr: 'Nul dieu sinon Allah, seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose.',
    source: 'Sahih al-Bukhari',
    nombreSunna: 100,
    objectifs: [10, 100],
    note: "Cent fois dans la journée : la récompense de l'affranchissement de dix esclaves, et une protection contre le diable jusqu'au soir.",
  },
  {
    id: 'hawqala',
    famille: 'tawhid',
    ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    translit: 'Lâ hawla wa lâ quwwata illâ bi-Llâh',
    fr: 'Il n’est de puissance ni de force qu’en Allah.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
    nombreSunna: null,
    objectifs: [33, 100],
    note: "Appelée « un trésor parmi les trésors du Paradis ».",
  },

  // -------------------------------------------------- prière sur le Prophète
  {
    id: 'salat-nabi-courte',
    famille: 'salat-nabi',
    ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ',
    translit: 'Allâhumma salli wa sallim ‘alâ nabiyyinâ Muhammad',
    fr: 'Ô Allah, prie sur notre prophète Muhammad et salue-le.',
    source: 'Sahih Muslim',
    nombreSunna: null,
    objectifs: [10, 33, 100],
    note: "« Quiconque prie sur moi une fois, Allah prie sur lui dix fois. » Multiplier le vendredi.",
  },
];

export function getFormule(id: string): Formule | undefined {
  return FORMULES.find((f) => f.id === id);
}

export function formulesDe(famille: FamilleDhikr): Formule[] {
  return FORMULES.filter((f) => f.famille === famille);
}

/**
 * Rappel affiché dans le module.
 *
 * Le comptage aide à la régularité, mais le hadith met en garde contre le
 * rappel machinal : c'est la présence du cœur qui compte, pas le chiffre.
 */
export const AVERTISSEMENT =
  "Le compteur est une aide à la régularité, pas un but. Mieux vaut dix rappels avec le cœur présent que cent récités machinalement.";
