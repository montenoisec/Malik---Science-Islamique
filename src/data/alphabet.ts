/**
 * L'alphabet arabe.
 *
 * 28 lettres, écrites de droite à gauche, dont la forme change selon la place
 * dans le mot. Six d'entre elles ne s'attachent jamais à la suivante, ce qui
 * explique les « trous » au milieu des mots.
 *
 * Les quatre formes ne sont pas stockées ici : on les obtient du texte lui-même
 * avec le liant U+200D (voir `formes()`), ce qui évite de saisir 112 variantes
 * à la main et fonctionne avec n'importe quelle police.
 */

/** Point d'articulation — le vocabulaire du tajwid, simplifié. */
export type Makhraj = 'gorge' | 'langue' | 'lèvres' | 'palais' | 'nasal';

export interface Lettre {
  /** La lettre, forme isolée. */
  ar: string;
  /** Son nom, en arabe. */
  nomAr: string;
  /** Son nom, transcrit. */
  nom: string;
  /** Le son qu'elle note. */
  translit: string;
  /** Comment la prononcer, pour un francophone. */
  prononciation: string;
  makhraj: Makhraj;
  /** D'où sort le son, en clair. */
  articulation: string;
  /** S'attache-t-elle à la lettre suivante ? Six lettres ne le font pas. */
  liante: boolean;
  /** Lettre solaire : le « l » de « al- » s'y assimile (ash-shams). */
  solaire: boolean;
  /** Difficulté pour un francophone : ce son existe-t-il en français ? */
  difficile: boolean;
  memo?: string;
  exemple: { ar: string; translit: string; fr: string };
}

export const LETTRES: Lettre[] = [
  {
    ar: 'ا',
    nomAr: 'أَلِف',
    nom: 'alif',
    translit: 'â',
    prononciation: 'Un « a » long, comme dans « pâte ».',
    makhraj: 'gorge',
    articulation: 'Prolongement de la voyelle, sans obstacle.',
    liante: false,
    solaire: false,
    difficile: false,
    memo: "Un simple trait vertical — la première lettre, et la plus facile à reconnaître. Elle ne s'attache jamais à la suivante.",
    exemple: { ar: 'أَحَد', translit: 'aḥad', fr: 'un, unique' },
  },
  {
    ar: 'ب',
    nomAr: 'بَاء',
    nom: 'bâ',
    translit: 'b',
    prononciation: 'Comme le « b » de « bateau ».',
    makhraj: 'lèvres',
    articulation: 'Les deux lèvres se ferment puis s’ouvrent.',
    liante: true,
    solaire: false,
    difficile: false,
    memo: 'Une barque avec un point dessous. Un point EN DESSOUS = bâ.',
    exemple: { ar: 'بِسْمِ', translit: 'bismi', fr: 'au nom de' },
  },
  {
    ar: 'ت',
    nomAr: 'تَاء',
    nom: 'tâ',
    translit: 't',
    prononciation: 'Comme le « t » de « table ».',
    makhraj: 'langue',
    articulation: 'Pointe de la langue contre la base des incisives du haut.',
    liante: true,
    solaire: true,
    difficile: false,
    memo: 'Même barque que bâ, mais DEUX points au-dessus.',
    exemple: { ar: 'تَوْبَة', translit: 'tawba', fr: 'le repentir' },
  },
  {
    ar: 'ث',
    nomAr: 'ثَاء',
    nom: 'thâ',
    translit: 'th',
    prononciation: 'Le « th » anglais de « think » — langue entre les dents.',
    makhraj: 'langue',
    articulation: 'Pointe de la langue entre les incisives.',
    liante: true,
    solaire: true,
    difficile: true,
    memo: 'La même barque, avec TROIS points. Bâ, tâ, thâ : un, deux, trois.',
    exemple: { ar: 'ثُمَّ', translit: 'thumma', fr: 'puis' },
  },
  {
    ar: 'ج',
    nomAr: 'جِيم',
    nom: 'jîm',
    translit: 'j',
    prononciation: 'Comme « dj » dans « djinn » — pas le « j » de « jour ».',
    makhraj: 'palais',
    articulation: 'Milieu de la langue contre le palais.',
    liante: true,
    solaire: false,
    difficile: false,
    memo: 'Un ventre creux avec un point dedans. Jîm, ḥâ et khâ ont la même forme : c’est le point qui décide.',
    exemple: { ar: 'جَنَّة', translit: 'janna', fr: 'un jardin, le Paradis' },
  },
  {
    ar: 'ح',
    nomAr: 'حَاء',
    nom: 'ḥâ',
    translit: 'ḥ',
    prononciation: 'Un « h » très soufflé, gorge serrée. Comme si tu embuais une vitre.',
    makhraj: 'gorge',
    articulation: 'Milieu de la gorge, sans vibration.',
    liante: true,
    solaire: false,
    difficile: true,
    memo: 'Le même ventre que jîm, mais SANS point. Ne pas la confondre avec le « h » français, qui est muet.',
    exemple: { ar: 'حَمْد', translit: 'ḥamd', fr: 'la louange' },
  },
  {
    ar: 'خ',
    nomAr: 'خَاء',
    nom: 'khâ',
    translit: 'kh',
    prononciation: 'La « jota » espagnole, ou le « ch » allemand de « Bach ».',
    makhraj: 'gorge',
    articulation: 'Haut de la gorge, son raclé.',
    liante: true,
    solaire: false,
    difficile: true,
    memo: 'Le ventre avec un point AU-DESSUS. Le point monte, le son monte dans la gorge.',
    exemple: { ar: 'خَلَقَ', translit: 'khalaqa', fr: 'il a créé' },
  },
  {
    ar: 'د',
    nomAr: 'دَال',
    nom: 'dâl',
    translit: 'd',
    prononciation: 'Comme le « d » de « danse ».',
    makhraj: 'langue',
    articulation: 'Pointe de la langue contre la base des incisives du haut.',
    liante: false,
    solaire: true,
    difficile: false,
    memo: 'Un petit crochet. Elle ne s’attache pas à la suivante.',
    exemple: { ar: 'دِين', translit: 'dîn', fr: 'la religion' },
  },
  {
    ar: 'ذ',
    nomAr: 'ذَال',
    nom: 'dhâl',
    translit: 'dh',
    prononciation: 'Le « th » anglais de « this » — langue entre les dents, avec la voix.',
    makhraj: 'langue',
    articulation: 'Pointe de la langue entre les incisives, cordes vocales actives.',
    liante: false,
    solaire: true,
    difficile: true,
    memo: 'Dâl avec un point. C’est le dhâl de « dhikr ».',
    exemple: { ar: 'ذِكْر', translit: 'dhikr', fr: 'le rappel' },
  },
  {
    ar: 'ر',
    nomAr: 'رَاء',
    nom: 'râ',
    translit: 'r',
    prononciation: 'Un « r » roulé, comme en espagnol ou en italien — jamais le « r » français.',
    makhraj: 'langue',
    articulation: 'Pointe de la langue qui bat contre le palais.',
    liante: false,
    solaire: true,
    difficile: true,
    memo: 'C’est le piège numéro un du francophone : le « r » de gorge français n’existe pas en arabe.',
    exemple: { ar: 'رَبّ', translit: 'rabb', fr: 'Seigneur' },
  },
  {
    ar: 'ز',
    nomAr: 'زَاي',
    nom: 'zây',
    translit: 'z',
    prononciation: 'Comme le « z » de « zéro ».',
    makhraj: 'langue',
    articulation: 'Pointe de la langue près des incisives du bas.',
    liante: false,
    solaire: true,
    difficile: false,
    memo: 'Râ avec un point au-dessus.',
    exemple: { ar: 'زَكَاة', translit: 'zakât', fr: "l'aumône obligatoire" },
  },
  {
    ar: 'س',
    nomAr: 'سِين',
    nom: 'sîn',
    translit: 's',
    prononciation: 'Comme le « s » de « sac ».',
    makhraj: 'langue',
    articulation: 'Pointe de la langue près des incisives du bas.',
    liante: true,
    solaire: true,
    difficile: false,
    memo: 'Trois dents de scie. Sîn = trois pointes, comme les trois branches du « s » sifflant.',
    exemple: { ar: 'سَلَام', translit: 'salâm', fr: 'la paix' },
  },
  {
    ar: 'ش',
    nomAr: 'شِين',
    nom: 'shîn',
    translit: 'sh',
    prononciation: 'Comme « ch » dans « chat ».',
    makhraj: 'palais',
    articulation: 'Milieu de la langue contre le palais.',
    liante: true,
    solaire: true,
    difficile: false,
    memo: 'Sîn avec trois points au-dessus. Trois dents, trois points.',
    exemple: { ar: 'شَمْس', translit: 'shams', fr: 'le soleil' },
  },
  {
    ar: 'ص',
    nomAr: 'صَاد',
    nom: 'ṣâd',
    translit: 'ṣ',
    prononciation: 'Un « s » lourd et sombre : la langue se creuse, le son s’épaissit.',
    makhraj: 'langue',
    articulation: 'Comme sîn, mais l’arrière de la langue se soulève vers le palais.',
    liante: true,
    solaire: true,
    difficile: true,
    memo: 'Première des quatre lettres « emphatiques » (ص ض ط ظ). Dis « sa » en imitant une grosse voix : tu y es presque.',
    exemple: { ar: 'صَلَاة', translit: 'ṣalât', fr: 'la prière' },
  },
  {
    ar: 'ض',
    nomAr: 'ضَاد',
    nom: 'ḍâd',
    translit: 'ḍ',
    prononciation: 'Un « d » lourd, prononcé avec le côté de la langue.',
    makhraj: 'langue',
    articulation: 'Le côté de la langue pousse contre les molaires du haut.',
    liante: true,
    solaire: true,
    difficile: true,
    memo: "L'arabe est surnommé « la langue du ḍâd » : ce son n'existe dans presque aucune autre langue. Sourate Al-Fâtiha se termine par elle : wa lâ-ḍ-ḍâllîn.",
    exemple: { ar: 'ضَلَال', translit: 'ḍalâl', fr: "l'égarement" },
  },
  {
    ar: 'ط',
    nomAr: 'طَاء',
    nom: 'ṭâ',
    translit: 'ṭ',
    prononciation: 'Un « t » lourd et sombre, langue creusée.',
    makhraj: 'langue',
    articulation: 'Comme tâ, mais l’arrière de la langue se soulève.',
    liante: true,
    solaire: true,
    difficile: true,
    memo: 'Emphatique de tâ. Compare : تَاب (il s’est repenti) et طَاب (il est devenu bon) — deux mots différents.',
    exemple: { ar: 'طَيِّب', translit: 'ṭayyib', fr: 'bon, pur' },
  },
  {
    ar: 'ظ',
    nomAr: 'ظَاء',
    nom: 'ẓâ',
    translit: 'ẓ',
    prononciation: 'Le « th » de « this », mais lourd et creusé.',
    makhraj: 'langue',
    articulation: 'Comme dhâl, avec l’arrière de la langue soulevé.',
    liante: true,
    solaire: true,
    difficile: true,
    memo: 'Ṭâ avec un point. C’est le ẓâ de ẓulm (l’injustice).',
    exemple: { ar: 'ظُلْم', translit: 'ẓulm', fr: "l'injustice" },
  },
  {
    ar: 'ع',
    nomAr: 'عَيْن',
    nom: 'ʿayn',
    translit: 'ʿ',
    prononciation: 'Un son de gorge serrée, avec la voix. Aucun équivalent français.',
    makhraj: 'gorge',
    articulation: 'Milieu de la gorge, cordes vocales actives.',
    liante: true,
    solaire: false,
    difficile: true,
    memo: "La lettre la plus difficile pour un francophone. Essaie de dire « a » en serrant la gorge comme pour soulever une charge. C'est le ʿayn de ʿilm (la science) et de ʿabd (serviteur).",
    exemple: { ar: 'عِلْم', translit: 'ʿilm', fr: 'la science' },
  },
  {
    ar: 'غ',
    nomAr: 'غَيْن',
    nom: 'ghayn',
    translit: 'gh',
    prononciation: 'Proche du « r » français de « Paris » — un raclement doux.',
    makhraj: 'gorge',
    articulation: 'Haut de la gorge, avec la voix.',
    liante: true,
    solaire: false,
    difficile: true,
    memo: 'ʿAyn avec un point au-dessus. Bonne nouvelle : c’est le seul son arabe qui ressemble au « r » français.',
    exemple: { ar: 'غَفُور', translit: 'ghafûr', fr: 'le Très-Pardonnant' },
  },
  {
    ar: 'ف',
    nomAr: 'فَاء',
    nom: 'fâ',
    translit: 'f',
    prononciation: 'Comme le « f » de « feu ».',
    makhraj: 'lèvres',
    articulation: 'Lèvre inférieure contre les incisives du haut.',
    liante: true,
    solaire: false,
    difficile: false,
    memo: 'Une boucle avec un point au-dessus.',
    exemple: { ar: 'فَتْح', translit: 'fatḥ', fr: 'la victoire, l’ouverture' },
  },
  {
    ar: 'ق',
    nomAr: 'قَاف',
    nom: 'qâf',
    translit: 'q',
    prononciation: 'Un « k » produit tout au fond de la bouche, plus grave.',
    makhraj: 'gorge',
    articulation: 'Arrière de la langue contre le palais mou.',
    liante: true,
    solaire: false,
    difficile: true,
    memo: 'Deux points au-dessus. À distinguer du kâf : قَلْب (le cœur) et كَلْب (le chien) ne diffèrent que par là.',
    exemple: { ar: 'قَلْب', translit: 'qalb', fr: 'le cœur' },
  },
  {
    ar: 'ك',
    nomAr: 'كَاف',
    nom: 'kâf',
    translit: 'k',
    prononciation: 'Comme le « c » de « carte ».',
    makhraj: 'palais',
    articulation: 'Arrière de la langue contre le palais, plus en avant que qâf.',
    liante: true,
    solaire: false,
    difficile: false,
    exemple: { ar: 'كِتَاب', translit: 'kitâb', fr: 'un livre' },
  },
  {
    ar: 'ل',
    nomAr: 'لَام',
    nom: 'lâm',
    translit: 'l',
    prononciation: 'Comme le « l » de « lune ».',
    makhraj: 'langue',
    articulation: 'Les côtés de la langue touchent le palais.',
    liante: true,
    solaire: true,
    difficile: false,
    memo: 'Dans « Allâh », le lâm devient lourd et sombre — c’est la seule exception de la langue.',
    exemple: { ar: 'لَيْل', translit: 'layl', fr: 'la nuit' },
  },
  {
    ar: 'م',
    nomAr: 'مِيم',
    nom: 'mîm',
    translit: 'm',
    prononciation: 'Comme le « m » de « maison ».',
    makhraj: 'lèvres',
    articulation: 'Les deux lèvres, avec passage de l’air par le nez.',
    liante: true,
    solaire: false,
    difficile: false,
    memo: 'Une petite boucle avec une queue. C’est le mîm de Malik.',
    exemple: { ar: 'مَلِك', translit: 'malik', fr: 'roi' },
  },
  {
    ar: 'ن',
    nomAr: 'نُون',
    nom: 'nûn',
    translit: 'n',
    prononciation: 'Comme le « n » de « nuit ».',
    makhraj: 'nasal',
    articulation: 'Pointe de la langue, air par le nez.',
    liante: true,
    solaire: true,
    difficile: false,
    memo: 'Un bol avec un point au milieu.',
    exemple: { ar: 'نُور', translit: 'nûr', fr: 'la lumière' },
  },
  {
    ar: 'ه',
    nomAr: 'هَاء',
    nom: 'hâ',
    translit: 'h',
    prononciation: 'Un « h » aspiré léger, comme le « h » anglais de « hello ».',
    makhraj: 'gorge',
    articulation: 'Fond de la gorge, souffle simple.',
    liante: true,
    solaire: false,
    difficile: true,
    memo: 'Plus douce que ḥâ (ح), qui vient du milieu de la gorge et racle davantage. Le « h » français, lui, est muet : ici il s’entend toujours.',
    exemple: { ar: 'هُدًى', translit: 'hudâ', fr: 'la guidance' },
  },
  {
    ar: 'و',
    nomAr: 'وَاو',
    nom: 'wâw',
    translit: 'w / û',
    prononciation: 'Le « w » de « oui », ou un « ou » long selon la position.',
    makhraj: 'lèvres',
    articulation: 'Les lèvres s’arrondissent.',
    liante: false,
    solaire: false,
    difficile: false,
    memo: 'Elle sert aussi de voyelle longue « ou », et de conjonction « et » quand elle est seule devant un mot.',
    exemple: { ar: 'وَعْد', translit: 'waʿd', fr: 'une promesse' },
  },
  {
    ar: 'ي',
    nomAr: 'يَاء',
    nom: 'yâ',
    translit: 'y / î',
    prononciation: 'Le « y » de « yeux », ou un « i » long selon la position.',
    makhraj: 'palais',
    articulation: 'Milieu de la langue vers le palais.',
    liante: true,
    solaire: false,
    difficile: false,
    memo: 'Deux points en dessous. Elle sert aussi de voyelle longue « i ».',
    exemple: { ar: 'يَوْم', translit: 'yawm', fr: 'un jour' },
  },
];

// ---------------------------------------------------------------------------
// Voyelles brèves et signes
// ---------------------------------------------------------------------------

export interface Signe {
  /** Le signe, posé sur un bâ (ب) pour être visible. */
  exemple: string;
  nom: string;
  nomAr: string;
  role: string;
  note?: string;
}

export const SIGNES: Signe[] = [
  {
    exemple: 'بَ',
    nom: 'fatḥa',
    nomAr: 'فَتْحَة',
    role: 'Voyelle brève « a ». Un trait au-dessus.',
    note: "« Fatḥa » vient de « ouvrir » : la bouche s'ouvre.",
  },
  {
    exemple: 'بِ',
    nom: 'kasra',
    nomAr: 'كَسْرَة',
    role: 'Voyelle brève « i ». Un trait en dessous.',
    note: "« Kasra » vient de « briser » : le son descend.",
  },
  {
    exemple: 'بُ',
    nom: 'ḍamma',
    nomAr: 'ضَمَّة',
    role: 'Voyelle brève « ou ». Une petite boucle au-dessus.',
    note: "« Ḍamma » vient de « rassembler » : les lèvres se resserrent.",
  },
  {
    exemple: 'بْ',
    nom: 'sukûn',
    nomAr: 'سُكُون',
    role: 'Absence de voyelle : la lettre se prononce seule, sèche.',
    note: "« Sukûn » veut dire « repos, immobilité ».",
  },
  {
    exemple: 'بّ',
    nom: 'shadda',
    nomAr: 'شَدَّة',
    role: 'Double la lettre : on la tient plus longtemps.',
    note: "De la racine ش-د-د (« être intense »). Elle change le sens : رَبَّنَا n'est pas رَبَنَا.",
  },
  {
    exemple: 'بً',
    nom: 'tanwîn fatḥ',
    nomAr: 'تَنْوِين',
    role: 'Se prononce « -an ». Marque l’indéfini en fin de mot.',
  },
  {
    exemple: 'بٍ',
    nom: 'tanwîn kasr',
    nomAr: 'تَنْوِين',
    role: 'Se prononce « -in ».',
  },
  {
    exemple: 'بٌ',
    nom: 'tanwîn ḍamm',
    nomAr: 'تَنْوِين',
    role: 'Se prononce « -oun ».',
  },
  {
    exemple: 'بَا',
    nom: 'alif de prolongation',
    nomAr: 'مَدّ',
    role: 'Allonge le « a » sur deux temps.',
    note: 'Les trois voyelles longues : ا pour â, و pour û, ي pour î.',
  },
  {
    exemple: 'ء',
    nom: 'hamza',
    nomAr: 'هَمْزَة',
    role: 'Coup de glotte — l’arrêt entre les deux « a » de « aa » prononcé net.',
    note: "Elle se pose sur un support (أ إ ؤ ئ) ou s'écrit seule.",
  },
];

// ---------------------------------------------------------------------------
// Formes contextuelles
// ---------------------------------------------------------------------------

/** Liant de largeur nulle : force le rendu d'une forme attachée. */
const ZWJ = '‍';

export interface FormesLettre {
  isolee: string;
  initiale: string;
  mediane: string;
  finale: string;
}

/**
 * Les quatre formes d'une lettre.
 *
 * On ne les stocke pas : on laisse la police faire son travail en encadrant la
 * lettre de liants. Le résultat est exact pour les 28 lettres, y compris pour
 * les six qui ne s'attachent pas à la suivante — leurs formes initiale et
 * médiane sont alors identiques à l'isolée et à la finale, ce qui est
 * précisément ce qu'il faut montrer.
 */
export function formes(lettre: string): FormesLettre {
  return {
    isolee: lettre,
    initiale: lettre + ZWJ,
    mediane: ZWJ + lettre + ZWJ,
    finale: ZWJ + lettre,
  };
}

/** Les six lettres qui ne s'attachent jamais à la suivante. */
export const NON_LIANTES = LETTRES.filter((l) => !l.liante);

/** Les 14 lettres solaires : le « l » de « al- » s'y assimile. */
export const SOLAIRES = LETTRES.filter((l) => l.solaire);

/** Les 14 lettres lunaires : le « l » de « al- » reste audible. */
export const LUNAIRES = LETTRES.filter((l) => !l.solaire);

/** Les sons qui n'existent pas en français — à travailler en priorité. */
export const DIFFICILES = LETTRES.filter((l) => l.difficile);

export function getLettre(ar: string): Lettre | undefined {
  return LETTRES.find((l) => l.ar === ar);
}
