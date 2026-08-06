/**
 * Les douas essentielles du quotidien.
 *
 * Rédigées ici plutôt que récupérées d'une source externe : aucun jeu de
 * données français fiable n'existe pour le Hisn al-Muslim, et une invocation
 * mal transcrite est pire que pas d'invocation du tout. Chacune est donc
 * accompagnée de sa source, vérifiable.
 *
 * Ce sont les invocations que l'on emploie réellement chaque jour — pas un
 * catalogue exhaustif.
 */

export type CategorieDoua =
  | 'quotidien'
  | 'priere'
  | 'matin-soir'
  | 'repas'
  | 'maison-voyage'
  | 'epreuve'
  | 'coranique';

export interface Categorie {
  cle: CategorieDoua;
  nom: string;
  icone: string;
  description: string;
}

export const CATEGORIES: Categorie[] = [
  {
    cle: 'quotidien',
    nom: 'Formules du quotidien',
    icone: '☀',
    description: 'Les phrases qui reviennent des dizaines de fois par jour.',
  },
  {
    cle: 'priere',
    nom: 'Autour de la prière',
    icone: '⌖',
    description: 'Ce qui se dit pendant et après la salât.',
  },
  {
    cle: 'matin-soir',
    nom: 'Matin et soir',
    icone: '◐',
    description: "Les adhkâr du lever et du coucher.",
  },
  {
    cle: 'repas',
    nom: 'Repas',
    icone: '◔',
    description: 'Avant, après, et en cas d’oubli.',
  },
  {
    cle: 'maison-voyage',
    nom: 'Maison, sortie, voyage',
    icone: '⌂',
    description: 'Entrer, sortir, se déplacer, rentrer chez soi.',
  },
  {
    cle: 'epreuve',
    nom: 'Épreuve et angoisse',
    icone: '☁',
    description: 'Ce que le Prophète ﷺ disait dans la difficulté.',
  },
  {
    cle: 'coranique',
    nom: 'Invocations du Coran',
    icone: '❁',
    description: 'Les douas que le Coran lui-même met dans notre bouche.',
  },
];

export interface Doua {
  id: string;
  categorie: CategorieDoua;
  /** Le moment ou la raison de dire cette invocation. */
  quand: string;
  ar: string;
  translit: string;
  fr: string;
  source: string;
  /** Nombre de répétitions, si la Sunna en précise un. */
  repetitions?: number;
  note?: string;
}

export const DOUAS: Doua[] = [
  // ---------------------------------------------------------------- quotidien
  {
    id: 'basmala',
    categorie: 'quotidien',
    quand: 'Avant toute action qui compte',
    ar: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    translit: 'Bismi-Llâhi-r-Rahmâni-r-Rahîm',
    fr: 'Au nom d’Allah, le Tout-Miséricordieux, le Très-Miséricordieux.',
    source: 'Coran 1:1',
    note: "Commencer par le nom d'Allah, c'est rattacher son acte à Lui. Le Prophète ﷺ a dit que toute affaire d'importance qui ne commence pas par cela est « amputée ».",
  },
  {
    id: 'hamdala',
    categorie: 'quotidien',
    quand: 'Après un bienfait, ou simplement pour reconnaître',
    ar: 'الْحَمْدُ لِلَّهِ',
    translit: 'Al-hamdu li-Llâh',
    fr: 'Louange à Allah.',
    source: 'Coran 1:2',
  },
  {
    id: 'in-sha-allah',
    categorie: 'quotidien',
    quand: 'En parlant d’une action future',
    ar: 'إِنْ شَاءَ اللَّهُ',
    translit: 'In shâ’a-Llâh',
    fr: 'Si Allah le veut.',
    source: 'Coran 18:23-24',
    note: "Le Coran en fait une obligation : « Ne dis jamais : je ferai cela demain, sans ajouter : si Allah le veut. »",
  },
  {
    id: 'ma-sha-allah',
    categorie: 'quotidien',
    quand: 'Devant quelque chose de beau ou de réussi',
    ar: 'مَا شَاءَ اللَّهُ، لَا قُوَّةَ إِلَّا بِاللَّهِ',
    translit: 'Mâ shâ’a-Llâh, lâ quwwata illâ bi-Llâh',
    fr: 'Ce qu’Allah a voulu ! Il n’est de force qu’en Allah.',
    source: 'Coran 18:39',
    note: "Se dit pour écarter le mauvais œil quand on admire quelque chose.",
  },
  {
    id: 'istighfar',
    categorie: 'quotidien',
    quand: 'À tout moment, et après chaque prière',
    ar: 'أَسْتَغْفِرُ اللَّهَ',
    translit: 'Astaghfiru-Llâh',
    fr: 'Je demande pardon à Allah.',
    source: 'Sahih Muslim',
    note: "Le Prophète ﷺ, malgré son rang, le disait plus de soixante-dix fois par jour.",
  },
  {
    id: 'salat-nabi',
    categorie: 'quotidien',
    quand: 'Chaque fois que le Prophète ﷺ est mentionné',
    ar: 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ',
    translit: 'Sallâ-Llâhu ‘alayhi wa sallam',
    fr: 'Qu’Allah prie sur lui et le salue.',
    source: 'Coran 33:56',
  },
  {
    id: 'istirja',
    categorie: 'quotidien',
    quand: 'Face à un malheur, petit ou grand',
    ar: 'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
    translit: 'Innâ li-Llâhi wa innâ ilayhi râji‘ûn',
    fr: 'Nous appartenons à Allah, et c’est à Lui que nous retournons.',
    source: 'Coran 2:156',
    note: "Vaut pour tout ce qui contrarie — jusqu'à la lampe qui s'éteint, disait-on.",
  },
  {
    id: 'jazak-allah',
    categorie: 'quotidien',
    quand: 'Pour remercier quelqu’un',
    ar: 'جَزَاكَ اللَّهُ خَيْرًا',
    translit: 'Jazâka-Llâhu khayran',
    fr: 'Qu’Allah te rétribue en bien.',
    source: 'Sunan at-Tirmidhi',
    note: "À une femme : jazâki-Llâhu khayran. À plusieurs : jazâkumu-Llâhu khayran.",
  },
  {
    id: 'tahlil',
    categorie: 'quotidien',
    quand: 'Formule de rappel, à répéter',
    ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
    translit:
      'Lâ ilâha illâ-Llâhu wahdahu lâ sharîka lah, lahu-l-mulku wa lahu-l-hamdu wa huwa ‘alâ kulli shay’in qadîr',
    fr: 'Nul dieu sinon Allah, seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose.',
    source: 'Sahih al-Bukhari',
    repetitions: 100,
    note: "Dit cent fois dans la journée : équivalent de l'affranchissement de dix esclaves, et une protection contre le diable jusqu'au soir.",
  },

  // ------------------------------------------------------------------ prière
  {
    id: 'douaa-istiftah',
    categorie: 'priere',
    quand: 'Après le takbîr d’ouverture',
    ar: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَىٰ جَدُّكَ، وَلَا إِلَٰهَ غَيْرُكَ',
    translit:
      'Subhânaka-Llâhumma wa bi-hamdik, wa tabâraka-smuk, wa ta‘âlâ jadduk, wa lâ ilâha ghayruk',
    fr: 'Gloire à Toi, ô Allah, et par Ta louange. Béni soit Ton nom, élevée soit Ta majesté, et il n’est de divinité autre que Toi.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
  },
  {
    id: 'ruku',
    categorie: 'priere',
    quand: 'Dans l’inclinaison',
    ar: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
    translit: 'Subhâna rabbiya-l-‘Azîm',
    fr: 'Gloire à mon Seigneur, l’Immense.',
    source: 'Sahih Muslim',
    repetitions: 3,
  },
  {
    id: 'sujud',
    categorie: 'priere',
    quand: 'Dans la prosternation',
    ar: 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ',
    translit: 'Subhâna rabbiya-l-A‘lâ',
    fr: 'Gloire à mon Seigneur, le Très-Haut.',
    source: 'Sahih Muslim',
    repetitions: 3,
  },
  {
    id: 'entre-sujud',
    categorie: 'priere',
    quand: 'Assis entre les deux prosternations',
    ar: 'رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي',
    translit: 'Rabbi-ghfir lî, rabbi-ghfir lî',
    fr: 'Seigneur, pardonne-moi. Seigneur, pardonne-moi.',
    source: 'Sunan Abi Dawud',
  },
  {
    id: 'tashahhud',
    categorie: 'priere',
    quand: 'Assis, à la fin de la prière',
    ar: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَىٰ عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    translit:
      'At-tahiyyâtu li-Llâhi wa-s-salawâtu wa-t-tayyibât. As-salâmu ‘alayka ayyuha-n-nabiyyu wa rahmatu-Llâhi wa barakâtuh. As-salâmu ‘alaynâ wa ‘alâ ‘ibâdi-Llâhi-s-sâlihîn. Ash-hadu an lâ ilâha illâ-Llâh, wa ash-hadu anna Muhammadan ‘abduhu wa rasûluh.',
    fr: 'Les salutations, les prières et les bonnes œuvres appartiennent à Allah. Que la paix soit sur toi, ô Prophète, ainsi que la miséricorde d’Allah et Ses bénédictions. Que la paix soit sur nous et sur les serviteurs vertueux d’Allah. J’atteste qu’il n’est de divinité qu’Allah, et j’atteste que Muhammad est Son serviteur et Son messager.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
  },
  {
    id: 'salat-ibrahimiyya',
    categorie: 'priere',
    quand: 'Après le tashahhud',
    ar: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ',
    translit:
      'Allâhumma salli ‘alâ Muhammadin wa ‘alâ âli Muhammad, kamâ sallayta ‘alâ Ibrâhîma wa ‘alâ âli Ibrâhîm, innaka hamîdun majîd',
    fr: 'Ô Allah, prie sur Muhammad et sur la famille de Muhammad, comme Tu as prié sur Ibrahim et sur la famille d’Ibrahim. Tu es certes Digne de louange, Glorieux.',
    source: 'Sahih al-Bukhari',
  },
  {
    id: 'apres-priere',
    categorie: 'priere',
    quand: 'Immédiatement après le taslîm',
    ar: 'أَسْتَغْفِرُ اللَّهَ (ثَلَاثًا) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
    translit:
      'Astaghfiru-Llâh (×3). Allâhumma anta-s-salâmu wa minka-s-salâm, tabârakta yâ dha-l-jalâli wa-l-ikrâm',
    fr: 'Je demande pardon à Allah (3 fois). Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la majesté et de la générosité.',
    source: 'Sahih Muslim',
  },
  {
    id: 'tasbih-apres-priere',
    categorie: 'priere',
    quand: 'Après chaque prière obligatoire',
    ar: 'سُبْحَانَ اللَّهِ (٣٣) الْحَمْدُ لِلَّهِ (٣٣) اللَّهُ أَكْبَرُ (٣٣)',
    translit: 'Subhâna-Llâh (×33), Al-hamdu li-Llâh (×33), Allâhu akbar (×33)',
    fr: 'Gloire à Allah (33), Louange à Allah (33), Allah est le plus grand (33).',
    source: 'Sahih Muslim',
    note: "Puis, pour compléter à cent : « Lâ ilâha illâ-Llâhu wahdahu lâ sharîka lah… »",
  },
  {
    id: 'ayat-kursi-priere',
    categorie: 'priere',
    quand: 'Après chaque prière obligatoire',
    ar: 'آيَةُ الْكُرْسِيِّ',
    translit: 'Âyat al-Kursî (Coran 2:255)',
    fr: 'Le Verset du Trône.',
    source: 'Sunan an-Nasa’i',
    note: "Qui le récite après chaque prière obligatoire n'a d'autre obstacle à l'entrée au Paradis que la mort.",
  },

  // -------------------------------------------------------------- matin-soir
  {
    id: 'reveil',
    categorie: 'matin-soir',
    quand: 'Au réveil',
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    translit: 'Al-hamdu li-Llâhi-lladhî ahyânâ ba‘da mâ amâtanâ wa ilayhi-n-nushûr',
    fr: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c’est vers Lui qu’est la résurrection.',
    source: 'Sahih al-Bukhari',
    note: "Le sommeil est nommé « mort » : chaque réveil est une résurrection en miniature.",
  },
  {
    id: 'coucher',
    categorie: 'matin-soir',
    quand: 'En se couchant',
    ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    translit: 'Bismika-Llâhumma amûtu wa ahyâ',
    fr: 'C’est en Ton nom, ô Allah, que je meurs et que je vis.',
    source: 'Sahih al-Bukhari',
  },
  {
    id: 'sayyid-istighfar',
    categorie: 'matin-soir',
    quand: 'Matin et soir — le maître des demandes de pardon',
    ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ',
    translit:
      'Allâhumma anta rabbî, lâ ilâha illâ ant. Khalaqtanî wa anâ ‘abduk, wa anâ ‘alâ ‘ahdika wa wa‘dika ma-stata‘t. A‘ûdhu bika min sharri mâ sana‘t. Abû’u laka bi-ni‘matika ‘alayy, wa abû’u bi-dhanbî fa-ghfir lî, fa-innahu lâ yaghfiru-dh-dhunûba illâ ant.',
    fr: 'Ô Allah, Tu es mon Seigneur, il n’est de divinité que Toi. Tu m’as créé et je suis Ton serviteur. Je tiens Ton engagement et Ta promesse autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j’ai commis. Je reconnais Ton bienfait sur moi, et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés hormis Toi.',
    source: 'Sahih al-Bukhari',
    note: "Appelée « sayyid al-istighfâr », la maîtresse des demandes de pardon. Qui la dit le matin avec conviction et meurt dans la journée entre au Paradis.",
  },
  {
    id: 'matin-asbahna',
    categorie: 'matin-soir',
    quand: 'Le matin',
    ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    translit:
      'Asbahnâ wa asbaha-l-mulku li-Llâh, wa-l-hamdu li-Llâh, lâ ilâha illâ-Llâhu wahdahu lâ sharîka lah',
    fr: 'Nous voici au matin, et la royauté appartient à Allah. Louange à Allah. Nul dieu sinon Allah, seul, sans associé.',
    source: 'Sahih Muslim',
    note: "Le soir, on dit « Amsaynâ wa amsa-l-mulku li-Llâh… ».",
  },
  {
    id: 'protection-mots',
    categorie: 'matin-soir',
    quand: 'Matin et soir — protection',
    ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    translit: 'A‘ûdhu bi-kalimâti-Llâhi-t-tâmmâti min sharri mâ khalaq',
    fr: 'Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé.',
    source: 'Sahih Muslim',
    repetitions: 3,
  },
  {
    id: 'bismillah-protection',
    categorie: 'matin-soir',
    quand: 'Matin et soir',
    ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    translit:
      'Bismi-Llâhi-lladhî lâ yadurru ma‘a-smihi shay’un fi-l-ardi wa lâ fi-s-samâ’, wa huwa-s-Samî‘u-l-‘Alîm',
    fr: 'Au nom d’Allah, avec le nom duquel rien ne peut nuire, ni sur terre ni dans le ciel. Il est l’Audient, l’Omniscient.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    repetitions: 3,
  },
  {
    id: 'trois-quls',
    categorie: 'matin-soir',
    quand: 'Matin, soir, et avant de dormir',
    ar: 'سُورَةُ الْإِخْلَاصِ، وَالْفَلَقِ، وَالنَّاسِ',
    translit: 'Al-Ikhlâs, Al-Falaq, An-Nâs',
    fr: 'Les sourates 112, 113 et 114.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    repetitions: 3,
    note: "Trois fois chacune, matin et soir : « elles te suffiront contre toute chose ».",
  },

  // ------------------------------------------------------------------- repas
  {
    id: 'avant-repas',
    categorie: 'repas',
    quand: 'Avant de manger',
    ar: 'بِسْمِ اللَّهِ',
    translit: 'Bismi-Llâh',
    fr: 'Au nom d’Allah.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
  },
  {
    id: 'oubli-repas',
    categorie: 'repas',
    quand: 'Si l’on a oublié de dire bismillâh en commençant',
    ar: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ',
    translit: 'Bismi-Llâhi awwalahu wa âkhirah',
    fr: 'Au nom d’Allah, au début et à la fin.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
  },
  {
    id: 'apres-repas',
    categorie: 'repas',
    quand: 'Après avoir mangé',
    ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَٰذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ',
    translit:
      'Al-hamdu li-Llâhi-lladhî at‘amanî hâdhâ wa razaqanîhi min ghayri hawlin minnî wa lâ quwwa',
    fr: 'Louange à Allah qui m’a nourri de ceci et me l’a accordé sans force ni puissance de ma part.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    note: "Ses péchés passés lui sont pardonnés.",
  },
  {
    id: 'invite',
    categorie: 'repas',
    quand: 'Quand on a été invité à manger',
    ar: 'اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ، وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ',
    translit: 'Allâhumma bârik lahum fîmâ razaqtahum, wa-ghfir lahum wa-rhamhum',
    fr: 'Ô Allah, bénis-les dans ce que Tu leur as accordé, pardonne-leur et fais-leur miséricorde.',
    source: 'Sahih Muslim',
  },

  // --------------------------------------------------------- maison / voyage
  {
    id: 'sortie-maison',
    categorie: 'maison-voyage',
    quand: 'En sortant de chez soi',
    ar: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
    translit: 'Bismi-Llâh, tawakkaltu ‘ala-Llâh, wa lâ hawla wa lâ quwwata illâ bi-Llâh',
    fr: 'Au nom d’Allah. Je place ma confiance en Allah. Il n’est de puissance ni de force qu’en Allah.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
    note: "On lui dit alors : « tu es guidé, préservé et protégé », et le diable s'écarte de lui.",
  },
  {
    id: 'entree-maison',
    categorie: 'maison-voyage',
    quand: 'En entrant chez soi',
    ar: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    translit: 'Bismi-Llâhi walajnâ, wa bismi-Llâhi kharajnâ, wa ‘ala-Llâhi rabbinâ tawakkalnâ',
    fr: 'Au nom d’Allah nous entrons, au nom d’Allah nous sortons, et c’est en Allah notre Seigneur que nous plaçons notre confiance.',
    source: 'Sunan Abi Dawud',
    note: "Puis on salue les siens du salâm.",
  },
  {
    id: 'entree-toilettes',
    categorie: 'maison-voyage',
    quand: 'En entrant aux toilettes',
    ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبْثِ وَالْخَبَائِثِ',
    translit: 'Allâhumma innî a‘ûdhu bika mina-l-khubthi wa-l-khabâ’ith',
    fr: 'Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
  },
  {
    id: 'sortie-toilettes',
    categorie: 'maison-voyage',
    quand: 'En sortant des toilettes',
    ar: 'غُفْرَانَكَ',
    translit: 'Ghufrânak',
    fr: 'Ton pardon.',
    source: 'Sunan Abi Dawud, at-Tirmidhi',
  },
  {
    id: 'voyage',
    categorie: 'maison-voyage',
    quand: 'En montant dans un véhicule, en partant en voyage',
    ar: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ',
    translit:
      'Subhâna-lladhî sakhkhara lanâ hâdhâ wa mâ kunnâ lahu muqrinîn, wa innâ ilâ rabbinâ la-munqalibûn',
    fr: 'Gloire à Celui qui a mis ceci à notre service, alors que nous n’étions pas capables de le dominer. Et c’est vers notre Seigneur que nous retournerons.',
    source: 'Coran 43:13-14 ; Sunan Abi Dawud',
  },
  {
    id: 'nouveau-lieu',
    categorie: 'maison-voyage',
    quand: 'En s’arrêtant dans un lieu inconnu',
    ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
    translit: 'A‘ûdhu bi-kalimâti-Llâhi-t-tâmmâti min sharri mâ khalaq',
    fr: 'Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé.',
    source: 'Sahih Muslim',
    note: "Qui le dit ne sera atteint par rien de nuisible jusqu'à ce qu'il reparte.",
  },

  // ----------------------------------------------------------------- épreuve
  {
    id: 'hasbunallah',
    categorie: 'epreuve',
    quand: 'Face à la peur ou à une menace',
    ar: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    translit: 'Hasbunâ-Llâhu wa ni‘ma-l-wakîl',
    fr: 'Allah nous suffit, et quel excellent Protecteur !',
    source: 'Coran 3:173',
    note: "Ce qu'a dit Ibrahim jeté au feu, et ce qu'ont dit les croyants quand on leur a annoncé qu'une armée les attendait.",
  },
  {
    id: 'douaa-yunus',
    categorie: 'epreuve',
    quand: 'Dans la détresse, quand on se sent piégé',
    ar: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    translit: 'Lâ ilâha illâ anta subhânaka innî kuntu mina-z-zâlimîn',
    fr: 'Il n’est de divinité que Toi. Gloire à Toi ! J’ai été du nombre des injustes.',
    source: 'Coran 21:87',
    note: "L'invocation de Yûnus dans le ventre du poisson. « Aucun musulman ne l'emploie pour quoi que ce soit sans qu'Allah ne l'exauce. »",
  },
  {
    id: 'anxiete',
    categorie: 'epreuve',
    quand: 'En cas d’angoisse ou de tristesse',
    ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ',
    translit:
      'Allâhumma innî a‘ûdhu bika mina-l-hammi wa-l-hazan, wa-l-‘ajzi wa-l-kasal, wa-l-bukhli wa-l-jubn, wa dala‘i-d-dayni wa ghalabati-r-rijâl',
    fr: 'Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’incapacité et la paresse, l’avarice et la lâcheté, le poids de la dette et la domination des hommes.',
    source: 'Sahih al-Bukhari',
  },
  {
    id: 'malade',
    categorie: 'epreuve',
    quand: 'En rendant visite à un malade',
    ar: 'لَا بَأْسَ طَهُورٌ إِنْ شَاءَ اللَّهُ',
    translit: 'Lâ ba’sa, tahûrun in shâ’a-Llâh',
    fr: 'Ce n’est rien, c’est une purification, si Allah le veut.',
    source: 'Sahih al-Bukhari',
  },
  {
    id: 'douleur',
    categorie: 'epreuve',
    quand: 'En posant la main sur l’endroit qui fait mal',
    ar: 'بِسْمِ اللَّهِ (ثَلَاثًا) أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ (سَبْعًا)',
    translit:
      'Bismi-Llâh (×3), a‘ûdhu bi-Llâhi wa qudratihi min sharri mâ ajidu wa uhâdhir (×7)',
    fr: 'Au nom d’Allah (3 fois). Je cherche refuge auprès d’Allah et de Sa puissance contre le mal que je ressens et que je redoute (7 fois).',
    source: 'Sahih Muslim',
  },
  {
    id: 'colere',
    categorie: 'epreuve',
    quand: 'Quand la colère monte',
    ar: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',
    translit: 'A‘ûdhu bi-Llâhi mina-sh-shaytâni-r-rajîm',
    fr: 'Je cherche refuge auprès d’Allah contre Satan le lapidé.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
  },

  // --------------------------------------------------------------- coranique
  {
    id: 'rabbana-hasana',
    categorie: 'coranique',
    quand: 'La doua la plus fréquente du Prophète ﷺ',
    ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    translit: 'Rabbanâ âtinâ fi-d-dunyâ hasanatan wa fi-l-âkhirati hasanatan wa qinâ ‘adhâba-n-nâr',
    fr: 'Notre Seigneur, accorde-nous une belle part ici-bas et une belle part dans l’au-delà, et préserve-nous du châtiment du Feu.',
    source: 'Coran 2:201',
  },
  {
    id: 'rabbi-zidni-ilma',
    categorie: 'coranique',
    quand: 'Avant d’étudier ou de lire',
    ar: 'رَبِّ زِدْنِي عِلْمًا',
    translit: 'Rabbi zidnî ‘ilman',
    fr: 'Seigneur, accrois-moi en science.',
    source: 'Coran 20:114',
    note: "La seule chose qu'Allah ordonne à Son Prophète ﷺ de demander en plus.",
  },
  {
    id: 'rabbi-shrah',
    categorie: 'coranique',
    quand: 'Avant de parler en public, ou face à une tâche difficile',
    ar: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
    translit:
      'Rabbi-shrah lî sadrî, wa yassir lî amrî, wa-hlul ‘uqdatan min lisânî, yafqahû qawlî',
    fr: 'Seigneur, ouvre-moi ma poitrine, facilite-moi ma tâche, et dénoue le nœud de ma langue, afin qu’ils comprennent mes paroles.',
    source: 'Coran 20:25-28',
    note: "L'invocation de Mûsâ avant d'aller affronter Pharaon.",
  },
  {
    id: 'rabbana-la-tuzigh',
    categorie: 'coranique',
    quand: 'Pour la fermeté du cœur',
    ar: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ',
    translit:
      'Rabbanâ lâ tuzigh qulûbanâ ba‘da idh hadaytanâ wa hab lanâ min ladunka rahma, innaka anta-l-Wahhâb',
    fr: 'Notre Seigneur, ne fais pas dévier nos cœurs après que Tu nous as guidés, et accorde-nous une miséricorde venant de Toi. Tu es certes le Grand Donateur.',
    source: 'Coran 3:8',
    note: "Doua particulièrement précieuse pour qui a embrassé l'islam : demander que la guidance reçue ne se perde pas.",
  },
  {
    id: 'rabbana-zalamna',
    categorie: 'coranique',
    quand: 'Pour demander pardon',
    ar: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
    translit:
      'Rabbanâ zalamnâ anfusanâ wa in lam taghfir lanâ wa tarhamnâ la-nakûnanna mina-l-khâsirîn',
    fr: 'Notre Seigneur, nous nous sommes fait du tort à nous-mêmes. Si Tu ne nous pardonnes pas et ne nous fais pas miséricorde, nous serons certainement du nombre des perdants.',
    source: 'Coran 7:23',
    note: "Les mots d'Adam et Hawwâ après la faute — le modèle du repentir.",
  },
  {
    id: 'rabbi-ij-alni',
    categorie: 'coranique',
    quand: 'Pour l’assiduité à la prière, pour soi et sa famille',
    ar: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي، رَبَّنَا وَتَقَبَّلْ دُعَاءِ',
    translit: 'Rabbi-j‘alnî muqîma-s-salâti wa min dhurriyyatî, rabbanâ wa taqabbal du‘â’',
    fr: 'Seigneur, fais de moi et de ma descendance des gens qui accomplissent la prière. Notre Seigneur, accepte mon invocation.',
    source: 'Coran 14:40',
  },
  {
    id: 'rabbana-hab-lana',
    categorie: 'coranique',
    quand: 'Pour son conjoint et ses enfants',
    ar: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
    translit:
      'Rabbanâ hab lanâ min azwâjinâ wa dhurriyyâtinâ qurrata a‘yun, wa-j‘alnâ li-l-muttaqîna imâmâ',
    fr: 'Notre Seigneur, fais de nos épouses et de nos descendants la joie de nos yeux, et fais de nous un modèle pour les pieux.',
    source: 'Coran 25:74',
  },
  {
    id: 'rabbi-awzini',
    categorie: 'coranique',
    quand: 'Pour la gratitude',
    ar: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ',
    translit:
      'Rabbi awzi‘nî an ashkura ni‘mataka-llatî an‘amta ‘alayya wa ‘alâ wâlidayya wa an a‘mala sâlihan tardâh',
    fr: 'Seigneur, inspire-moi de rendre grâce pour le bienfait dont Tu m’as comblé ainsi que mes parents, et d’accomplir une bonne œuvre que Tu agrées.',
    source: 'Coran 46:15',
  },
  {
    id: 'rabbi-irhamhuma',
    categorie: 'coranique',
    quand: 'Pour ses parents',
    ar: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    translit: 'Rabbi-rhamhumâ kamâ rabbayânî saghîrâ',
    fr: 'Seigneur, fais-leur miséricorde comme ils m’ont élevé tout petit.',
    source: 'Coran 17:24',
  },
  {
    id: 'rabbana-la-tuakhidhna',
    categorie: 'coranique',
    quand: 'Fin de la sourate Al-Baqara',
    ar: 'رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا',
    translit: 'Rabbanâ lâ tu’âkhidhnâ in nasînâ aw akhta’nâ',
    fr: 'Notre Seigneur, ne nous tiens pas rigueur si nous oublions ou commettons une erreur.',
    source: 'Coran 2:286',
    note: "Après chacune des demandes de ce verset, Allah répond : « C'est fait. »",
  },

  // ------------------------------------------------------ protection de l'au-delà
  {
    id: 'quatre-refuges',
    categorie: 'priere',
    quand: 'Dans le tashahhud, avant le salut final',
    ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ',
    translit:
      'Allâhumma innî a‘ûdhu bika min ‘adhâbi jahannam, wa min ‘adhâbi-l-qabr, wa min fitnati-l-mahyâ wa-l-mamât, wa min sharri fitnati-l-masîhi-d-dajjâl',
    fr: 'Ô Allah, je cherche refuge auprès de Toi contre le châtiment de l’Enfer, contre le châtiment de la tombe, contre l’épreuve de la vie et de la mort, et contre le mal de l’épreuve de l’Antéchrist.',
    source: 'Sahih Muslim',
    note: "Le Prophète ﷺ ordonnait de la dire dans chaque prière, juste avant le salut. C'est la demande de protection contre le châtiment de la tombe la plus explicite et la mieux établie.",
  },
  {
    id: 'husn-khatima',
    categorie: 'epreuve',
    quand: 'Pour demander une bonne fin',
    ar: 'اللَّهُمَّ أَحْسِنْ عَاقِبَتَنَا فِي الْأُمُورِ كُلِّهَا، وَأَجِرْنَا مِنْ خِزْيِ الدُّنْيَا وَعَذَابِ الْآخِرَةِ',
    translit:
      'Allâhumma ahsin ‘âqibatanâ fi-l-umûri kullihâ, wa ajirnâ min khizyi-d-dunyâ wa ‘adhâbi-l-âkhira',
    fr: 'Ô Allah, rends bonne notre issue en toute chose, et préserve-nous de l’humiliation ici-bas et du châtiment de l’au-delà.',
    source: 'Musnad Ahmad, Ibn Hibban',
  },
  {
    id: 'jannah-nar',
    categorie: 'quotidien',
    quand: 'À dire souvent, surtout après le tashahhud',
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ',
    translit: 'Allâhumma innî as’aluka-l-jannata wa a‘ûdhu bika mina-n-nâr',
    fr: 'Ô Allah, je Te demande le Paradis et je cherche refuge auprès de Toi contre le Feu.',
    source: 'Sunan Abi Dawud',
    note: "Interrogé sur ce qu'il fallait dire après le tashahhud, le Prophète ﷺ répondit : « C'est autour de cela que nous tournons. »",
  },

  // -------------------------------------------------------------------- décision
  {
    id: 'istikhara',
    categorie: 'priere',
    quand: 'Après deux unités de prière, face à un choix',
    ar: 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ',
    translit:
      'Allâhumma innî astakhîruka bi-‘ilmik, wa astaqdiruka bi-qudratik, wa as’aluka min fadlika-l-‘azîm. Fa-innaka taqdiru wa lâ aqdir, wa ta‘lamu wa lâ a‘lam, wa anta ‘allâmu-l-ghuyûb.',
    fr: 'Ô Allah, je Te demande de choisir pour moi par Ta science, je Te demande la force par Ta puissance, et je Te demande de Ta grâce immense. Car Tu peux et je ne peux pas, Tu sais et je ne sais pas, et Tu es le Grand Connaisseur de l’invisible.',
    source: 'Sahih al-Bukhari',
    note: "L'istikhâra n'est pas un rêve à attendre : c'est s'en remettre à Allah, puis avancer avec le cœur apaisé.",
  },

  // --------------------------------------------------------- subsistance et dette
  {
    id: 'dette-ali',
    categorie: 'epreuve',
    quand: 'Quand on est endetté ou dans la gêne',
    ar: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
    translit: 'Allâhumma-kfinî bi-halâlika ‘an harâmik, wa aghninî bi-fadlika ‘amman siwâk',
    fr: 'Ô Allah, que Ton licite me suffise face à Ton illicite, et enrichis-moi par Ta grâce au point de n’avoir besoin de nul autre que Toi.',
    source: 'Sunan at-Tirmidhi',
    note: "Le Prophète ﷺ l'enseigna à un homme accablé de dettes : « même si tu devais une montagne, Allah t'en acquitterait ».",
  },
  {
    id: 'ilm-rizq-amal',
    categorie: 'matin-soir',
    quand: 'Le matin, après la prière du fajr',
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا',
    translit: 'Allâhumma innî as’aluka ‘ilman nâfi‘an, wa rizqan tayyiban, wa ‘amalan mutaqabbalan',
    fr: 'Ô Allah, je Te demande une science utile, une subsistance pure et une œuvre agréée.',
    source: 'Sunan Ibn Majah',
    note: 'Trois demandes en une phrase : le savoir, le pain et l’acte. À dire chaque matin.',
  },

  // ------------------------------------------------------------------- guérison
  {
    id: 'shifa-malade',
    categorie: 'epreuve',
    quand: 'Pour un malade, soi-même ou un proche',
    ar: 'اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا',
    translit:
      'Allâhumma rabba-n-nâs, adhhibi-l-bâs, ishfi anta-sh-Shâfî, lâ shifâ’a illâ shifâ’uk, shifâ’an lâ yughâdiru saqamâ',
    fr: 'Ô Allah, Seigneur des hommes, fais partir le mal. Guéris, car c’est Toi le Guérisseur. Il n’est de guérison que la Tienne — une guérison qui ne laisse aucune trace de maladie.',
    source: 'Sahih al-Bukhari, Sahih Muslim',
  },

  // --------------------------------------------------------------- cœur et foi
  {
    id: 'thabbit-qalbi',
    categorie: 'quotidien',
    quand: 'Quand la foi vacille, ou simplement souvent',
    ar: 'يَا مُقَلِّبَ الْقُلُوبِ، ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
    translit: 'Yâ muqalliba-l-qulûb, thabbit qalbî ‘alâ dînik',
    fr: 'Ô Toi qui retournes les cœurs, affermis mon cœur sur Ta religion.',
    source: 'Sunan at-Tirmidhi',
    note: "C'était l'invocation la plus fréquente du Prophète ﷺ. Interrogé, il répondit : « Le cœur de l'homme est entre deux doigts du Miséricordieux ; Il le retourne comme Il veut. » Doua précieuse pour qui a embrassé l'islam.",
  },
  {
    id: 'protection-shirk',
    categorie: 'matin-soir',
    quand: 'Matin et soir',
    ar: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أُشْرِكَ بِكَ وَأَنَا أَعْلَمُ، وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ',
    translit:
      'Allâhumma innî a‘ûdhu bika an ushrika bika wa anâ a‘lam, wa astaghfiruka li-mâ lâ a‘lam',
    fr: 'Ô Allah, je cherche refuge auprès de Toi contre le fait de T’associer quoi que ce soit sciemment, et je Te demande pardon pour ce que j’ignore.',
    source: 'Musnad Ahmad',
  },
  {
    id: 'husn-khuluq',
    categorie: 'quotidien',
    quand: 'Pour améliorer son caractère',
    ar: 'اللَّهُمَّ اهْدِنِي لِأَحْسَنِ الْأَخْلَاقِ، لَا يَهْدِي لِأَحْسَنِهَا إِلَّا أَنْتَ، وَاصْرِفْ عَنِّي سَيِّئَهَا، لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ',
    translit:
      'Allâhumma-hdinî li-ahsani-l-akhlâq, lâ yahdî li-ahsanihâ illâ ant, wa-srif ‘annî sayyi’ahâ, lâ yasrifu ‘annî sayyi’ahâ illâ ant',
    fr: 'Ô Allah, guide-moi vers le meilleur caractère, nul autre que Toi n’y guide. Et détourne de moi le mauvais caractère, nul autre que Toi ne l’en détourne.',
    source: 'Sahih Muslim',
  },

  // ------------------------------------------------------------------- facilité
  {
    id: 'facilite',
    categorie: 'epreuve',
    quand: 'Devant une tâche qui paraît impossible',
    ar: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    translit:
      'Allâhumma lâ sahla illâ mâ ja‘altahu sahlan, wa anta taj‘alu-l-hazna idhâ shi’ta sahlâ',
    fr: 'Ô Allah, rien n’est facile hormis ce que Tu rends facile, et Tu rends le difficile facile quand Tu le veux.',
    source: 'Ibn Hibban',
  },

  // ------------------------------------------------------------ lieux et moments
  {
    id: 'entree-mosquee',
    categorie: 'maison-voyage',
    quand: 'En entrant à la mosquée, du pied droit',
    ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    translit: 'Allâhumma-ftah lî abwâba rahmatik',
    fr: 'Ô Allah, ouvre-moi les portes de Ta miséricorde.',
    source: 'Sahih Muslim',
  },
  {
    id: 'sortie-mosquee',
    categorie: 'maison-voyage',
    quand: 'En sortant de la mosquée, du pied gauche',
    ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    translit: 'Allâhumma innî as’aluka min fadlik',
    fr: 'Ô Allah, je Te demande de Ta grâce.',
    source: 'Sahih Muslim',
  },
  {
    id: 'pluie',
    categorie: 'quotidien',
    quand: 'Quand il pleut',
    ar: 'اللَّهُمَّ صَيِّبًا نَافِعًا',
    translit: 'Allâhumma sayyiban nâfi‘an',
    fr: 'Ô Allah, fais-en une pluie bienfaisante.',
    source: 'Sahih al-Bukhari',
    note: "La pluie est l'un des moments où l'invocation est exaucée.",
  },
  {
    id: 'kaffarat-majlis',
    categorie: 'quotidien',
    quand: 'En quittant une assemblée',
    ar: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ',
    translit:
      'Subhânaka-Llâhumma wa bi-hamdik, ash-hadu an lâ ilâha illâ ant, astaghfiruka wa atûbu ilayk',
    fr: 'Gloire à Toi, ô Allah, et par Ta louange. J’atteste qu’il n’est de divinité que Toi. Je Te demande pardon et je reviens à Toi.',
    source: 'Sunan at-Tirmidhi',
    note: "Appelée « l'expiation de l'assemblée » : elle efface ce qui a pu s'y dire de vain.",
  },
  {
    id: 'defunt',
    categorie: 'epreuve',
    quand: 'Pour un défunt',
    ar: 'اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ',
    translit:
      'Allâhumma-ghfir lahu wa-rhamhu, wa ‘âfihi wa-‘fu ‘anhu, wa akrim nuzulah, wa wassi‘ mudkhalah',
    fr: 'Ô Allah, pardonne-lui, fais-lui miséricorde, préserve-le et efface ses fautes. Fais-lui bon accueil et élargis son entrée.',
    source: 'Sahih Muslim',
    note: 'Pour une femme : « Allâhumma-ghfir lahâ wa-rhamhâ… »',
  },
  {
    id: 'mauvais-oeil',
    categorie: 'epreuve',
    quand: 'Pour protéger ses enfants, ou soi-même',
    ar: 'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
    translit:
      'U‘îdhukumâ bi-kalimâti-Llâhi-t-tâmma, min kulli shaytânin wa hâmma, wa min kulli ‘aynin lâmma',
    fr: 'Je vous place sous la protection des paroles parfaites d’Allah, contre tout démon et toute bête nuisible, et contre tout mauvais œil.',
    source: 'Sahih al-Bukhari',
    note: "Le Prophète ﷺ la disait pour Al-Hasan et Al-Husayn. Pour une seule personne : « u‘îdhuka » (masculin) ou « u‘îdhuki » (féminin).",
  },
];

export const DOUAS_PAR_CATEGORIE: ReadonlyMap<CategorieDoua, Doua[]> = new Map(
  CATEGORIES.map((c) => [c.cle, DOUAS.filter((d) => d.categorie === c.cle)])
);

export function getDoua(id: string): Doua | undefined {
  return DOUAS.find((d) => d.id === id);
}

// ---------------------------------------------------------------------------
// Second axe : l'intention
// ---------------------------------------------------------------------------

/**
 * Les catégories ci-dessus répondent à « quand ? ». Celles-ci répondent à
 * « pourquoi ? » — ce que l'on cherche en invoquant.
 *
 * C'est un index croisé, volontairement séparé des douas elles-mêmes : une même
 * invocation sert plusieurs intentions (les quatre refuges protègent à la fois
 * de la tombe et du Dajjal), et l'on veut pouvoir enrichir ce classement sans
 * toucher au texte des douas, qui, lui, ne doit plus bouger.
 */
export type IntentionCle =
  | 'protection-tombe'
  | 'paradis'
  | 'pardon'
  | 'guidance'
  | 'protection-mal'
  | 'subsistance'
  | 'guerison'
  | 'angoisse'
  | 'science'
  | 'famille'
  | 'caractere'
  | 'decision'
  | 'gratitude'
  | 'facilite';

export interface Intention {
  cle: IntentionCle;
  nom: string;
  icone: string;
  description: string;
}

export const INTENTIONS: Intention[] = [
  {
    cle: 'protection-tombe',
    nom: 'Se préserver du châtiment de la tombe',
    icone: '⌾',
    description:
      'Le Prophète ﷺ cherchait refuge contre le châtiment de la tombe dans chaque prière.',
  },
  {
    cle: 'paradis',
    nom: 'Demander le Paradis',
    icone: '❁',
    description: 'Demander la meilleure des fins, et être préservé du Feu.',
  },
  {
    cle: 'pardon',
    nom: 'Obtenir le pardon',
    icone: '◇',
    description: 'Revenir vers Allah et faire effacer ses fautes.',
  },
  {
    cle: 'guidance',
    nom: 'Rester ferme sur la voie',
    icone: '⌖',
    description:
      'Demander la guidance et l’affermissement du cœur — ce qui compte le plus quand on a embrassé l’islam.',
  },
  {
    cle: 'protection-mal',
    nom: 'Se protéger du mal',
    icone: '⛨',
    description: 'Contre le shaytân, le mauvais œil et tout ce qui nuit.',
  },
  {
    cle: 'subsistance',
    nom: 'Demander la subsistance',
    icone: '◈',
    description: 'Le pain, le travail, et sortir de la dette.',
  },
  {
    cle: 'guerison',
    nom: 'Demander la guérison',
    icone: '✚',
    description: 'Pour soi ou pour un proche malade.',
  },
  {
    cle: 'angoisse',
    nom: 'Sortir de l’angoisse',
    icone: '☁',
    description: 'Quand le souci, la tristesse ou la peur serrent la poitrine.',
  },
  {
    cle: 'science',
    nom: 'Demander la science',
    icone: '✦',
    description: 'Apprendre, comprendre, retenir.',
  },
  {
    cle: 'famille',
    nom: 'Pour ses proches',
    icone: '⌂',
    description: 'Ses parents, son conjoint, ses enfants, les défunts.',
  },
  {
    cle: 'caractere',
    nom: 'Améliorer son caractère',
    icone: '◍',
    description: 'Le Prophète ﷺ fut envoyé pour parfaire les nobles caractères.',
  },
  {
    cle: 'decision',
    nom: 'Prendre une décision',
    icone: '⟡',
    description: 'S’en remettre à Allah devant un choix.',
  },
  {
    cle: 'gratitude',
    nom: 'Remercier et louer',
    icone: '☀',
    description: 'Reconnaître le bienfait avant de demander autre chose.',
  },
  {
    cle: 'facilite',
    nom: 'Demander la facilité',
    icone: '↝',
    description: 'Devant une tâche lourde ou une épreuve qui dure.',
  },
];

/** Quelles intentions chaque doua sert. Une doua peut en servir plusieurs. */
const INTENTIONS_PAR_DOUA: Record<string, IntentionCle[]> = {
  // Formules du quotidien
  basmala: ['gratitude'],
  hamdala: ['gratitude'],
  'in-sha-allah': ['decision'],
  'ma-sha-allah': ['protection-mal', 'gratitude'],
  istighfar: ['pardon'],
  'salat-nabi': ['gratitude'],
  istirja: ['angoisse', 'facilite'],
  'jazak-allah': ['gratitude'],
  tahlil: ['protection-mal', 'paradis'],
  'jannah-nar': ['paradis', 'protection-tombe'],
  'thabbit-qalbi': ['guidance'],
  'husn-khuluq': ['caractere'],
  pluie: ['subsistance', 'gratitude'],
  'kaffarat-majlis': ['pardon'],

  // Prière
  'douaa-istiftah': ['gratitude'],
  ruku: ['gratitude'],
  sujud: ['gratitude'],
  'entre-sujud': ['pardon'],
  tashahhud: ['gratitude'],
  'salat-ibrahimiyya': ['gratitude'],
  'apres-priere': ['pardon'],
  'tasbih-apres-priere': ['gratitude'],
  'ayat-kursi-priere': ['protection-mal', 'paradis'],
  'quatre-refuges': ['protection-tombe', 'protection-mal', 'paradis'],
  istikhara: ['decision', 'guidance'],

  // Matin et soir
  reveil: ['gratitude'],
  coucher: ['protection-mal'],
  'sayyid-istighfar': ['pardon', 'paradis'],
  'matin-asbahna': ['gratitude'],
  'protection-mots': ['protection-mal'],
  'bismillah-protection': ['protection-mal'],
  'trois-quls': ['protection-mal'],
  'ilm-rizq-amal': ['science', 'subsistance'],
  'protection-shirk': ['guidance', 'pardon'],

  // Repas
  'avant-repas': ['gratitude'],
  'oubli-repas': ['gratitude'],
  'apres-repas': ['gratitude', 'subsistance'],
  invite: ['famille', 'gratitude'],

  // Maison, sortie, voyage
  'sortie-maison': ['protection-mal'],
  'entree-maison': ['protection-mal'],
  'entree-toilettes': ['protection-mal'],
  'sortie-toilettes': ['pardon'],
  voyage: ['protection-mal', 'gratitude'],
  'nouveau-lieu': ['protection-mal'],
  'entree-mosquee': ['guidance'],
  'sortie-mosquee': ['subsistance'],

  // Épreuve
  hasbunallah: ['angoisse', 'protection-mal'],
  'douaa-yunus': ['angoisse', 'pardon', 'facilite'],
  anxiete: ['angoisse', 'subsistance'],
  malade: ['guerison'],
  douleur: ['guerison'],
  colere: ['protection-mal', 'caractere'],
  'husn-khatima': ['paradis', 'protection-tombe'],
  'dette-ali': ['subsistance'],
  'shifa-malade': ['guerison', 'famille'],
  facilite: ['facilite'],
  defunt: ['famille', 'protection-tombe'],
  'mauvais-oeil': ['protection-mal', 'famille'],

  // Invocations du Coran
  'rabbana-hasana': ['paradis', 'subsistance'],
  'rabbi-zidni-ilma': ['science'],
  'rabbi-shrah': ['facilite', 'science'],
  'rabbana-la-tuzigh': ['guidance'],
  'rabbana-zalamna': ['pardon'],
  'rabbi-ij-alni': ['famille', 'guidance'],
  'rabbana-hab-lana': ['famille'],
  'rabbi-awzini': ['gratitude', 'famille'],
  'rabbi-irhamhuma': ['famille'],
  'rabbana-la-tuakhidhna': ['pardon'],
};

export function intentionsDe(id: string): IntentionCle[] {
  return INTENTIONS_PAR_DOUA[id] ?? [];
}

export function douasParIntention(cle: IntentionCle): Doua[] {
  return DOUAS.filter((d) => intentionsDe(d.id).includes(cle));
}

/** Nombre de douas rattachées à chaque intention — pour l'affichage. */
export const COMPTE_PAR_INTENTION: ReadonlyMap<IntentionCle, number> = new Map(
  INTENTIONS.map((i) => [i.cle, douasParIntention(i.cle).length])
);

/**
 * Douas qu'aucune intention ne couvre encore.
 * Sert au contrôle de cohérence : voir `npm run verifier`.
 */
export function douasSansIntention(): string[] {
  return DOUAS.filter((d) => intentionsDe(d.id).length === 0).map((d) => d.id);
}
