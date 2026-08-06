/**
 * Apprentissage de la récitation.
 *
 * Parti pris : partir de l'oreille, pas de la grammaire. Chaque règle est
 * ancrée dans une sourate courte que l'on connaît déjà par cœur — Al-Fâtiha,
 * Al-Ikhlâs, Al-Falaq, Al-Fîl, Al-Masad. On entend la règle avant de la nommer,
 * et l'audio du verset est à portée de clic.
 *
 * Le tajwid s'apprend en récitant devant quelqu'un qui corrige. Ce module donne
 * les repères ; il ne remplace pas cette oreille-là.
 */

export type NiveauRegle = 1 | 2 | 3;

export interface Exemple {
  /** Le mot ou groupe de mots concerné. */
  ar: string;
  translit: string;
  /** Sourate et verset, pour écouter. */
  sourate: number;
  verset: number;
  /** Ce qui se passe à l'oreille. */
  ecoute: string;
}

export interface Regle {
  id: string;
  niveau: NiveauRegle;
  nom: string;
  nomAr: string;
  /** En une phrase, sans jargon. */
  resume: string;
  /** L'explication complète. */
  explication: string;
  /** Les lettres concernées, s'il y en a une liste. */
  lettres?: string;
  /** Le repère qui permet de la reconnaître dans le texte. */
  repere?: string;
  exemples: Exemple[];
  /** L'erreur classique du débutant francophone. */
  piege?: string;
}

export const NIVEAUX: { n: NiveauRegle; nom: string; texte: string }[] = [
  {
    n: 1,
    nom: 'Les bases',
    texte: 'De quoi lire correctement une sourate courte. Commence ici.',
  },
  {
    n: 2,
    nom: 'Le noûn et le mîm',
    texte: 'Les quatre règles qui reviennent à chaque page. C’est le cœur du tajwid.',
  },
  {
    n: 3,
    nom: 'Aller plus loin',
    texte: 'Les prolongations longues et les arrêts.',
  },
];

export const REGLES: Regle[] = [
  // ------------------------------------------------------------- niveau 1
  {
    id: 'voyelles',
    niveau: 1,
    nom: 'Les trois voyelles',
    nomAr: 'الحَرَكات',
    resume: 'Un trait au-dessus, un trait en dessous, une boucle : a, i, ou.',
    explication:
      "L'arabe n'écrit pas les voyelles courtes dans le corps de la lettre : ce sont des signes ajoutés. Fatha (trait au-dessus) = « a ». Kasra (trait en dessous) = « i ». Damma (petite boucle au-dessus) = « ou ». Le Coran est entièrement vocalisé, donc tout est indiqué — c'est un texte fait pour être lu à voix haute.",
    repere: 'بَ = ba · بِ = bi · بُ = bou',
    exemples: [
      {
        ar: 'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
        translit: 'Qul huwa-Llâhu ahad',
        sourate: 112,
        verset: 1,
        ecoute: 'Damma sur le qâf (qou), damma sur le hâ (hou) : écoute les « ou » successifs.',
      },
    ],
    piege:
      "Ne pas « avaler » les voyelles comme en français. Chaque voyelle courte s'entend distinctement, sur un temps.",
  },
  {
    id: 'sukun',
    niveau: 1,
    nom: 'Le sukûn',
    nomAr: 'السُّكون',
    resume: 'Un petit rond : la lettre se prononce sèche, sans voyelle.',
    explication:
      "Le sukûn (ْ) indique l'absence de voyelle. La lettre se prononce seule et s'attache à ce qui précède. C'est le signe qui déclenche presque toutes les règles du tajwid : c'est sur une lettre à sukûn qu'on applique le qalqala, l'ikhfâ', l'idghâm…",
    repere: 'قُلْ — le lâm porte un sukûn : « qoul », pas « qoulou »',
    exemples: [
      {
        ar: 'أَلَمْ تَرَ',
        translit: 'A-lam tara',
        sourate: 105,
        verset: 1,
        ecoute: 'Le mîm de « lam » est sec, sans voyelle, puis on enchaîne sur « tara ».',
      },
    ],
  },
  {
    id: 'shadda',
    niveau: 1,
    nom: 'La shadda',
    nomAr: 'الشَّدَّة',
    resume: 'Un petit « w » : la lettre est doublée, on la tient plus longtemps.',
    explication:
      "La shadda (ّ) double la lettre. On la maintient environ deux temps au lieu d'un. Ce n'est pas un détail d'esthétique : elle change le sens. رَبَّنَا (rabbanâ, notre Seigneur) n'est pas رَبَنَا.",
    repere: 'Sur un noûn ou un mîm, la shadda impose en plus une nasalisation de deux temps.',
    exemples: [
      {
        ar: 'إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ',
        translit: 'Inna shâni’aka huwa-l-abtar',
        sourate: 108,
        verset: 3,
        ecoute:
          'Le noûn de « inna » porte une shadda : on le tient, et le son passe par le nez. C’est la ghunna.',
      },
      {
        ar: 'تَبَّتْ يَدَا أَبِي لَهَبٍ',
        translit: 'Tabbat yadâ abî lahab',
        sourate: 111,
        verset: 1,
        ecoute: 'Le bâ doublé de « tabbat » se tient nettement.',
      },
    ],
    piege: "En français on ne double pas les consonnes à l'oral. Ici, si.",
  },
  {
    id: 'qalqala',
    niveau: 1,
    nom: 'La qalqala',
    nomAr: 'القَلْقَلة',
    resume: 'Cinq lettres qui « rebondissent » quand elles n’ont pas de voyelle.',
    explication:
      "Cinq lettres — ق ط ب ج د — produisent un petit rebond, un écho, lorsqu'elles portent un sukûn ou qu'on s'arrête dessus. Le son ne s'éteint pas net : il claque légèrement. C'est la règle la plus facile à entendre, et la plus satisfaisante à réussir.",
    lettres: 'ق ط ب ج د',
    repere: 'Moyen mnémotechnique arabe : قُطْبُ جَدٍ (qutbu jad).',
    exemples: [
      {
        ar: 'قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ',
        translit: 'Qul a‘ûdhu bi-rabbi-l-falaq',
        sourate: 113,
        verset: 1,
        ecoute: 'En t’arrêtant sur « al-falaq », le qâf final rebondit : « falaq-q ».',
      },
      {
        ar: 'وَتَبَّ',
        translit: 'Wa tabb',
        sourate: 111,
        verset: 1,
        ecoute: 'Arrêt sur le bâ : le son claque légèrement au lieu de s’éteindre.',
      },
    ],
    piege:
      "Ne pas ajouter de voyelle. Ce n'est pas « falaqa » ni « falaqi » : c'est un rebond sec, sans voyelle.",
  },
  {
    id: 'madd-naturel',
    niveau: 1,
    nom: 'La prolongation naturelle',
    nomAr: 'المَدّ الطَّبيعي',
    resume: 'Alif, wâw, yâ après leur voyelle : on tient deux temps.',
    explication:
      "Quand un alif suit une fatha, un wâw suit une damma, ou un yâ suit une kasra, la voyelle s'allonge sur deux temps — environ le temps de dire « un, deux ». C'est la prolongation la plus fréquente du Coran ; elle ne se note pas, elle se voit à la suite des lettres.",
    lettres: 'ا و ي',
    exemples: [
      {
        ar: 'مَالِكِ يَوْمِ ٱلدِّينِ',
        translit: 'Mâliki yawmi-d-dîn',
        sourate: 1,
        verset: 4,
        ecoute: 'Le « â » de Mâlik et le « î » de dîn tiennent deux temps chacun.',
      },
      {
        ar: 'قُلْ يَٰٓأَيُّهَا ٱلْكَٰفِرُونَ',
        translit: 'Qul yâ ayyuha-l-kâfirûn',
        sourate: 109,
        verset: 1,
        ecoute: 'Le « û » de kâfirûn s’étire nettement en fin de verset.',
      },
    ],
    piege:
      "L'erreur la plus courante du francophone : écourter. Un « â » long tenu un seul temps change le mot.",
  },

  // ------------------------------------------------------------- niveau 2
  {
    id: 'izhar',
    niveau: 2,
    nom: 'L’izhâr — on prononce clairement',
    nomAr: 'الإِظْهار',
    resume: 'Noûn sans voyelle suivi d’une lettre de gorge : on l’articule net.',
    explication:
      "Quand un noûn à sukûn (نْ) ou un tanwîn est suivi de l'une des six lettres de la gorge, on prononce le noûn clairement, sans nasaliser ni fondre. C'est le cas le plus simple : on ne fait rien de particulier.",
    lettres: 'ء ه ع ح غ خ',
    repere: 'Les six lettres viennent toutes de la gorge — d’où le nom « izhâr halqî ».',
    exemples: [
      {
        ar: 'مِنْ خَوْفٍ',
        translit: 'Min khawf',
        sourate: 106,
        verset: 4,
        ecoute: 'Le noûn de « min » s’entend distinctement avant le khâ. Aucune fusion.',
      },
    ],
  },
  {
    id: 'idgham',
    niveau: 2,
    nom: 'L’idghâm — on fond dans la suivante',
    nomAr: 'الإِدْغام',
    resume: 'Noûn sans voyelle suivi de six lettres : il disparaît dans la suivante.',
    explication:
      "Devant ي ر م ل و ن, le noûn à sukûn ou le tanwîn se fond dans la lettre qui suit : on ne l'entend plus comme un « n » distinct. Avec ي ن م و, la fusion s'accompagne d'une nasalisation de deux temps (ghunna). Avec ل et ر, il n'y a pas de nasalisation : la fusion est nette et sèche.",
    lettres: 'ي ر م ل و ن',
    repere: 'Moyen mnémotechnique arabe : يَرْمَلُونَ (yarmalûn).',
    exemples: [
      {
        ar: 'وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ',
        translit: 'Wa lam yakun lahû kufuwan ahad',
        sourate: 112,
        verset: 4,
        ecoute:
          'Le noûn de « yakun » disparaît dans le lâm : on entend « yakul-lahû », sans nasalisation.',
      },
    ],
    piege:
      "Ne pas prononcer le noûn puis la lettre. Il n'y a plus qu'un seul son, celui de la lettre suivante, doublé.",
  },
  {
    id: 'iqlab',
    niveau: 2,
    nom: 'L’iqlâb — le noûn devient un mîm',
    nomAr: 'الإِقْلاب',
    resume: 'Noûn sans voyelle suivi d’un bâ : il se change en mîm nasalisé.',
    explication:
      "Une seule lettre déclenche cette règle : le bâ (ب). Le noûn à sukûn ou le tanwîn se transforme alors en mîm, prononcé avec les lèvres légèrement jointes et une nasalisation de deux temps.",
    lettres: 'ب',
    repere: 'Dans le moushaf, un petit mîm (ۢ) est imprimé au-dessus du noûn concerné.',
    exemples: [
      {
        ar: 'لَيُنۢبَذَنَّ',
        translit: 'La-yunbadhanna',
        sourate: 104,
        verset: 4,
        ecoute: 'On n’entend pas « youn-badhanna » mais « youm-badhanna », avec le nez.',
      },
    ],
  },
  {
    id: 'ikhfa',
    niveau: 2,
    nom: 'L’ikhfâ’ — on estompe',
    nomAr: 'الإِخْفاء',
    resume: 'Devant les quinze lettres restantes : un son intermédiaire, nasalisé.',
    explication:
      "Ce n'est ni un noûn clair, ni une fusion : la langue se prépare à la lettre suivante sans toucher son point d'articulation, et le son passe par le nez pendant deux temps. C'est la règle qui demande le plus d'écoute — et de loin la plus fréquente, puisqu'elle concerne les quinze lettres qui ne relèvent d'aucune des trois autres.",
    lettres: 'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك',
    repere: 'Toutes les lettres qui ne sont ni de gorge, ni de « yarmalûn », ni le bâ.',
    exemples: [
      {
        ar: 'مِن شَرِّ مَا خَلَقَ',
        translit: 'Min sharri mâ khalaq',
        sourate: 113,
        verset: 2,
        ecoute:
          'Le noûn de « min » ne s’entend pas franchement : il se dissout dans une nasalisation avant le shîn.',
      },
    ],
    piege:
      "Beaucoup de débutants prononcent un « n » net. Écoute un récitateur au ralenti sur ce passage : le « n » n'y est pas.",
  },
  {
    id: 'mim-sakina',
    niveau: 2,
    nom: 'Le mîm sans voyelle',
    nomAr: 'المِيم السَّاكِنة',
    resume: 'Trois cas, selon la lettre qui suit.',
    explication:
      "Devant un bâ (ب) : les lèvres se joignent légèrement et le son passe par le nez — c'est l'ikhfâ' shafawî. Devant un autre mîm : les deux se fondent avec nasalisation — l'idghâm shafawî. Devant toute autre lettre : le mîm se prononce clairement — l'izhâr shafawî.",
    repere: '« Shafawî » vient de شَفَة, la lèvre.',
    exemples: [
      {
        ar: 'تَرْمِيهِم بِحِجَارَةٍ',
        translit: 'Tarmîhim bi-hijâra',
        sourate: 105,
        verset: 4,
        ecoute: 'Mîm suivi d’un bâ : les lèvres s’effleurent, le son passe par le nez.',
      },
      {
        ar: 'أَلَمْ تَرَ',
        translit: 'A-lam tara',
        sourate: 105,
        verset: 1,
        ecoute: 'Mîm suivi d’un tâ : rien de particulier, on articule le mîm clairement.',
      },
    ],
  },

  // ------------------------------------------------------------- niveau 3
  {
    id: 'madd-long',
    niveau: 3,
    nom: 'Les prolongations longues',
    nomAr: 'المَدّ الفَرْعي',
    resume: 'Quand une hamza ou un sukûn suit une voyelle longue : quatre à six temps.',
    explication:
      "Si une voyelle longue est suivie d'une hamza (ء) ou d'une lettre à sukûn, la prolongation s'étire : quatre, cinq ou six temps selon le cas et l'école de lecture. Dans le moushaf, un petit signe ondulé (~) posé sur la voyelle longue signale ces prolongations.",
    repere: 'Le signe ~ au-dessus d’un alif, d’un wâw ou d’un yâ.',
    exemples: [
      {
        ar: 'وَلَا ٱلضَّآلِّينَ',
        translit: 'Wa lâ-d-dâllîn',
        sourate: 1,
        verset: 7,
        ecoute:
          'Le « â » de dâllîn est tenu six temps : c’est la prolongation la plus longue du Coran, et tu la prononces à chaque prière.',
      },
      {
        ar: 'جَآءَ نَصْرُ ٱللَّهِ',
        translit: 'Jâ’a nasru-Llâh',
        sourate: 110,
        verset: 1,
        ecoute: 'Le « â » précède une hamza : il s’allonge à quatre ou cinq temps.',
      },
    ],
  },
  {
    id: 'waqf',
    niveau: 3,
    nom: 'Les arrêts',
    nomAr: 'الوَقْف',
    resume: 'De petites lettres au-dessus du texte indiquent où s’arrêter, ou non.',
    explication:
      "Le moushaf signale les endroits où l'on peut reprendre son souffle. مـ : arrêt obligatoire, poursuivre changerait le sens. لا : ne pas s'arrêter. ج : arrêt permis. قلى : mieux vaut s'arrêter. صلى : mieux vaut poursuivre. ∴ ∴ : arrêt sur l'un des deux, jamais les deux. En s'arrêtant, on ne prononce pas la voyelle finale du mot.",
    repere: 'Les petites lettres isolées au-dessus de la ligne, entre les mots.',
    exemples: [
      {
        ar: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
        translit: 'Al-hamdu li-Llâhi rabbi-l-‘âlamîn',
        sourate: 1,
        verset: 2,
        ecoute:
          'En t’arrêtant en fin de verset, « al-‘âlamîn » perd sa voyelle finale : on ne dit pas « al-‘âlamîna ».',
      },
    ],
    piege:
      "S'arrêter au milieu d'une phrase parce qu'on manque de souffle est permis — mais il faut alors reprendre quelques mots en arrière.",
  },
];

export function reglesDuNiveau(n: NiveauRegle): Regle[] {
  return REGLES.filter((r) => r.niveau === n);
}

export function getRegle(id: string): Regle | undefined {
  return REGLES.find((r) => r.id === id);
}

export const CADRE_TAJWID =
  "Le tajwid s'apprend en récitant devant quelqu'un qui corrige. Ce module te donne les repères et l'oreille ; il ne remplace pas un enseignant, et personne n'apprend à réciter uniquement avec un écran.";
