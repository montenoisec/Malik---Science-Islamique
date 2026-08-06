/**
 * Dictionnaire français des racines coraniques.
 *
 * L'arabe s'organise autour de racines de trois lettres. Une racine porte une
 * idée ; tous les mots qui en dérivent en sont des déclinaisons. Apprendre
 * 1 651 racines, c'est comprendre 100 % des mots de sens du Coran — là où
 * apprendre mot à mot en demanderait 77 429.
 *
 * Couverture (part des mots de sens du Coran) :
 *     50 racines →  46 %      300 racines → 84 %
 *    100 racines →  61 %      500 racines → 92 %
 *    200 racines →  76 %    1 651 racines → 100 %
 *
 * Pour enrichir : ajouter une entrée dans RACINES ci-dessous. L'ordre n'a pas
 * d'importance, le classement par fréquence vient de `data/roots.json`.
 */

import { indexArabe } from '@/lib/arabe';

export interface Derive {
  ar: string;
  translit: string;
  fr: string;
}

export interface RacineFr {
  /** La racine, en arabe sans voyelles. */
  root: string;
  /** Translittération de la racine. */
  translit: string;
  /** Sens du mot le plus courant — c'est ce qui s'affiche sous le mot arabe. */
  sens: string;
  /** L'idée que porte la racine, au-delà de la traduction. */
  champ: string;
  /** Mots dérivés utiles, du plus fréquent au moins fréquent. */
  derives: Derive[];
  /** Moyen mnémotechnique : accroche à ce que l'on connaît déjà. */
  memo?: string;
}

export const RACINES: RacineFr[] = [
  {
    root: 'أله',
    translit: "'-l-h",
    sens: 'divinité',
    champ: "Ce que l'on adore. Allāh = al-ilāh, « LA divinité », avec l'article de l'unicité.",
    derives: [
      { ar: 'ٱللَّه', translit: 'Allāh', fr: 'Allah' },
      { ar: 'إِلٰه', translit: 'ilāh', fr: 'une divinité' },
      { ar: 'آلِهَة', translit: 'āliha', fr: 'des divinités' },
    ],
    memo: "La shahāda joue sur cette racine : « lā ilāha illā-Llāh » — aucune ilāh sinon al-ilāh. C'est la racine la plus fréquente du Coran (2 851 fois).",
  },
  {
    root: 'قول',
    translit: 'q-w-l',
    sens: 'dire',
    champ: 'La parole prononcée, par opposition à la pensée.',
    derives: [
      { ar: 'قَالَ', translit: 'qāla', fr: 'il a dit' },
      { ar: 'قُلْ', translit: 'qul', fr: 'dis !' },
      { ar: 'قَوْل', translit: 'qawl', fr: 'une parole' },
    ],
    memo: "« Qul » ouvre quatre sourates que tu connais par cœur : Al-Ikhlās, Al-Falaq, An-Nās, Al-Kāfirūn. À chaque fois : « Dis ! »",
  },
  {
    root: 'كون',
    translit: 'k-w-n',
    sens: 'être, exister',
    champ: "L'existence même. C'est le verbe « être » de l'arabe.",
    derives: [
      { ar: 'كَانَ', translit: 'kāna', fr: 'il était' },
      { ar: 'يَكُون', translit: 'yakūn', fr: 'il est / il sera' },
      { ar: 'كُن', translit: 'kun', fr: 'sois !' },
      { ar: 'مَكَان', translit: 'makān', fr: 'un lieu' },
    ],
    memo: "« Kun fa-yakūn » — « Sois, et cela est. » Deux mots, une racine : toute la création tient là-dedans.",
  },
  {
    root: 'ربب',
    translit: 'r-b-b',
    sens: 'Seigneur',
    champ:
      "Bien plus que « maître » : celui qui possède, nourrit, élève et mène à maturité. Le rabb fait grandir.",
    derives: [
      { ar: 'رَبّ', translit: 'rabb', fr: 'Seigneur' },
      { ar: 'رَبَّنَا', translit: 'rabbanā', fr: 'notre Seigneur' },
      { ar: 'تَرْبِيَة', translit: 'tarbiya', fr: "l'éducation" },
    ],
    memo: "« Tarbiya » (l'éducation) vient de là : éduquer, c'est faire grandir. Quand tu dis « rabbi », tu dis « celui qui me fait grandir ».",
  },
  {
    root: 'أمن',
    translit: "'-m-n",
    sens: 'être en sécurité, croire',
    champ:
      "Sécurité et confiance. Croire (īmān), c'est mettre son cœur en sécurité auprès de quelqu'un.",
    derives: [
      { ar: 'إِيمَان', translit: 'īmān', fr: 'la foi' },
      { ar: 'مُؤْمِن', translit: "mu'min", fr: 'un croyant' },
      { ar: 'أَمَانَة', translit: 'amāna', fr: 'un dépôt de confiance' },
      { ar: 'أَمِين', translit: 'amīn', fr: 'digne de confiance' },
    ],
    memo: "Le Prophète ﷺ était surnommé Al-Amīn avant la révélation. Et le « āmīn » que tu dis après la Fātiha vient de la même idée : « qu'il en soit ainsi, en confiance ».",
  },
  {
    root: 'علم',
    translit: "'-l-m",
    sens: 'savoir',
    champ: "La connaissance, et le signe qui permet de connaître ('alāma = la marque).",
    derives: [
      { ar: 'عِلْم', translit: "'ilm", fr: 'la science' },
      { ar: 'عَالِم', translit: "'ālim", fr: 'un savant' },
      { ar: 'عَالَم', translit: "'ālam", fr: 'un monde' },
      { ar: 'يَعْلَم', translit: "ya'lam", fr: 'il sait' },
    ],
    memo: "« 'Ālamīn » (les mondes, dans la Fātiha) vient de « savoir » : le monde est ce par quoi on connaît son Créateur — un signe.",
  },
  {
    root: 'قوم',
    translit: 'q-w-m',
    sens: 'se lever, se tenir droit',
    champ: 'Se dresser, tenir debout — physiquement, mais aussi tenir ferme sur une voie.',
    derives: [
      { ar: 'قَوْم', translit: 'qawm', fr: 'un peuple' },
      { ar: 'قِيَامَة', translit: 'qiyāma', fr: 'la Résurrection' },
      { ar: 'مُسْتَقِيم', translit: 'mustaqīm', fr: 'droit' },
      { ar: 'أَقَامَ', translit: 'aqāma', fr: 'accomplir (la prière)' },
    ],
    memo: "« Sirāt al-mustaqīm » (Fātiha) : le chemin qui se tient droit. Et « qiyāma » : le jour où l'on se relève.",
  },
  {
    root: 'أيي',
    translit: "'-y-y",
    sens: 'signe, verset',
    champ:
      "Un signe qui indique autre chose que lui-même. Les versets du Coran et les phénomènes de la nature portent le même nom.",
    derives: [
      { ar: 'آيَة', translit: 'āya', fr: 'un signe / un verset' },
      { ar: 'آيَات', translit: 'āyāt', fr: 'des signes / des versets' },
    ],
    memo: "Le Coran ne dit jamais « phrase » ou « ligne » : il dit « signe ». Chaque verset pointe au-delà de lui-même.",
  },
  {
    root: 'أتي',
    translit: "'-t-y",
    sens: 'venir, apporter',
    champ: "Venir — et par extension donner, faire venir quelque chose à quelqu'un.",
    derives: [
      { ar: 'أَتَى', translit: 'atā', fr: 'il est venu' },
      { ar: 'آتَى', translit: 'ātā', fr: 'il a donné' },
      { ar: 'إِيتَاء', translit: "ītā'", fr: "le fait de donner" },
    ],
    memo: "« Wa ātū-z-zakāt » — « et donnez la zakāt » : littéralement « faites-la venir » à celui qui la reçoit.",
  },
  {
    root: 'كفر',
    translit: 'k-f-r',
    sens: 'couvrir, nier',
    champ:
      "À l'origine : recouvrir. Le kāfir recouvre la vérité qu'il a vue. Ce n'est pas l'ignorance, c'est le refus.",
    derives: [
      { ar: 'كَافِر', translit: 'kāfir', fr: 'un négateur' },
      { ar: 'كُفْر', translit: 'kufr', fr: 'la négation' },
      { ar: 'كَفَّارَة', translit: 'kaffāra', fr: 'une expiation' },
    ],
    memo: "En arabe, le paysan qui enfouit la graine sous la terre est un « kāfir » : il la recouvre. La kaffāra, elle, recouvre le péché — même geste, sens inverse.",
  },
  {
    root: 'بين',
    translit: 'b-y-n',
    sens: 'entre, rendre clair',
    champ:
      "Ce qui sépare deux choses — et donc ce qui les distingue, ce qui rend clair. Séparer, c'est clarifier.",
    derives: [
      { ar: 'بَيْن', translit: 'bayn', fr: 'entre' },
      { ar: 'مُبِين', translit: 'mubīn', fr: 'évident, clair' },
      { ar: 'بَيَان', translit: 'bayān', fr: 'un exposé clair' },
      { ar: 'بَيِّنَة', translit: 'bayyina', fr: 'une preuve claire' },
    ],
    memo: "Sourate Al-Bayyina, « la preuve évidente ». Distinguer et comprendre, c'est le même mouvement.",
  },
  {
    root: 'شيأ',
    translit: "sh-y-'",
    sens: 'chose, vouloir',
    champ: "La chose — et la volonté qui la fait exister. Vouloir, c'est faire être une chose.",
    derives: [
      { ar: 'شَيْء', translit: "shay'", fr: 'une chose' },
      { ar: 'شَاءَ', translit: "shā'a", fr: 'il a voulu' },
      { ar: 'مَشِيئَة', translit: "mashī'a", fr: 'la volonté' },
    ],
    memo: "« In shā'a Llāh » — « si Allah veut ». Tu le dis tous les jours : c'est cette racine.",
  },
  {
    root: 'رسل',
    translit: 'r-s-l',
    sens: 'envoyer',
    champ: "Envoyer avec un message. Le rasūl n'est pas un simple messager : il est chargé d'une mission.",
    derives: [
      { ar: 'رَسُول', translit: 'rasūl', fr: 'un messager' },
      { ar: 'رِسَالَة', translit: 'risāla', fr: 'un message' },
      { ar: 'أَرْسَلَ', translit: 'arsala', fr: 'il a envoyé' },
      { ar: 'مُرْسَلِين', translit: 'mursalīn', fr: 'les envoyés' },
    ],
  },
  {
    root: 'يوم',
    translit: 'y-w-m',
    sens: 'jour',
    champ: "Le jour comme unité de temps, et « le Jour » par excellence : celui du Jugement.",
    derives: [
      { ar: 'يَوْم', translit: 'yawm', fr: 'un jour' },
      { ar: 'الْيَوْم', translit: 'al-yawm', fr: "aujourd'hui" },
      { ar: 'أَيَّام', translit: 'ayyām', fr: 'des jours' },
    ],
    memo: "« Māliki yawmi-d-dīn » (Fātiha) : Maître du Jour de la rétribution.",
  },
  {
    root: 'أرض',
    translit: "'-r-ḍ",
    sens: 'terre',
    champ: "La terre, le sol — presque toujours en couple avec les cieux (samāwāt).",
    derives: [
      { ar: 'أَرْض', translit: 'arḍ', fr: 'la terre' },
      { ar: 'أَرَاضِي', translit: 'arāḍī', fr: 'des terres' },
    ],
    memo: "Repère de lecture : dès que tu vois « as-samāwāti wa-l-arḍ », il est question de la totalité du créé.",
  },
  {
    root: 'سمو',
    translit: 's-m-w',
    sens: 'élévation, nom',
    champ:
      "Ce qui est haut. Le ciel (samā') est ce qui s'élève ; le nom (ism) est ce qui élève une chose au-dessus des autres en la désignant.",
    derives: [
      { ar: 'ٱسْم', translit: 'ism', fr: 'un nom' },
      { ar: 'سَمَاء', translit: "samā'", fr: 'le ciel' },
      { ar: 'أَسْمَاء', translit: "asmā'", fr: 'des noms' },
    ],
    memo: "« Bismillāh » commence par cette racine. Et « al-asmā' al-husnā », les plus beaux noms d'Allah.",
  },
  {
    root: 'كلل',
    translit: 'k-l-l',
    sens: 'tout, chaque',
    champ: "La totalité. Suivi d'un nom indéfini, kull veut dire « chaque » ; défini, « tout ».",
    derives: [
      { ar: 'كُلّ', translit: 'kull', fr: 'tout / chaque' },
      { ar: 'كُلَّمَا', translit: 'kullamā', fr: 'chaque fois que' },
    ],
  },
  {
    root: 'عذب',
    translit: "'-dh-b",
    sens: 'châtiment',
    champ:
      "Curiosité de l'arabe : la même racine donne « eau douce » ('adhb) et « supplice » ('adhāb) — ce qui traverse, en bien comme en mal.",
    derives: [
      { ar: 'عَذَاب', translit: "'adhāb", fr: 'un châtiment' },
      { ar: 'عَذَّبَ', translit: "'adhdhaba", fr: 'il a châtié' },
    ],
  },
  {
    root: 'عمل',
    translit: "'-m-l",
    sens: 'œuvrer, agir',
    champ: "L'action concrète, l'acte accompli — ce que l'on fait, pas ce que l'on croit.",
    derives: [
      { ar: 'عَمَل', translit: "'amal", fr: 'une œuvre, un acte' },
      { ar: 'أَعْمَال', translit: "a'māl", fr: 'des œuvres' },
      { ar: 'عَامِل', translit: "'āmil", fr: 'un travailleur' },
    ],
    memo: "Le couplet le plus répété du Coran : « āmanū wa 'amilū-ṣ-ṣāliḥāt » — ils ont cru ET ils ont fait le bien. Foi et acte, jamais l'un sans l'autre.",
  },
  {
    root: 'جعل',
    translit: "j-'-l",
    sens: 'faire, rendre, placer',
    champ:
      "Transformer, attribuer un état. Différent de khalaqa (créer du néant) : ja'ala, c'est faire devenir.",
    derives: [
      { ar: 'جَعَلَ', translit: "ja'ala", fr: 'il a fait / rendu' },
      { ar: 'نَجْعَل', translit: "naj'al", fr: 'nous faisons' },
    ],
  },
  {
    root: 'رحم',
    translit: 'r-ḥ-m',
    sens: 'miséricorde',
    champ:
      "Une tendresse qui protège. La même racine donne « matrice » (raḥim) : la miséricorde divine enveloppe comme un ventre maternel.",
    derives: [
      { ar: 'رَحْمَة', translit: 'raḥma', fr: 'la miséricorde' },
      { ar: 'رَحْمٰن', translit: 'Raḥmān', fr: 'le Tout-Miséricordieux' },
      { ar: 'رَحِيم', translit: 'Raḥīm', fr: 'le Très-Miséricordieux' },
      { ar: 'رَحِم', translit: 'raḥim', fr: 'la matrice, le lien de parenté' },
    ],
    memo:
      "Raḥmān = miséricorde immense mais passagère, pour tous. Raḥīm = miséricorde continue, réservée aux croyants. Tu les prononces des dizaines de fois par jour dans la basmala.",
  },
  {
    root: 'أنس',
    translit: "'-n-s",
    sens: 'être humain',
    champ:
      "L'humain en tant qu'être sociable, qui s'attache. L'insān est celui qui a besoin de compagnie — et qui oublie.",
    derives: [
      { ar: 'إِنْسَان', translit: 'insān', fr: "un être humain" },
      { ar: 'نَاس', translit: 'nās', fr: 'les gens' },
      { ar: 'إِنْس', translit: 'ins', fr: 'le genre humain' },
    ],
    memo: "Sourate An-Nās, la dernière du Coran. Et « ins wa jinn » : les humains et les djinns, les deux espèces responsables.",
  },
  {
    root: 'رأي',
    translit: "r-'-y",
    sens: 'voir',
    champ: "Voir de ses yeux, mais aussi voir en songe et se faire une opinion.",
    derives: [
      { ar: 'رَأَى', translit: "ra'ā", fr: 'il a vu' },
      { ar: 'رُؤْيَا', translit: "ru'yā", fr: 'une vision, un songe' },
      { ar: 'رِيَاء', translit: "riyā'", fr: "l'ostentation" },
    ],
    memo:
      "Le « riyā' » (faire ses actes pour être vu) vient de « voir » : c'est agir pour le regard des autres. Un rappel utile.",
  },
  {
    root: 'كتب',
    translit: 'k-t-b',
    sens: 'écrire',
    champ: "Écrire, et par là : prescrire, décréter. Ce qui est écrit est fixé.",
    derives: [
      { ar: 'كِتَاب', translit: 'kitāb', fr: 'un livre' },
      { ar: 'كُتِبَ', translit: 'kutiba', fr: 'il a été prescrit' },
      { ar: 'مَكْتُوب', translit: 'maktūb', fr: 'écrit, destiné' },
      { ar: 'مَكْتَبَة', translit: 'maktaba', fr: 'une bibliothèque' },
    ],
    memo: "Le mot « maktoub » est passé en français. Tu connais déjà cette racine sans le savoir.",
  },
  {
    root: 'هدي',
    translit: 'h-d-y',
    sens: 'guider',
    champ:
      "Guider en montrant le chemin — et offrir (hadiyya, un cadeau). Guider quelqu'un, c'est lui faire un présent.",
    derives: [
      { ar: 'هُدًى', translit: 'hudā', fr: 'la guidance' },
      { ar: 'ٱهْدِنَا', translit: 'ihdinā', fr: 'guide-nous' },
      { ar: 'هِدَايَة', translit: 'hidāya', fr: 'la bonne direction' },
      { ar: 'هَدِيَّة', translit: 'hadiyya', fr: 'un cadeau' },
    ],
    memo: "« Ihdinā-ṣ-ṣirāṭa-l-mustaqīm » — la demande centrale de la Fātiha, répétée dans chaque unité de prière.",
  },
  {
    root: 'ظلم',
    translit: 'ẓ-l-m',
    sens: 'injustice',
    champ:
      "Mettre une chose hors de sa place. La même racine donne « ténèbres » (ẓulumāt) : l'injustice obscurcit.",
    derives: [
      { ar: 'ظُلْم', translit: 'ẓulm', fr: "l'injustice" },
      { ar: 'ظَالِم', translit: 'ẓālim', fr: 'un injuste' },
      { ar: 'ظُلُمَات', translit: 'ẓulumāt', fr: 'les ténèbres' },
    ],
    memo:
      "Le shirk est appelé « ẓulmun 'aẓīm » (Luqmān 13) : une immense injustice — parce qu'il met la créature à la place du Créateur.",
  },
  {
    root: 'نفس',
    translit: 'n-f-s',
    sens: 'âme, soi-même',
    champ: "L'âme, la personne — et le souffle (nafas). L'âme est ce qui respire.",
    derives: [
      { ar: 'نَفْس', translit: 'nafs', fr: "une âme, soi-même" },
      { ar: 'أَنْفُس', translit: 'anfus', fr: 'des âmes' },
      { ar: 'نَفَس', translit: 'nafas', fr: 'un souffle' },
    ],
  },
  {
    root: 'قبل',
    translit: 'q-b-l',
    sens: 'avant, accepter',
    champ:
      "Ce qui est devant, en face. D'où : accepter (recevoir en face) et qibla (la direction que l'on affronte).",
    derives: [
      { ar: 'قَبْل', translit: 'qabl', fr: 'avant' },
      { ar: 'قِبْلَة', translit: 'qibla', fr: 'la direction de prière' },
      { ar: 'تَقَبَّلَ', translit: 'taqabbala', fr: 'il a accepté' },
      { ar: 'ٱسْتِقْبَال', translit: 'istiqbāl', fr: "l'accueil" },
    ],
    memo: "« Taqabbal minnā » — « accepte de nous ». Même racine que qibla : accepter, c'est se tourner vers.",
  },
  {
    root: 'نزل',
    translit: 'n-z-l',
    sens: 'descendre',
    champ: "La descente — et notamment la descente de la révélation du ciel vers la terre.",
    derives: [
      { ar: 'أَنْزَلَ', translit: 'anzala', fr: 'il a fait descendre' },
      { ar: 'تَنْزِيل', translit: 'tanzīl', fr: 'la révélation' },
      { ar: 'نُزُول', translit: 'nuzūl', fr: 'la descente' },
      { ar: 'مَنْزِل', translit: 'manzil', fr: 'une demeure, une étape' },
    ],
    memo: "« Asbāb an-nuzūl » — les causes de la descente : le contexte dans lequel un verset a été révélé.",
  },
  {
    root: 'ذكر',
    translit: 'dh-k-r',
    sens: 'rappeler, mentionner',
    champ: "Se souvenir et évoquer à voix haute. Le dhikr est les deux à la fois.",
    derives: [
      { ar: 'ذِكْر', translit: 'dhikr', fr: 'le rappel, l’évocation' },
      { ar: 'ذَكَرَ', translit: 'dhakara', fr: 'il a mentionné' },
      { ar: 'تَذْكِرَة', translit: 'tadhkira', fr: 'un rappel' },
      { ar: 'ذَاكِر', translit: 'dhākir', fr: 'celui qui évoque' },
    ],
  },
  {
    root: 'حقق',
    translit: 'ḥ-q-q',
    sens: 'vérité, droit',
    champ:
      "Ce qui est réel et solide — d'où « vérité » et « droit » (ce qui est dû). Al-Ḥaqq est un nom d'Allah.",
    derives: [
      { ar: 'حَقّ', translit: 'ḥaqq', fr: 'la vérité, un droit' },
      { ar: 'حَقِيقَة', translit: 'ḥaqīqa', fr: 'la réalité' },
      { ar: 'أَحَقّ', translit: 'aḥaqq', fr: 'le plus en droit' },
    ],
    memo: "En français on dit « avoir le droit » ; en arabe c'est le même mot que « vérité ». Un droit, c'est une vérité qui t'est due.",
  },
  {
    root: 'كذب',
    translit: 'k-dh-b',
    sens: 'mentir, démentir',
    champ: "Mentir — et traiter de menteur, démentir un message.",
    derives: [
      { ar: 'كَذَّبَ', translit: 'kadhdhaba', fr: 'il a démenti' },
      { ar: 'كَاذِب', translit: 'kādhib', fr: 'un menteur' },
      { ar: 'تَكْذِيب', translit: 'takdhīb', fr: 'le démenti' },
    ],
    memo: "Ne pas confondre avec كتب (kataba, écrire) : كذب s'écrit avec un dhāl (ذ) pointé. Une lettre sépare « écrire » de « mentir ».",
  },
  {
    root: 'جيأ',
    translit: "j-y-'",
    sens: 'venir',
    champ: "Venir, arriver. Plus concret et plus soudain que أتي.",
    derives: [
      { ar: 'جَاءَ', translit: "jā'a", fr: 'il est venu' },
      { ar: 'جِيءَ', translit: "jī'a", fr: 'on a amené' },
    ],
  },
  {
    root: 'عبد',
    translit: "'-b-d",
    sens: 'adorer, servir',
    champ:
      "Se faire serviteur. L'idée première est l'humilité totale devant celui que l'on sert.",
    derives: [
      { ar: 'عِبَادَة', translit: "'ibāda", fr: "l'adoration" },
      { ar: 'عَبْد', translit: "'abd", fr: 'un serviteur' },
      { ar: 'عِبَاد', translit: "'ibād", fr: 'des serviteurs' },
      { ar: 'نَعْبُد', translit: "na'bud", fr: 'nous adorons' },
    ],
    memo:
      "« Iyyāka na'budu » (Fātiha) : « C'est Toi seul que nous adorons. » Et tous les prénoms en « Abd- » : Abdullah, Abdurrahman — « serviteur de… ».",
  },
  {
    root: 'أخذ',
    translit: "'-kh-dh",
    sens: 'prendre, saisir',
    champ: "Prendre, saisir — souvent avec force, y compris au sens de « châtier ».",
    derives: [
      { ar: 'أَخَذَ', translit: 'akhadha', fr: 'il a pris' },
      { ar: 'اتَّخَذَ', translit: 'ittakhadha', fr: 'il a adopté, il s’est donné' },
    ],
  },
  {
    root: 'خلق',
    translit: 'kh-l-q',
    sens: 'créer',
    champ:
      "Créer selon une mesure, façonner. La même racine donne « caractère » (akhlāq) : ton caractère est ta forme intérieure.",
    derives: [
      { ar: 'خَلَقَ', translit: 'khalaqa', fr: 'il a créé' },
      { ar: 'خَالِق', translit: 'khāliq', fr: 'le Créateur' },
      { ar: 'خَلْق', translit: 'khalq', fr: 'la création' },
      { ar: 'أَخْلَاق', translit: 'akhlāq', fr: 'le caractère, la morale' },
    ],
    memo:
      "« Créer » et « morale » partagent la même racine. Le hadith « je n'ai été envoyé que pour parfaire les nobles akhlāq » prend un autre relief : parfaire la création intérieure.",
  },
  {
    root: 'وقي',
    translit: 'w-q-y',
    sens: 'préserver, se prémunir',
    champ:
      "Se mettre un bouclier. La taqwā n'est pas « la peur de Dieu » : c'est se protéger de ce qui nuit en plaçant Sa loi entre soi et le mal.",
    derives: [
      { ar: 'تَقْوَىٰ', translit: 'taqwā', fr: 'la piété, la prémunition' },
      { ar: 'مُتَّقِين', translit: 'muttaqīn', fr: 'ceux qui se prémunissent' },
      { ar: 'وِقَايَة', translit: 'wiqāya', fr: 'une protection' },
    ],
    memo:
      "Image classique : marcher dans un champ d'épines en relevant son vêtement. La taqwā, c'est cette attention-là.",
  },
  {
    root: 'أخر',
    translit: "'-kh-r",
    sens: 'dernier, autre',
    champ: "Ce qui vient après. D'où « l'au-delà » (al-ākhira) : la vie qui vient après celle-ci.",
    derives: [
      { ar: 'آخِرَة', translit: 'ākhira', fr: "l'au-delà" },
      { ar: 'آخِر', translit: 'ākhir', fr: 'le dernier' },
      { ar: 'أُخْرَىٰ', translit: 'ukhrā', fr: 'une autre' },
      { ar: 'تَأْخِير', translit: "ta'khīr", fr: 'le report' },
    ],
  },
  {
    root: 'أمر',
    translit: "'-m-r",
    sens: 'ordonner, affaire',
    champ: "Commander — et « l'affaire », la chose dont il s'agit. Le contexte tranche.",
    derives: [
      { ar: 'أَمْر', translit: 'amr', fr: 'un ordre, une affaire' },
      { ar: 'أَمَرَ', translit: 'amara', fr: 'il a ordonné' },
      { ar: 'أَمِير', translit: 'amīr', fr: 'un commandeur' },
    ],
    memo: "« Al-amr bi-l-ma'rūf » : ordonner le convenable. Et « émir » en français vient de amīr.",
  },
  {
    root: 'بعد',
    translit: "b-'-d",
    sens: 'après, éloignement',
    champ: "La distance, dans le temps (après) comme dans l'espace (loin).",
    derives: [
      { ar: 'بَعْد', translit: "ba'd", fr: 'après' },
      { ar: 'بَعِيد', translit: "ba'īd", fr: 'lointain' },
      { ar: 'بُعْد', translit: "bu'd", fr: 'la distance' },
    ],
  },
  {
    root: 'غفر',
    translit: 'gh-f-r',
    sens: 'pardonner',
    champ:
      "Couvrir pour protéger. Le mighfar est le casque du guerrier : le pardon divin recouvre la faute comme un casque couvre la tête.",
    derives: [
      { ar: 'غَفُور', translit: 'Ghafūr', fr: 'le Très-Pardonnant' },
      { ar: 'مَغْفِرَة', translit: 'maghfira', fr: 'le pardon' },
      { ar: 'ٱسْتِغْفَار', translit: 'istighfār', fr: 'la demande de pardon' },
      { ar: 'أَسْتَغْفِرُ', translit: 'astaghfiru', fr: 'je demande pardon' },
    ],
    memo:
      "Le pardon d'Allah ne supprime pas la faute : il la recouvre, comme un casque. C'est plus fort — Il choisit de ne plus la découvrir.",
  },
  {
    root: 'ولي',
    translit: 'w-l-y',
    sens: 'être proche, allié',
    champ:
      "Être tout contre, sans rien entre les deux. D'où : allié, protecteur, ami intime — et « se détourner » (tourner le dos, walla).",
    derives: [
      { ar: 'وَلِيّ', translit: 'walī', fr: 'un allié, un protecteur' },
      { ar: 'مَوْلَىٰ', translit: 'mawlā', fr: 'le Maître, le protecteur' },
      { ar: 'أَوْلِيَاء', translit: "awliyā'", fr: 'des alliés' },
      { ar: 'تَوَلَّىٰ', translit: 'tawallā', fr: 'il s’est détourné' },
    ],
  },
  {
    root: 'دعو',
    translit: "d-'-w",
    sens: 'appeler, invoquer',
    champ: "Appeler quelqu'un. Invoquer Allah, c'est L'appeler — et appeler les gens à Lui, c'est la da'wa.",
    derives: [
      { ar: 'دُعَاء', translit: "du'ā'", fr: 'une invocation' },
      { ar: 'دَعْوَة', translit: "da'wa", fr: 'un appel' },
      { ar: 'دَعَا', translit: "da'ā", fr: 'il a invoqué' },
      { ar: 'ٱدْعُ', translit: "ud'u", fr: 'invoque !' },
    ],
    memo: "C'est la racine du module « Douas » de cette application.",
  },
  {
    root: 'حكم',
    translit: 'ḥ-k-m',
    sens: 'juger, sagesse',
    champ:
      "À l'origine : empêcher, retenir (comme le mors du cheval). Le juge retient l'injustice ; le sage retient sa parole.",
    derives: [
      { ar: 'حُكْم', translit: 'ḥukm', fr: 'un jugement, une règle' },
      { ar: 'حَكِيم', translit: 'Ḥakīm', fr: 'le Sage' },
      { ar: 'حِكْمَة', translit: 'ḥikma', fr: 'la sagesse' },
      { ar: 'مَحْكَمَة', translit: 'maḥkama', fr: 'un tribunal' },
    ],
    memo: "La sagesse et le jugement viennent du même geste : retenir. Le sage est celui qui sait s'arrêter.",
  },
  {
    root: 'ملك',
    translit: 'm-l-k',
    sens: 'posséder, régner',
    champ:
      "Détenir pleinement, avoir autorité. Malik = le roi (l'autorité) ; Mālik = le propriétaire (la possession).",
    derives: [
      { ar: 'مَلِك', translit: 'Malik', fr: 'le Roi' },
      { ar: 'مَالِك', translit: 'Mālik', fr: 'le Maître, le Possesseur' },
      { ar: 'مُلْك', translit: 'mulk', fr: 'la royauté' },
      { ar: 'مَمْلَكَة', translit: 'mamlaka', fr: 'un royaume' },
    ],
    memo:
      "C'est la racine qui donne son nom à cette application. « Māliki yawmi-d-dīn » : Maître du Jour du Jugement.",
  },
  {
    root: 'جنن',
    translit: 'j-n-n',
    sens: 'couvrir, cacher',
    champ:
      "Tout ce qui est dérobé au regard. Une seule idée, quatre mots que tout semble opposer.",
    derives: [
      { ar: 'جَنَّة', translit: 'janna', fr: 'un jardin, le Paradis' },
      { ar: 'جِنّ', translit: 'jinn', fr: 'les djinns' },
      { ar: 'جَنِين', translit: 'janīn', fr: 'un fœtus' },
      { ar: 'مَجْنُون', translit: 'majnūn', fr: 'un fou' },
    ],
    memo:
      "Le jardin est caché par son feuillage, le djinn est invisible, le fœtus est caché dans le ventre, le fou a l'esprit voilé. Quatre mots, une seule idée : ce qui est couvert.",
  },
  {
    root: 'عند',
    translit: "'-n-d",
    sens: 'auprès de, chez',
    champ: "La proximité, la possession — « chez », « auprès de ».",
    derives: [
      { ar: 'عِنْد', translit: "'ind", fr: 'auprès de' },
      { ar: 'عِنْدَهُ', translit: "'indahu", fr: 'auprès de lui' },
    ],
  },
  {
    root: 'خير',
    translit: 'kh-y-r',
    sens: 'bien, meilleur',
    champ: "Le bien — et le choix (ikhtiyār) : choisir, c'est prendre le meilleur.",
    derives: [
      { ar: 'خَيْر', translit: 'khayr', fr: 'le bien, meilleur' },
      { ar: 'ٱخْتِيَار', translit: 'ikhtiyār', fr: 'le choix' },
      { ar: 'خِيَار', translit: 'khiyār', fr: 'une option' },
    ],
    memo: "La prière de consultation s'appelle « istikhāra » : demander à Allah ce qui est le meilleur (khayr).",
  },
  {
    root: 'حسن',
    translit: 'ḥ-s-n',
    sens: 'beau, bon',
    champ:
      "Ce qui est beau et bon à la fois — l'arabe ne sépare pas les deux. L'iḥsān, c'est faire les choses avec excellence.",
    derives: [
      { ar: 'حَسَن', translit: 'ḥasan', fr: 'beau, bon' },
      { ar: 'إِحْسَان', translit: 'iḥsān', fr: "l'excellence" },
      { ar: 'أَحْسَن', translit: 'aḥsan', fr: 'le meilleur' },
      { ar: 'حَسَنَة', translit: 'ḥasana', fr: 'une bonne action' },
    ],
    memo:
      "Hadith de Jibrīl : « L'iḥsān, c'est d'adorer Allah comme si tu Le voyais. » Et les prénoms Hassan, Hussein viennent de là.",
  },
  {
    root: 'نور',
    translit: 'n-w-r',
    sens: 'lumière',
    champ: "La lumière qui éclaire — au sens physique comme au sens de la guidance.",
    derives: [
      { ar: 'نُور', translit: 'nūr', fr: 'la lumière' },
      { ar: 'مُنِير', translit: 'munīr', fr: 'lumineux' },
      { ar: 'أَنْوَار', translit: 'anwār', fr: 'des lumières' },
    ],
    memo: "Sourate An-Nūr, et le fameux « verset de la Lumière » (24:35). Prénoms : Nour, Anwar, Mounir.",
  },
  {
    root: 'ضلل',
    translit: 'ḍ-l-l',
    sens: "s'égarer",
    champ: "Perdre son chemin. L'égarement n'est pas le refus (kufr) : c'est se tromper de route.",
    derives: [
      { ar: 'ضَلَال', translit: 'ḍalāl', fr: "l'égarement" },
      { ar: 'ضَالِّين', translit: 'ḍāllīn', fr: 'les égarés' },
      { ar: 'أَضَلَّ', translit: 'aḍalla', fr: 'il a égaré' },
    ],
    memo: "Dernier mot de la Fātiha : « wa lā-ḍ-ḍāllīn ». Tu le prononces à chaque unité de prière.",
  },
  {
    root: 'حيي',
    translit: 'ḥ-y-y',
    sens: 'vivre',
    champ:
      "La vie — et la pudeur (ḥayā'), car celui qui a de la pudeur a un cœur vivant. Al-Ḥayy, le Vivant.",
    derives: [
      { ar: 'حَيَاة', translit: 'ḥayāt', fr: 'la vie' },
      { ar: 'حَيّ', translit: 'ḥayy', fr: 'vivant' },
      { ar: 'أَحْيَا', translit: 'aḥyā', fr: 'il a fait vivre' },
      { ar: 'تَحِيَّة', translit: 'taḥiyya', fr: 'une salutation' },
    ],
    memo:
      "Saluer (taḥiyya) vient de « vie » : dire salām, c'est souhaiter la vie. Et le hadith : « la pudeur fait partie de la foi ».",
  },
  {
    root: 'سمع',
    translit: "s-m-'",
    sens: 'entendre',
    champ: "Entendre, et écouter avec attention — d'où « obéir » dans certains contextes.",
    derives: [
      { ar: 'سَمِيع', translit: 'Samī‘', fr: "l'Audient" },
      { ar: 'سَمِعَ', translit: "sami'a", fr: 'il a entendu' },
      { ar: 'ٱسْتِمَاع', translit: "istimā'", fr: "l'écoute" },
    ],
    memo: "« Sami'a-Llāhu li-man ḥamidah » — tu le dis en te relevant de l'inclinaison, à chaque prière.",
  },
  {
    root: 'بني',
    translit: 'b-n-y',
    sens: 'construire, fils',
    champ:
      "Bâtir — et le fils (ibn), celui par qui la lignée se construit. Les « banū » sont les descendants d'un ancêtre.",
    derives: [
      { ar: 'ٱبْن', translit: 'ibn', fr: 'un fils' },
      { ar: 'بَنِي', translit: 'banī', fr: 'les fils de' },
      { ar: 'بِنَاء', translit: "binā'", fr: 'une construction' },
      { ar: 'بِنْت', translit: 'bint', fr: 'une fille' },
    ],
    memo: "« Banū Isrā'īl » : les fils d'Israël. Et dans les noms arabes, « ibn » ou « bin » signifie « fils de ».",
  },
  {
    root: 'خرج',
    translit: 'kh-r-j',
    sens: 'sortir',
    champ: "Sortir, et faire sortir (akhraja) — souvent employé pour l'expulsion ou l'extraction.",
    derives: [
      { ar: 'خَرَجَ', translit: 'kharaja', fr: 'il est sorti' },
      { ar: 'أَخْرَجَ', translit: 'akhraja', fr: 'il a fait sortir' },
      { ar: 'خَارِج', translit: 'khārij', fr: "l'extérieur" },
      { ar: 'مَخْرَج', translit: 'makhraj', fr: 'une issue' },
    ],
    memo:
      "« Makhraj » désigne aussi le point de sortie d'une lettre dans la bouche — le vocabulaire du tajwīd.",
  },
  {
    root: 'صلح',
    translit: 'ṣ-l-ḥ',
    sens: 'être bon, réparer',
    champ:
      "Être en bon état, fonctionner comme il faut. Réparer une chose, c'est la remettre dans son bon état.",
    derives: [
      { ar: 'صَالِح', translit: 'ṣāliḥ', fr: 'bon, vertueux' },
      { ar: 'صَالِحَات', translit: 'ṣāliḥāt', fr: 'les bonnes œuvres' },
      { ar: 'إِصْلَاح', translit: 'iṣlāḥ', fr: 'la réforme, la réparation' },
      { ar: 'صُلْح', translit: 'ṣulḥ', fr: 'la réconciliation' },
    ],
    memo: "« 'Amilū-ṣ-ṣāliḥāt » : ils ont fait les œuvres qui « fonctionnent », celles qui réparent au lieu d'abîmer.",
  },
  {
    root: 'سبل',
    translit: 's-b-l',
    sens: 'chemin, voie',
    champ: "Le sentier praticable, la voie que l'on emprunte concrètement.",
    derives: [
      { ar: 'سَبِيل', translit: 'sabīl', fr: 'un chemin' },
      { ar: 'سُبُل', translit: 'subul', fr: 'des chemins' },
    ],
    memo: "« Fī sabīli-Llāh » — « dans le chemin d'Allah » : l'expression revient sans cesse.",
  },
  {
    root: 'تبع',
    translit: "t-b-'",
    sens: 'suivre',
    champ: "Marcher derrière, se conformer. La suite logique autant que la suite physique.",
    derives: [
      { ar: 'ٱتَّبَعَ', translit: "ittaba'a", fr: 'il a suivi' },
      { ar: 'ٱتِّبَاع', translit: "ittibā'", fr: 'le fait de suivre' },
      { ar: 'تَابِعِين', translit: "tābi'īn", fr: 'les Successeurs' },
    ],
    memo: "Les Tābi'ūn sont la génération qui a « suivi » les Compagnons.",
  },
  {
    root: 'قتل',
    translit: 'q-t-l',
    sens: 'tuer',
    champ: "Tuer — et à la forme III (qātala), combattre, s'entretuer.",
    derives: [
      { ar: 'قَتَلَ', translit: 'qatala', fr: 'il a tué' },
      { ar: 'قِتَال', translit: 'qitāl', fr: 'le combat' },
      { ar: 'مَقْتُول', translit: 'maqtūl', fr: 'tué' },
    ],
    memo:
      "Distinction importante : qatala (tuer) et qātala (combattre un adversaire armé) ne sont pas le même mot. La forme change le sens.",
  },
  {
    root: 'مثل',
    translit: 'm-th-l',
    sens: 'exemple, semblable',
    champ: "La ressemblance — d'où l'exemple, la parabole, la comparaison.",
    derives: [
      { ar: 'مَثَل', translit: 'mathal', fr: 'un exemple, une parabole' },
      { ar: 'مِثْل', translit: 'mithl', fr: 'semblable à' },
      { ar: 'أَمْثَال', translit: 'amthāl', fr: 'des paraboles' },
    ],
    memo: "« Laysa ka-mithlihi shay' » (42:11) : « rien ne Lui ressemble » — le verset clé sur les attributs divins.",
  },
  {
    root: 'شرك',
    translit: 'sh-r-k',
    sens: 'associer',
    champ:
      "Mettre en association, prendre un partenaire. Le shirk, c'est donner à autre qu'Allah ce qui n'est dû qu'à Lui.",
    derives: [
      { ar: 'شِرْك', translit: 'shirk', fr: "l'association" },
      { ar: 'مُشْرِك', translit: 'mushrik', fr: 'un associateur' },
      { ar: 'شَرِيك', translit: 'sharīk', fr: 'un associé' },
      { ar: 'شَرِكَة', translit: 'sharika', fr: 'une société' },
    ],
    memo:
      "En arabe moderne, « sharika » veut dire « entreprise » — une société d'associés. Exactement l'image du shirk : faire entrer un partenaire.",
  },
  {
    root: 'قلب',
    translit: 'q-l-b',
    sens: 'cœur, retourner',
    champ:
      "Le verbe veut dire « retourner, renverser ». Le cœur porte ce nom parce qu'il change sans cesse d'état.",
    derives: [
      { ar: 'قَلْب', translit: 'qalb', fr: 'le cœur' },
      { ar: 'قُلُوب', translit: 'qulūb', fr: 'les cœurs' },
      { ar: 'تَقَلَّبَ', translit: 'taqallaba', fr: 'il s’est retourné' },
      { ar: 'مُنْقَلَب', translit: 'munqalab', fr: 'le lieu du retour' },
    ],
    memo:
      "L'invocation « yā muqalliba-l-qulūb, thabbit qalbī 'alā dīnik » — « Ô Toi qui retournes les cœurs, affermis le mien » — joue sur cette racine.",
  },
  {
    root: 'سوأ',
    translit: "s-w-'",
    sens: 'mal, mauvais',
    champ: "Ce qui est mauvais, ce qui nuit — et ce qui déplaît à voir.",
    derives: [
      { ar: 'سُوء', translit: "sū'", fr: 'le mal' },
      { ar: 'سَيِّئَة', translit: "sayyi'a", fr: 'une mauvaise action' },
      { ar: 'أَسَاءَ', translit: "asā'a", fr: 'il a mal agi' },
    ],
    memo: "Opposé exact de ḥasana (bonne action). Les deux reviennent en couple : ḥasanāt / sayyi'āt.",
  },
  {
    root: 'كثر',
    translit: 'k-th-r',
    sens: 'nombreux',
    champ: "L'abondance, le grand nombre — parfois en bien (al-Kawthar), parfois en mal (at-takāthur).",
    derives: [
      { ar: 'كَثِير', translit: 'kathīr', fr: 'nombreux' },
      { ar: 'أَكْثَر', translit: 'akthar', fr: 'la plupart' },
      { ar: 'كَوْثَر', translit: 'Kawthar', fr: "l'abondance" },
    ],
    memo:
      "Deux sourates, deux visages de l'abondance : Al-Kawthar (le don immense d'Allah) et At-Takāthur (la course aux biens qui détourne).",
  },
  {
    root: 'موت',
    translit: 'm-w-t',
    sens: 'mourir',
    champ: "La mort — et faire mourir (amāta), toujours attribué à Allah.",
    derives: [
      { ar: 'مَوْت', translit: 'mawt', fr: 'la mort' },
      { ar: 'مَيِّت', translit: 'mayyit', fr: 'un mort' },
      { ar: 'أَمَاتَ', translit: 'amāta', fr: 'il a fait mourir' },
    ],
    memo: "Le couple « yuḥyī wa yumīt » (Il fait vivre et fait mourir) associe cette racine à حيي.",
  },
  {
    root: 'كبر',
    translit: 'k-b-r',
    sens: 'grand',
    champ:
      "La grandeur. Chez Allah : la majesté. Chez l'homme : l'orgueil (kibr) — se croire grand est le premier péché d'Iblīs.",
    derives: [
      { ar: 'أَكْبَر', translit: 'Akbar', fr: 'le plus grand' },
      { ar: 'كَبِير', translit: 'kabīr', fr: 'grand' },
      { ar: 'تَكْبِير', translit: 'takbīr', fr: 'la proclamation de grandeur' },
      { ar: 'كِبْر', translit: 'kibr', fr: "l'orgueil" },
    ],
    memo:
      "« Allāhu Akbar » : la première chose que tu prononces en entrant en prière. Et la même racine nomme l'orgueil — la grandeur revendiquée par qui n'y a pas droit.",
  },
  {
    root: 'شهد',
    translit: 'sh-h-d',
    sens: 'témoigner',
    champ: "Être présent et attester de ce qu'on a vu. On ne témoigne que de ce dont on a été témoin.",
    derives: [
      { ar: 'شَهَادَة', translit: 'shahāda', fr: 'le témoignage' },
      { ar: 'شَهِيد', translit: 'shahīd', fr: 'un témoin, un martyr' },
      { ar: 'شَاهِد', translit: 'shāhid', fr: 'un témoin' },
      { ar: 'مَشْهَد', translit: 'mashhad', fr: 'une scène' },
    ],
    memo:
      "Le shahīd (martyr) porte ce nom parce qu'il témoigne de sa foi par sa vie. Et « ashhadu an lā ilāha illā-Llāh » : j'atteste.",
  },
  {
    root: 'نبأ',
    translit: "n-b-'",
    sens: 'nouvelle, annonce',
    champ:
      "Une nouvelle d'importance. Le nabī (prophète) est celui qui apporte la nouvelle — ou celui qui en est informé.",
    derives: [
      { ar: 'نَبَأ', translit: "naba'", fr: 'une nouvelle' },
      { ar: 'نَبِيّ', translit: 'nabī', fr: 'un prophète' },
      { ar: 'أَنْبِيَاء', translit: "anbiyā'", fr: 'des prophètes' },
    ],
    memo: "Sourate An-Naba' : « De quoi s'interrogent-ils ? De la grande nouvelle. »",
  },
  {
    root: 'بعض',
    translit: "b-'-ḍ",
    sens: 'une partie, certains',
    champ: "Une part d'un ensemble. « Ba'ḍukum ba'ḍan » = les uns les autres.",
    derives: [
      { ar: 'بَعْض', translit: "ba'ḍ", fr: 'une partie de' },
      { ar: 'بَعْضُهُمْ', translit: "ba'ḍuhum", fr: "certains d'entre eux" },
    ],
  },
  {
    root: 'نصر',
    translit: 'n-ṣ-r',
    sens: 'secourir, victoire',
    champ: "Porter secours à quelqu'un en difficulté — d'où la victoire qui en résulte.",
    derives: [
      { ar: 'نَصْر', translit: 'naṣr', fr: 'le secours, la victoire' },
      { ar: 'نَصَرَ', translit: 'naṣara', fr: 'il a secouru' },
      { ar: 'أَنْصَار', translit: 'anṣār', fr: 'les auxiliaires' },
      { ar: 'نَاصِر', translit: 'nāṣir', fr: 'un secoureur' },
    ],
    memo:
      "Les Anṣār de Médine portent ce nom : ceux qui ont secouru les Muhājirūn. Et sourate An-Naṣr, l'une des dernières révélées.",
  },
  {
    root: 'صدق',
    translit: 'ṣ-d-q',
    sens: 'être véridique',
    champ:
      "La vérité dans la parole et la conformité entre ce qu'on dit et ce qu'on fait. Ṣidq = sincérité.",
    derives: [
      { ar: 'صِدْق', translit: 'ṣidq', fr: 'la véracité' },
      { ar: 'صَادِق', translit: 'ṣādiq', fr: 'véridique' },
      { ar: 'صَدَقَة', translit: 'ṣadaqa', fr: 'une aumône' },
      { ar: 'صِدِّيق', translit: 'ṣiddīq', fr: 'le véridique' },
    ],
    memo:
      "La ṣadaqa (aumône) vient de « vérité » : donner de son bien prouve la sincérité de ta foi. Abū Bakr fut surnommé Aṣ-Ṣiddīq.",
  },
  {
    root: 'غير',
    translit: 'gh-y-r',
    sens: 'autre que, changer',
    champ: "L'altérité — et donc le changement (devenir autre).",
    derives: [
      { ar: 'غَيْر', translit: 'ghayr', fr: 'autre que' },
      { ar: 'تَغْيِير', translit: 'taghyīr', fr: 'le changement' },
    ],
    memo: "« Ghayri-l-maghḍūbi 'alayhim » (Fātiha) : « non pas celui de ceux qui ont encouru la colère ».",
  },
  {
    root: 'وعد',
    translit: "w-'-d",
    sens: 'promettre',
    champ: "La promesse. Un wa'd est une promesse de bien, un wa'īd une menace.",
    derives: [
      { ar: 'وَعْد', translit: "wa'd", fr: 'une promesse' },
      { ar: 'وَعَدَ', translit: "wa'ada", fr: 'il a promis' },
      { ar: 'مِيعَاد', translit: "mī'ād", fr: 'un rendez-vous' },
    ],
  },
  {
    root: 'بصر',
    translit: 'b-ṣ-r',
    sens: 'voir, vue',
    champ:
      "La vue — et la perspicacité (baṣīra), la vue du cœur. Al-Baṣīr est un nom d'Allah.",
    derives: [
      { ar: 'بَصِير', translit: 'Baṣīr', fr: 'le Clairvoyant' },
      { ar: 'بَصَر', translit: 'baṣar', fr: 'la vue' },
      { ar: 'أَبْصَار', translit: 'abṣār', fr: 'les regards' },
      { ar: 'بَصِيرَة', translit: 'baṣīra', fr: 'la clairvoyance' },
    ],
    memo: "Le couple « as-Samī' al-Baṣīr » (l'Audient, le Clairvoyant) revient très souvent.",
  },
  {
    root: 'رود',
    translit: 'r-w-d',
    sens: 'vouloir',
    champ: "Chercher, désirer. À la forme IV (arāda), c'est la volonté déterminée.",
    derives: [
      { ar: 'أَرَادَ', translit: 'arāda', fr: 'il a voulu' },
      { ar: 'إِرَادَة', translit: 'irāda', fr: 'la volonté' },
      { ar: 'يُرِيد', translit: 'yurīd', fr: 'il veut' },
    ],
  },
  {
    root: 'لقي',
    translit: 'l-q-y',
    sens: 'rencontrer',
    champ: "La rencontre — et notamment la rencontre d'Allah au Jour dernier (liqā' Allāh).",
    derives: [
      { ar: 'لَقِيَ', translit: 'laqiya', fr: 'il a rencontré' },
      { ar: 'لِقَاء', translit: "liqā'", fr: 'une rencontre' },
      { ar: 'أَلْقَىٰ', translit: 'alqā', fr: 'il a jeté, lancé' },
      { ar: 'تَلَقَّىٰ', translit: 'talaqqā', fr: 'il a reçu' },
    ],
  },
  {
    root: 'دون',
    translit: 'd-w-n',
    sens: 'en dessous de, hormis',
    champ: "Ce qui est inférieur ou en deçà. « Min dūni-Llāh » = à la place d'Allah.",
    derives: [
      { ar: 'دُون', translit: 'dūn', fr: 'en dessous de, hormis' },
      { ar: 'مِن دُونِ', translit: 'min dūni', fr: 'en dehors de' },
    ],
    memo: "« Min dūni-Llāh » revient sans cesse dans les versets sur le shirk : adorer « en dehors d'Allah ».",
  },
  {
    root: 'سلم',
    translit: 's-l-m',
    sens: 'paix, se soumettre',
    champ:
      "Être sain, intact, à l'abri. Se soumettre (islām), c'est se remettre entier entre les mains d'Allah et y trouver la sécurité.",
    derives: [
      { ar: 'سَلَام', translit: 'salām', fr: 'la paix' },
      { ar: 'إِسْلَام', translit: 'islām', fr: 'la soumission' },
      { ar: 'مُسْلِم', translit: 'muslim', fr: 'un soumis' },
      { ar: 'سَلِيم', translit: 'salīm', fr: 'sain, intact' },
    ],
    memo:
      "« Qalbin salīm » (26:89) : un cœur sain — le seul bien qui servira au Jour dernier. Et le salām que tu donnes en sortant de prière.",
  },
  {
    root: 'نعم',
    translit: "n-'-m",
    sens: 'bienfait, grâce',
    champ: "Le bienfait accordé, la douceur d'une vie facile. Na'īm = les délices du Paradis.",
    derives: [
      { ar: 'نِعْمَة', translit: "ni'ma", fr: 'un bienfait' },
      { ar: 'أَنْعَمَ', translit: "an'ama", fr: 'il a comblé' },
      { ar: 'نَعِيم', translit: "na'īm", fr: 'les délices' },
    ],
    memo: "« An'amta 'alayhim » (Fātiha) : « ceux que Tu as comblés de bienfaits ».",
  },
  {
    root: 'دنو',
    translit: 'd-n-w',
    sens: 'être proche',
    champ:
      "La proximité. Ad-dunyā signifie littéralement « la plus proche » — sous-entendu : la vie la plus proche, par opposition à l'au-delà.",
    derives: [
      { ar: 'دُنْيَا', translit: 'dunyā', fr: 'ce bas monde' },
      { ar: 'أَدْنَىٰ', translit: 'adnā', fr: 'le plus proche, le moindre' },
      { ar: 'دَنَا', translit: 'danā', fr: 'il s’est approché' },
    ],
    memo:
      "« Dunyā » ne veut pas dire « monde » : ça veut dire « la plus proche ». Le mot lui-même te rappelle qu'il y en a une autre, plus loin.",
  },
  {
    root: 'قدر',
    translit: 'q-d-r',
    sens: 'mesurer, décréter, pouvoir',
    champ:
      "Fixer une mesure exacte. D'où le décret divin (qadar) et la puissance (qudra) : celui qui mesure toute chose la maîtrise.",
    derives: [
      { ar: 'قَدَر', translit: 'qadar', fr: 'le décret' },
      { ar: 'قَدِير', translit: 'Qadīr', fr: 'le Tout-Puissant' },
      { ar: 'قَدْر', translit: 'qadr', fr: 'la valeur, la mesure' },
      { ar: 'مِقْدَار', translit: 'miqdār', fr: 'une quantité' },
    ],
    memo:
      "« Laylat al-Qadr » : la nuit du Décret — celle où les mesures de l'année sont fixées. Et « qadar », le sixième pilier de la foi.",
  },
  {
    root: 'نذر',
    translit: 'n-dh-r',
    sens: 'avertir',
    champ: "Prévenir d'un danger — et le vœu que l'on s'impose (nadhr).",
    derives: [
      { ar: 'نَذِير', translit: 'nadhīr', fr: 'un avertisseur' },
      { ar: 'أَنْذَرَ', translit: 'andhara', fr: 'il a averti' },
      { ar: 'نُذُر', translit: 'nudhur', fr: 'des avertissements' },
    ],
    memo: "Les prophètes sont « bashīran wa nadhīran » : annonciateurs de bonne nouvelle ET avertisseurs. Les deux vont ensemble.",
  },
  {
    root: 'جمع',
    translit: "j-m-'",
    sens: 'rassembler',
    champ: "Réunir, mettre ensemble. Le vendredi (jum'a) est le jour du rassemblement.",
    derives: [
      { ar: 'جَمَعَ', translit: "jama'a", fr: 'il a rassemblé' },
      { ar: 'جَمِيع', translit: "jamī'", fr: 'tous, la totalité' },
      { ar: 'جُمُعَة', translit: "jum'a", fr: 'le vendredi' },
      { ar: 'جَامِع', translit: "jāmi'", fr: 'une grande mosquée' },
    ],
    memo:
      "Jum'a (vendredi), jāmi' (la mosquée où l'on se rassemble) et ijtimā' (réunion) : une seule idée, se réunir.",
  },
  {
    root: 'سأل',
    translit: "s-'-l",
    sens: 'demander',
    champ: "Poser une question, et demander quelque chose. Le mas'ūl est celui à qui l'on demande des comptes.",
    derives: [
      { ar: 'سَأَلَ', translit: "sa'ala", fr: 'il a demandé' },
      { ar: 'سُؤَال', translit: "su'āl", fr: 'une question' },
      { ar: 'مَسْؤُول', translit: "mas'ūl", fr: 'responsable' },
    ],
    memo: "« Responsable » en arabe = « celui à qui on demandera ». La responsabilité est déjà un interrogatoire.",
  },
  {
    root: 'طوع',
    translit: "ṭ-w-'",
    sens: 'obéir',
    champ:
      "Obéir de bon gré — l'idée est celle du consentement, pas de la contrainte. D'où « volontaire » (taṭawwu').",
    derives: [
      { ar: 'أَطَاعَ', translit: 'aṭā‘a', fr: 'il a obéi' },
      { ar: 'طَاعَة', translit: 'ṭā‘a', fr: "l'obéissance" },
      { ar: 'ٱسْتَطَاعَ', translit: "istaṭā'a", fr: 'il a pu' },
      { ar: 'تَطَوُّع', translit: "taṭawwu'", fr: 'le volontariat' },
    ],
    memo:
      "Les prières surérogatoires s'appellent « nawāfil » ou « taṭawwu' » : ce qu'on fait de plein gré, sans obligation.",
  },
  {
    root: 'نظر',
    translit: 'n-ẓ-r',
    sens: 'regarder',
    champ: "Porter le regard, observer — et attendre (intiẓār) : attendre, c'est regarder venir.",
    derives: [
      { ar: 'نَظَرَ', translit: 'naẓara', fr: 'il a regardé' },
      { ar: 'ٱنْتِظَار', translit: 'intiẓār', fr: "l'attente" },
      { ar: 'مَنْظَر', translit: 'manẓar', fr: 'une vue, un spectacle' },
    ],
  },
  {
    root: 'عظم',
    translit: "'-ẓ-m",
    sens: 'immense, grandiose',
    champ:
      "Une grandeur qui impose le respect. La racine donne aussi « os » ('aẓm) : ce qui donne sa charpente au corps.",
    derives: [
      { ar: 'عَظِيم', translit: "'aẓīm", fr: 'immense' },
      { ar: 'أَعْظَم', translit: "a'ẓam", fr: 'le plus grand' },
      { ar: 'عَظْم', translit: "'aẓm", fr: 'un os' },
    ],
    memo: "« Subḥāna rabbiya-l-'Aẓīm » — ce que tu dis dans chaque inclinaison (rukū').",
  },
  {
    root: 'أهل',
    translit: "'-h-l",
    sens: 'gens de, famille',
    champ: "Les proches, ceux qui appartiennent à un lieu ou à une chose — et donc ceux qui en sont dignes.",
    derives: [
      { ar: 'أَهْل', translit: 'ahl', fr: 'les gens de, la famille' },
      { ar: 'أَهْلِيَّة', translit: 'ahliyya', fr: "l'aptitude" },
    ],
    memo: "« Ahl al-kitāb » (les gens du Livre), « ahl al-bayt » (les gens de la maison du Prophète ﷺ).",
  },
  {
    root: 'خلف',
    translit: 'kh-l-f',
    sens: 'succéder, derrière',
    champ:
      "Venir après, prendre la place. D'où khalīfa (le successeur) — et ikhtilāf (la divergence) : ceux qui divergent se tournent le dos.",
    derives: [
      { ar: 'خَلِيفَة', translit: 'khalīfa', fr: 'un successeur, un lieutenant' },
      { ar: 'خَلْف', translit: 'khalf', fr: 'derrière' },
      { ar: 'ٱخْتِلَاف', translit: 'ikhtilāf', fr: 'la divergence' },
      { ar: 'مُخَالَفَة', translit: 'mukhālafa', fr: "l'opposition" },
    ],
    memo: "« Calife » en français vient de khalīfa. Adam est nommé khalīfa sur terre dans Al-Baqara 30.",
  },
  {
    root: 'دخل',
    translit: 'd-kh-l',
    sens: 'entrer',
    champ: "Entrer, pénétrer — et faire entrer (adkhala).",
    derives: [
      { ar: 'دَخَلَ', translit: 'dakhala', fr: 'il est entré' },
      { ar: 'أَدْخَلَ', translit: 'adkhala', fr: 'il a fait entrer' },
      { ar: 'دَاخِل', translit: 'dākhil', fr: "l'intérieur" },
    ],
    memo: "Opposé exact de خرج (sortir). Les deux apparaissent souvent ensemble.",
  },
  {
    root: 'أول',
    translit: "'-w-l",
    sens: 'premier',
    champ: "Ce qui vient en premier — et le retour à l'origine (ta'wīl, l'interprétation qui ramène au sens premier).",
    derives: [
      { ar: 'أَوَّل', translit: 'awwal', fr: 'le premier' },
      { ar: 'أُولَىٰ', translit: 'ūlā', fr: 'la première' },
      { ar: 'أَوَّلِين', translit: 'awwalīn', fr: 'les anciens' },
    ],
    memo:
      "Al-Awwal wa-l-Ākhir : le Premier et le Dernier, deux noms d'Allah qui se répondent (avec la racine أخر).",
  },
  {
    root: 'خوف',
    translit: 'kh-w-f',
    sens: 'craindre',
    champ:
      "La peur d'un mal à venir. Différent de khashya, qui est une crainte mêlée de révérence et de savoir.",
    derives: [
      { ar: 'خَوْف', translit: 'khawf', fr: 'la peur' },
      { ar: 'خَافَ', translit: 'khāfa', fr: 'il a craint' },
      { ar: 'يَخَافُون', translit: 'yakhāfūn', fr: 'ils craignent' },
    ],
    memo: "Le couple « khawf wa rajā' » (crainte et espoir) décrit l'équilibre du cœur du croyant.",
  },
  {
    root: 'بشر',
    translit: 'b-sh-r',
    sens: 'humain, bonne nouvelle',
    champ:
      "La peau (bashara) — d'où l'humain (bashar, l'être de chair) et la bonne nouvelle (bushrā, celle qui fait rayonner le visage).",
    derives: [
      { ar: 'بَشَر', translit: 'bashar', fr: 'un être humain' },
      { ar: 'بُشْرَىٰ', translit: 'bushrā', fr: 'une bonne nouvelle' },
      { ar: 'بَشِير', translit: 'bashīr', fr: 'un annonciateur' },
      { ar: 'بَشَّرَ', translit: 'bashshara', fr: 'il a annoncé une bonne nouvelle' },
    ],
    memo:
      "Une bonne nouvelle se lit sur la peau du visage : elle l'éclaire. Voilà pourquoi « peau », « humain » et « bonne nouvelle » partagent une racine.",
  },
  {
    root: 'رزق',
    translit: 'r-z-q',
    sens: 'pourvoir, subsistance',
    champ:
      "Tout ce qui est accordé et dont on tire profit : nourriture, argent, savoir, enfants, santé. Le rizq dépasse largement l'argent.",
    derives: [
      { ar: 'رِزْق', translit: 'rizq', fr: 'la subsistance' },
      { ar: 'رَزَّاق', translit: 'Razzāq', fr: 'le Pourvoyeur' },
      { ar: 'رَزَقَ', translit: 'razaqa', fr: 'il a pourvu' },
    ],
  },
  {
    root: 'عزز',
    translit: "'-z-z",
    sens: 'puissance, honneur',
    champ:
      "Être fort et inaccessible, hors d'atteinte. Al-'Azīz : le Puissant que rien n'atteint.",
    derives: [
      { ar: 'عَزِيز', translit: "'Azīz", fr: 'le Puissant' },
      { ar: 'عِزَّة', translit: "'izza", fr: 'la puissance, la dignité' },
      { ar: 'أَعَزّ', translit: "a'azz", fr: 'le plus puissant' },
    ],
    memo: "Souvent en couple : « al-'Azīz al-Ḥakīm » (le Puissant, le Sage), « al-'Azīz ar-Raḥīm ».",
  },
  {
    root: 'يدي',
    translit: 'y-d-y',
    sens: 'main',
    champ: "La main — et par image, le pouvoir et l'action.",
    derives: [
      { ar: 'يَد', translit: 'yad', fr: 'une main' },
      { ar: 'أَيْدِي', translit: 'aydī', fr: 'des mains' },
    ],
    memo: "« Bayna yadayhi » (littéralement « entre ses deux mains ») veut dire « devant lui ». Une image très fréquente.",
  },
  {
    root: 'أمم',
    translit: "'-m-m",
    sens: 'communauté, mère',
    champ:
      "L'origine, la source vers laquelle on se dirige. Trois mots majeurs en dérivent, et ce n'est pas un hasard.",
    derives: [
      { ar: 'أُمَّة', translit: 'umma', fr: 'une communauté' },
      { ar: 'أُمّ', translit: 'umm', fr: 'une mère' },
      { ar: 'إِمَام', translit: 'imām', fr: 'celui qui est devant' },
      { ar: 'أَمَام', translit: 'amām', fr: 'devant' },
    ],
    memo:
      "Umm (la mère, l'origine), umma (ceux qui partagent une origine), imām (celui qui va devant). La Fātiha est appelée « Umm al-Kitāb » : la mère du Livre.",
  },
  {
    root: 'جزي',
    translit: 'j-z-y',
    sens: 'rétribuer',
    champ: "Rendre l'équivalent, en bien comme en mal. La rétribution est une compensation exacte.",
    derives: [
      { ar: 'جَزَاء', translit: "jazā'", fr: 'une rétribution' },
      { ar: 'جَزَىٰ', translit: 'jazā', fr: 'il a rétribué' },
    ],
    memo: "« Jazāka-Llāhu khayran » : « qu'Allah te rétribue en bien » — le vrai merci en islam.",
  },
  {
    root: 'أبو',
    translit: "'-b-w",
    sens: 'père',
    champ: "Le père, et les ancêtres (ābā') — souvent cités dans les versets sur la tradition aveugle.",
    derives: [
      { ar: 'أَب', translit: 'ab', fr: 'un père' },
      { ar: 'آبَاء', translit: "ābā'", fr: 'les ancêtres' },
      { ar: 'أَبَوَيْن', translit: 'abawayn', fr: 'les deux parents' },
    ],
    memo: "Dans les kunyas : « Abū Bakr » = le père de Bakr. « Abī » = mon père (Abū Ṭālib, 'Alī ibn Abī Ṭālib).",
  },
  {
    root: 'نهر',
    translit: 'n-h-r',
    sens: 'fleuve',
    champ:
      "Le cours d'eau — et le jour (nahār), car la lumière « coule » comme l'eau. Même racine, deux flux.",
    derives: [
      { ar: 'نَهْر', translit: 'nahr', fr: 'un fleuve' },
      { ar: 'أَنْهَار', translit: 'anhār', fr: 'des rivières' },
      { ar: 'نَهَار', translit: 'nahār', fr: 'le jour (clarté)' },
    ],
    memo:
      "« Jannātin tajrī min taḥtihā-l-anhār » — « des jardins sous lesquels coulent les rivières » : la description du Paradis la plus répétée du Coran.",
  },
  {
    root: 'نفق',
    translit: 'n-f-q',
    sens: 'dépenser',
    champ:
      "Le nafaq est le terrier de la gerboise, avec deux issues : elle entre par l'une et sort par l'autre. D'où l'hypocrisie (nifāq) — entrer d'un côté, sortir de l'autre.",
    derives: [
      { ar: 'أَنْفَقَ', translit: 'anfaqa', fr: 'il a dépensé' },
      { ar: 'إِنْفَاق', translit: 'infāq', fr: 'la dépense' },
      { ar: 'مُنَافِق', translit: 'munāfiq', fr: 'un hypocrite' },
      { ar: 'نِفَاق', translit: 'nifāq', fr: "l'hypocrisie" },
    ],
    memo:
      "L'image est saisissante : l'hypocrite est comme la gerboise dans son terrier à double sortie. Il entre par la porte de l'islam et ressort par l'autre.",
  },
  {
    root: 'أكل',
    translit: "'-k-l",
    sens: 'manger',
    champ: "Manger — et au figuré, consommer un bien (« manger » l'argent des orphelins).",
    derives: [
      { ar: 'أَكَلَ', translit: 'akala', fr: 'il a mangé' },
      { ar: 'كُلُوا', translit: 'kulū', fr: 'mangez !' },
      { ar: 'مَأْكُول', translit: "ma'kūl", fr: 'mangé' },
    ],
  },
  {
    root: 'حسب',
    translit: 'ḥ-s-b',
    sens: 'compter, suffire',
    champ:
      "Faire le compte. D'où le Jour du Jugement (yawm al-ḥisāb) — et « suffire » : ce qui est compté est assez.",
    derives: [
      { ar: 'حِسَاب', translit: 'ḥisāb', fr: 'le compte, le jugement' },
      { ar: 'حَسْب', translit: 'ḥasb', fr: 'ce qui suffit' },
      { ar: 'حَسِيب', translit: 'Ḥasīb', fr: 'Celui qui tient compte' },
    ],
    memo:
      "« Ḥasbunā-Llāhu wa ni'ma-l-wakīl » : « Allah nous suffit ». Même racine que « compte » : quand on L'a Lui, le compte est bon.",
  },
  {
    root: 'أجر',
    translit: "'-j-r",
    sens: 'récompense, salaire',
    champ: "La rémunération d'un travail — d'où la récompense divine, et la location (ijāra).",
    derives: [
      { ar: 'أَجْر', translit: 'ajr', fr: 'une récompense' },
      { ar: 'أُجُور', translit: 'ujūr', fr: 'des salaires' },
      { ar: 'إِجَارَة', translit: 'ijāra', fr: 'la location' },
    ],
  },
  {
    root: 'فعل',
    translit: "f-'-l",
    sens: 'faire',
    champ:
      "L'action en général. C'est aussi le verbe modèle des grammairiens : toutes les formes verbales arabes se décrivent avec ف-ع-ل.",
    derives: [
      { ar: 'فَعَلَ', translit: "fa'ala", fr: 'il a fait' },
      { ar: 'فِعْل', translit: "fi'l", fr: 'un acte, un verbe' },
      { ar: 'فَاعِل', translit: "fā'il", fr: 'celui qui fait, le sujet' },
      { ar: 'مَفْعُول', translit: "maf'ūl", fr: 'ce qui est fait, le complément' },
    ],
    memo:
      "Racine à connaître absolument : la grammaire arabe entière s'explique avec elle. « fā'il » = sujet, « maf'ūl » = complément d'objet.",
  },
  {
    root: 'وجد',
    translit: 'w-j-d',
    sens: 'trouver',
    champ: "Trouver — et par là, exister (wujūd, l'existence, c'est le fait d'être trouvable).",
    derives: [
      { ar: 'وَجَدَ', translit: 'wajada', fr: 'il a trouvé' },
      { ar: 'وُجُود', translit: 'wujūd', fr: "l'existence" },
      { ar: 'مَوْجُود', translit: 'mawjūd', fr: 'présent, existant' },
    ],
  },
  {
    root: 'عدو',
    translit: "'-d-w",
    sens: 'ennemi, transgresser',
    champ:
      "Dépasser la limite. L'ennemi est celui qui franchit ta frontière ; l'agression est un dépassement.",
    derives: [
      { ar: 'عَدُوّ', translit: "'aduww", fr: 'un ennemi' },
      { ar: 'ٱعْتَدَىٰ', translit: "i'tadā", fr: 'il a transgressé' },
      { ar: 'عُدْوَان', translit: "'udwān", fr: "l'agression" },
    ],
    memo: "« Lā ta'tadū » — « ne transgressez pas » : la limite posée juste après l'autorisation de combattre (2:190).",
  },
  {
    root: 'رجع',
    translit: "r-j-'",
    sens: 'retourner',
    champ: "Revenir à son point de départ. Tout retourne à Allah.",
    derives: [
      { ar: 'رَجَعَ', translit: "raja'a", fr: 'il est retourné' },
      { ar: 'رُجُوع', translit: "rujū'", fr: 'le retour' },
      { ar: 'رَاجِعُون', translit: "rāji'ūn", fr: 'ceux qui retournent' },
    ],
    memo:
      "« Innā li-Llāhi wa innā ilayhi rāji'ūn » — ce que l'on dit face à un malheur : « à Lui nous retournons ».",
  },
  {
    root: 'فضل',
    translit: 'f-ḍ-l',
    sens: 'faveur, surplus',
    champ:
      "Ce qui est en trop, en excès — d'où la grâce : un don qui va au-delà du dû, et le mérite (faḍīla).",
    derives: [
      { ar: 'فَضْل', translit: 'faḍl', fr: 'la grâce, la faveur' },
      { ar: 'أَفْضَل', translit: 'afḍal', fr: 'le meilleur' },
      { ar: 'فَضِيلَة', translit: 'faḍīla', fr: 'une vertu' },
    ],
    memo: "Le faḍl d'Allah, c'est ce qu'Il donne en plus de ce qui serait juste. La grâce, littéralement : le surplus.",
  },
  {
    root: 'صبر',
    translit: 'ṣ-b-r',
    sens: 'patienter, endurer',
    champ:
      "Se retenir, s'attacher fermement. Ce n'est pas subir passivement : c'est tenir bon en se contenant.",
    derives: [
      { ar: 'صَبْر', translit: 'ṣabr', fr: "l'endurance" },
      { ar: 'صَابِر', translit: 'ṣābir', fr: 'un endurant' },
      { ar: 'ٱصْبِرْ', translit: 'iṣbir', fr: 'endure !' },
    ],
    memo:
      "Sourate Al-'Aṣr : « … et se recommandent mutuellement la vérité et se recommandent mutuellement l'endurance. » Trois lignes qui résument tout.",
  },
  {
    root: 'أذن',
    translit: "'-dh-n",
    sens: 'permettre, oreille',
    champ:
      "L'oreille (udhun) — d'où « entendre une demande et l'accorder » : la permission. Et l'appel à la prière, qui s'adresse à l'oreille.",
    derives: [
      { ar: 'إِذْن', translit: 'idhn', fr: 'une permission' },
      { ar: 'أُذُن', translit: 'udhun', fr: 'une oreille' },
      { ar: 'أَذَان', translit: 'adhān', fr: "l'appel à la prière" },
      { ar: 'مُؤَذِّن', translit: "mu'adhdhin", fr: 'le muezzin' },
    ],
    memo:
      "Adhān, udhun, muezzin : même racine. L'appel à la prière, c'est ce qui vient à ton oreille.",
  },
  {
    root: 'شدد',
    translit: 'sh-d-d',
    sens: 'intense, sévère',
    champ: "La force et l'intensité — d'où la shadda, le signe qui double une lettre en la renforçant.",
    derives: [
      { ar: 'شَدِيد', translit: 'shadīd', fr: 'sévère, intense' },
      { ar: 'شِدَّة', translit: 'shidda', fr: "l'intensité, la difficulté" },
      { ar: 'أَشَدّ', translit: 'ashadd', fr: 'le plus intense' },
    ],
    memo: "La « shadda » (ّ) que tu vois sur les lettres doublées vient de cette racine : elle renforce.",
  },
  {
    root: 'ولد',
    translit: 'w-l-d',
    sens: 'enfanter',
    champ: "Donner naissance. Le walad est l'enfant, le wālid le géniteur.",
    derives: [
      { ar: 'وَلَد', translit: 'walad', fr: 'un enfant' },
      { ar: 'وَالِد', translit: 'wālid', fr: 'un père' },
      { ar: 'أَوْلَاد', translit: 'awlād', fr: 'des enfants' },
      { ar: 'مِيلَاد', translit: 'mīlād', fr: 'la naissance' },
    ],
    memo:
      "Sourate Al-Ikhlāṣ : « lam yalid wa lam yūlad » — « Il n'a pas engendré et n'a pas été engendré ». Deux formes de la même racine, actif et passif.",
  },
  {
    root: 'دين',
    translit: 'd-y-n',
    sens: 'religion, dette, jugement',
    champ:
      "Une seule racine pour « religion », « dette » et « jugement » : la relation où l'on doit quelque chose à quelqu'un, et où il en sera rendu compte.",
    derives: [
      { ar: 'دِين', translit: 'dīn', fr: 'la religion, la rétribution' },
      { ar: 'دَيْن', translit: 'dayn', fr: 'une dette' },
      { ar: 'مَدِينَة', translit: 'madīna', fr: 'une ville' },
    ],
    memo:
      "« Māliki yawmi-d-dīn » se traduit « Maître du Jour du Jugement » — mais le mot dit aussi « dette » : le jour où les comptes se règlent.",
  },
  {
    root: 'صلو',
    translit: 'ṣ-l-w',
    sens: 'prier',
    champ:
      "La prière rituelle. La racine évoque le lien et l'attachement — la ṣalāt relie le serviteur à son Seigneur.",
    derives: [
      { ar: 'صَلَاة', translit: 'ṣalāt', fr: 'la prière' },
      { ar: 'صَلَّىٰ', translit: 'ṣallā', fr: 'il a prié' },
      { ar: 'مُصَلًّى', translit: 'muṣallā', fr: 'un lieu de prière' },
    ],
    memo: "« Aqīmū-ṣ-ṣalāt » — « accomplissez la prière » : à combiner avec قوم (se tenir droit).",
  },
  {
    root: 'صحب',
    translit: 'ṣ-ḥ-b',
    sens: 'accompagner',
    champ: "Être compagnon de route. Aṣḥāb = les gens d'un lieu, ceux qui vont avec.",
    derives: [
      { ar: 'صَاحِب', translit: 'ṣāḥib', fr: 'un compagnon' },
      { ar: 'أَصْحَاب', translit: 'aṣḥāb', fr: 'les compagnons, les gens de' },
      { ar: 'صُحْبَة', translit: 'ṣuḥba', fr: 'la compagnie' },
    ],
    memo:
      "Les Ṣaḥāba, les Compagnons du Prophète ﷺ. Et « aṣḥāb al-janna » : les gens du Paradis.",
  },
  {
    root: 'أخو',
    translit: "'-kh-w",
    sens: 'frère',
    champ: "Le frère de sang, et le frère en religion.",
    derives: [
      { ar: 'أَخ', translit: 'akh', fr: 'un frère' },
      { ar: 'إِخْوَة', translit: 'ikhwa', fr: 'des frères' },
      { ar: 'أُخْت', translit: 'ukht', fr: 'une sœur' },
    ],
    memo: "« Innamā-l-mu'minūna ikhwa » (49:10) : « les croyants ne sont que des frères ».",
  },
  {
    root: 'بغي',
    translit: 'b-gh-y',
    sens: 'rechercher, transgresser',
    champ:
      "Chercher avec insistance. En bien : rechercher la face d'Allah. En mal : convoiter au-delà de son droit, d'où la rébellion.",
    derives: [
      { ar: 'ٱبْتِغَاء', translit: "ibtighā'", fr: 'la recherche' },
      { ar: 'بَغْي', translit: 'baghy', fr: "l'injustice, la rébellion" },
      { ar: 'يَبْغُون', translit: 'yabghūn', fr: 'ils recherchent' },
    ],
    memo: "« Ibtighā'a wajhi-Llāh » : « en recherche de la Face d'Allah » — la définition de l'intention pure.",
  },
  {
    root: 'قرب',
    translit: 'q-r-b',
    sens: 'être proche',
    champ: "La proximité — et l'offrande (qurbān) : ce que l'on offre pour se rapprocher.",
    derives: [
      { ar: 'قَرِيب', translit: 'qarīb', fr: 'proche' },
      { ar: 'قُرْبَىٰ', translit: 'qurbā', fr: 'la parenté' },
      { ar: 'قُرْبَان', translit: 'qurbān', fr: 'une offrande' },
      { ar: 'مُقَرَّب', translit: 'muqarrab', fr: 'un rapproché' },
    ],
    memo: "Le sacrifice de l'Aïd s'appelle « qurbān » : ce par quoi on se rapproche.",
  },
  {
    root: 'حبب',
    translit: 'ḥ-b-b',
    sens: 'aimer',
    champ:
      "L'amour — et la graine (ḥabba). L'amour est une graine plantée dans le cœur.",
    derives: [
      { ar: 'حُبّ', translit: 'ḥubb', fr: "l'amour" },
      { ar: 'أَحَبَّ', translit: 'aḥabba', fr: 'il a aimé' },
      { ar: 'حَبِيب', translit: 'ḥabīb', fr: 'un bien-aimé' },
      { ar: 'حَبَّة', translit: 'ḥabba', fr: 'une graine' },
    ],
    memo: "Amour et graine, même racine : ce qu'on aime prend racine et pousse en soi.",
  },
  {
    root: 'سبح',
    translit: 's-b-ḥ',
    sens: 'glorifier',
    champ:
      "Le verbe veut aussi dire « nager », se mouvoir librement. Glorifier Allah, c'est déclarer qu'Il est libre de tout défaut.",
    derives: [
      { ar: 'سُبْحَان', translit: 'subḥān', fr: 'gloire à' },
      { ar: 'تَسْبِيح', translit: 'tasbīḥ', fr: 'la glorification' },
      { ar: 'سَبَّحَ', translit: 'sabbaḥa', fr: 'il a glorifié' },
    ],
    memo:
      "« SubḥānAllāh » ne veut pas dire « gloire à Allah » au sens de louange : ça veut dire « Allah est au-dessus, exempt de tout ce qu'on Lui prête d'indigne ». C'est une déclaration de pureté.",
  },
  {
    root: 'سجد',
    translit: 's-j-d',
    sens: 'se prosterner',
    champ: "S'abaisser jusqu'au sol. La position d'humilité la plus complète.",
    derives: [
      { ar: 'سُجُود', translit: 'sujūd', fr: 'la prosternation' },
      { ar: 'مَسْجِد', translit: 'masjid', fr: 'une mosquée' },
      { ar: 'سَاجِد', translit: 'sājid', fr: 'celui qui se prosterne' },
      { ar: 'سَجْدَة', translit: 'sajda', fr: 'une prosternation' },
    ],
    memo:
      "« Masjid » = le lieu de la prosternation. Le mot français « mosquée » en vient (via l'espagnol mezquita).",
  },
  {
    root: 'ليل',
    translit: 'l-y-l',
    sens: 'nuit',
    champ: "La nuit — presque toujours en couple avec nahār (le jour).",
    derives: [
      { ar: 'لَيْل', translit: 'layl', fr: 'la nuit' },
      { ar: 'لَيْلَة', translit: 'layla', fr: 'une nuit' },
      { ar: 'لَيَالِي', translit: 'layālī', fr: 'des nuits' },
    ],
    memo: "« Laylat al-Qadr », la Nuit du Destin. Et sourate Al-Layl.",
  },
  {
    root: 'ليس',
    translit: 'l-y-s',
    sens: "ne pas être",
    champ: "Verbe de négation : « il n'est pas ». Se conjugue mais n'a pas de présent-futur.",
    derives: [
      { ar: 'لَيْسَ', translit: 'laysa', fr: "il n'est pas" },
      { ar: 'لَيْسُوا', translit: 'laysū', fr: 'ils ne sont pas' },
    ],
    memo: "« Laysa ka-mithlihi shay' » : « rien n'est comme Lui ».",
  },
  {
    root: 'شطن',
    translit: 'sh-ṭ-n',
    sens: 'satan, être éloigné',
    champ:
      "La racine signifie « être loin, s'écarter ». Le shayṭān est l'éloigné — celui que la miséricorde a laissé au loin.",
    derives: [
      { ar: 'شَيْطَان', translit: 'shayṭān', fr: 'un démon' },
      { ar: 'شَيَاطِين', translit: 'shayāṭīn', fr: 'des démons' },
    ],
    memo:
      "Le nom même dit la sanction : shayṭān = « le distancé ». Quand tu dis « a'ūdhu bi-Llāhi mina-sh-shayṭāni-r-rajīm », tu nommes un banni.",
  },
  {
    root: 'قرأ',
    translit: "q-r-'",
    sens: 'lire, réciter',
    champ:
      "Rassembler et énoncer. Le Qur'ān est « la récitation » — un texte fait pour être dit à voix haute, pas seulement lu.",
    derives: [
      { ar: 'قُرْآن', translit: "Qur'ān", fr: 'le Coran, la récitation' },
      { ar: 'ٱقْرَأْ', translit: "iqra'", fr: 'lis !' },
      { ar: 'قِرَاءَة', translit: "qirā'a", fr: 'la lecture' },
      { ar: 'قَارِئ', translit: "qāri'", fr: 'un récitant' },
    ],
    memo:
      "« Iqra' » est le tout premier mot révélé, dans la grotte de Hirā'. Le nom même du Livre vient de cet ordre.",
  },
  {
    root: 'توب',
    translit: 't-w-b',
    sens: 'se repentir',
    champ:
      "Revenir sur ses pas. Le serviteur revient vers Allah (tāba ilā), et Allah revient vers lui en acceptant (tāba 'alā). Le même verbe, dans les deux sens.",
    derives: [
      { ar: 'تَوْبَة', translit: 'tawba', fr: 'le repentir' },
      { ar: 'تَابَ', translit: 'tāba', fr: 'il est revenu, il s’est repenti' },
      { ar: 'تَوَّاب', translit: 'Tawwāb', fr: 'Celui qui agrée le repentir' },
    ],
    memo:
      "Détail magnifique : Allah s'appelle « At-Tawwāb », de la même racine que le repentir du serviteur. Il revient vers toi pendant que tu reviens vers Lui.",
  },
  {
    root: 'خلد',
    translit: 'kh-l-d',
    sens: 'éternité',
    champ: "Demeurer sans fin. Toujours employé pour le séjour définitif au Paradis ou en Enfer.",
    derives: [
      { ar: 'خَالِدِين', translit: 'khālidīn', fr: 'y demeurant éternellement' },
      { ar: 'خُلْد', translit: 'khuld', fr: "l'éternité" },
      { ar: 'مُخَلَّد', translit: 'mukhallad', fr: 'rendu éternel' },
    ],
    memo:
      "« Khālidīna fīhā abadan » : formule qui clôt les descriptions du Paradis. Prénom Khālid : « l'éternel ».",
  },
  {
    root: 'مول',
    translit: 'm-w-l',
    sens: 'bien, richesse',
    champ: "Les biens matériels — souvent cités avec « awlād » (les enfants) comme les deux séductions de la dunyā.",
    derives: [
      { ar: 'مَال', translit: 'māl', fr: 'un bien, de l’argent' },
      { ar: 'أَمْوَال', translit: 'amwāl', fr: 'des biens' },
    ],
    memo: "« Al-mālu wa-l-banūna zīnatu-l-ḥayāti-d-dunyā » (18:46) : « les biens et les enfants sont la parure de la vie de ce monde ».",
  },
  {
    root: 'أحد',
    translit: "'-ḥ-d",
    sens: 'un, unique',
    champ:
      "L'unicité absolue, celle qui n'admet ni partie ni semblable. Plus fort que wāḥid (un parmi d'autres possibles).",
    derives: [
      { ar: 'أَحَد', translit: 'aḥad', fr: 'un, quelqu’un' },
      { ar: 'إِحْدَىٰ', translit: 'iḥdā', fr: 'une (féminin)' },
    ],
    memo:
      "« Qul huwa-Llāhu Aḥad » — le premier verset d'Al-Ikhlāṣ. Le mot choisi n'est pas « wāḥid » mais « Aḥad » : une unicité sans comparaison possible.",
  },
];

/** Index à deux niveaux — voir `indexArabe`. */
const RACINES_INDEX = indexArabe(RACINES, (r) => r.root);

export function getRacine(root: string | null | undefined): RacineFr | undefined {
  return RACINES_INDEX.get(root);
}
