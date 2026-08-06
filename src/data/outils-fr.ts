/**
 * Mots-outils et noms propres du Coran, en français.
 *
 * 35 % des mots du Coran n'ont pas de racine trilitère : ce sont des
 * particules (prépositions, conjonctions, pronoms) et des noms propres.
 * Ils se réduisent à seulement 122 lemmes — tous couverts ici.
 *
 * Avec les racines (`racines-fr.ts`), c'est l'autre moitié du mot-à-mot.
 */

import { indexArabe } from '@/lib/arabe';

export interface MotOutil {
  /** Le lemme tel qu'il apparaît dans les données morphologiques. */
  lemma: string;
  translit: string;
  /** Traduction courte, affichée sous le mot arabe. */
  fr: string;
  /** Précision grammaticale ou d'usage, affichée au clic. */
  note?: string;
}

/** Particules : prépositions, conjonctions, négations, interrogatifs. */
export const PARTICULES: MotOutil[] = [
  { lemma: 'و', translit: 'wa', fr: 'et', note: "Aussi particule de serment : « wa-l-'aṣr » = « par le Temps ! »" },
  { lemma: 'مِن', translit: 'min', fr: 'de, depuis', note: "Point de départ, ou sens partitif (« une partie de »)." },
  { lemma: 'ل', translit: 'li', fr: 'à, pour', note: "Attaché au mot suivant. Marque l'appartenance ou le but." },
  { lemma: 'فِي', translit: 'fī', fr: 'dans, en' },
  { lemma: 'عَلَى', translit: "'alā", fr: 'sur, contre', note: "Souvent une charge ou une obligation qui pèse sur quelqu'un." },
  { lemma: 'إِنّ', translit: 'inna', fr: 'certes, en vérité', note: "Renforce l'affirmation qui suit. Ouvre d'innombrables versets." },
  { lemma: 'ف', translit: 'fa', fr: 'alors, puis, donc', note: "Attaché au mot suivant. Marque une conséquence immédiate." },
  { lemma: 'الَّذِي', translit: 'alladhī', fr: 'celui qui, ceux qui', note: "Pronom relatif. S'accorde en genre et en nombre : allatī, alladhīna…" },
  { lemma: 'ما', translit: 'mā', fr: 'ce que, ne… pas', note: "Selon le contexte : pronom relatif, interrogatif, ou négation." },
  { lemma: 'ب', translit: 'bi', fr: 'par, avec, en', note: "Attaché au mot suivant. « Bismillāh » = bi + ism + Allāh." },
  { lemma: 'لا', translit: 'lā', fr: 'ne… pas, non', note: "Négation du présent, ou interdiction (« ne fais pas ! »)." },
  { lemma: 'إِلَى', translit: 'ilā', fr: 'vers, jusqu’à' },
  { lemma: 'إِلّا', translit: 'illā', fr: 'sauf, sinon', note: "Cœur de la shahāda : « lā ilāha illā-Llāh »." },
  { lemma: 'أَن', translit: 'an', fr: 'que, de', note: "Introduit un verbe au subjonctif." },
  { lemma: 'ذا', translit: 'dhā', fr: 'ceci, cela', note: "Démonstratif : hādhā (ceci), dhālika (cela)." },
  { lemma: 'عَن', translit: "'an", fr: 'de, au sujet de', note: "Éloignement ou sujet dont on parle." },
  { lemma: 'مَن', translit: 'man', fr: 'qui, celui qui' },
  { lemma: 'إِن', translit: 'in', fr: 'si', note: "Condition. À ne pas confondre avec inna (certes)." },
  { lemma: 'ثُمّ', translit: 'thumma', fr: 'puis, ensuite', note: "Succession avec un délai — contrairement à « fa », immédiat." },
  { lemma: 'ه', translit: 'hā', fr: 'ce, cette', note: "Préfixe démonstratif : hādhā, hādhihi, hā'ulā'i." },
  { lemma: 'أ', translit: "a", fr: '(interrogation)', note: "Préfixe qui transforme la phrase en question." },
  { lemma: 'أَو', translit: 'aw', fr: 'ou' },
  { lemma: 'أَنّ', translit: 'anna', fr: 'que', note: "Introduit une proposition complète, avec le sens de « le fait que »." },
  { lemma: 'إِذا', translit: 'idhā', fr: 'lorsque, quand', note: "Pour le futur ou le général." },
  { lemma: 'ك', translit: 'ka', fr: 'comme', note: "Attaché au mot suivant. « Ka-mithlihi » = comme son semblable." },
  { lemma: 'إِذ', translit: 'idh', fr: 'lorsque', note: "Pour le passé — introduit un récit." },
  { lemma: 'لَم', translit: 'lam', fr: 'ne… pas (passé)', note: "Négation du passé, suivi du verbe à l'inaccompli." },
  { lemma: 'مَع', translit: "ma'a", fr: 'avec' },
  { lemma: 'حَتَّى', translit: 'ḥattā', fr: 'jusqu’à ce que' },
  { lemma: 'أَم', translit: 'am', fr: 'ou bien', note: "Dans une question à deux branches." },
  { lemma: 'بَل', translit: 'bal', fr: 'mais plutôt, bien au contraire', note: "Corrige ce qui vient d'être dit." },
  { lemma: 'قَد', translit: 'qad', fr: 'certes, déjà', note: "Avec le passé : renforce. Avec le présent : « il arrive que »." },
  { lemma: 'لَعَلّ', translit: "la'alla", fr: 'afin que, peut-être', note: "Clôt beaucoup de versets : « la'allakum tattaqūn » — afin que vous soyez pieux." },
  { lemma: 'ذُو', translit: 'dhū', fr: 'possesseur de', note: "« Dhū-l-qarnayn » = celui aux deux cornes ; « dhū raḥma » = plein de miséricorde." },
  { lemma: 'ي', translit: 'yā', fr: 'ô', note: "Vocatif : « yā ayyuhā-lladhīna āmanū » — ô vous qui croyez !" },
  { lemma: 'لَو', translit: 'law', fr: 'si (hypothétique)', note: "Condition irréelle, contrairement à « in »." },
  { lemma: 'هَل', translit: 'hal', fr: 'est-ce que' },
  { lemma: 'لَن', translit: 'lan', fr: 'ne… jamais', note: "Négation catégorique du futur." },
  { lemma: 'أَلا', translit: 'alā', fr: 'certes, sachez-le' },
  { lemma: 'لَوْلا', translit: 'lawlā', fr: 'si ce n’était, pourquoi ne… pas' },
  { lemma: 'ال', translit: 'al', fr: 'le, la, les', note: "Article défini, toujours collé au mot." },
  { lemma: 'كَلّا', translit: 'kallā', fr: 'non ! nullement !', note: "Réfutation vive, fréquente dans les sourates mecquoises." },
  { lemma: 'لَمّا', translit: 'lammā', fr: 'lorsque, pas encore' },
  { lemma: 'كَأَنّ', translit: "ka'anna", fr: 'comme si' },
  { lemma: 'إِذًا', translit: 'idhan', fr: 'alors, dans ce cas' },
  { lemma: 'ماذا', translit: 'mādhā', fr: 'qu’est-ce que' },
  { lemma: 'بَلَى', translit: 'balā', fr: 'mais si !', note: "Réponse positive à une question négative — comme « si ! » en français." },
  { lemma: 'لَدَى', translit: 'ladā', fr: 'auprès de' },
  { lemma: 'أَيْن', translit: 'ayna', fr: 'où' },
  { lemma: 'وَيْل', translit: 'wayl', fr: 'malheur à' },
  { lemma: 'أَنَّى', translit: 'annā', fr: 'comment, d’où' },
  { lemma: 'إِيّا', translit: 'iyyā', fr: '(pronom d’insistance)', note: "« Iyyāka na'budu » = C'est Toi SEUL que nous adorons. Placé en tête, il exclut tout autre." },
  { lemma: 'كَم', translit: 'kam', fr: 'combien' },
  { lemma: 'مَتَى', translit: 'matā', fr: 'quand' },
  { lemma: 'هُنالِك', translit: 'hunālika', fr: 'là, à ce moment-là' },
  { lemma: 'كَأَنْ', translit: "ka'an", fr: 'comme si' },
  { lemma: 'إِمّا', translit: 'immā', fr: 'soit… soit' },
  { lemma: 'سَوْف', translit: 'sawfa', fr: '(futur)', note: "Marque le futur lointain : « sawfa ta'lamūn » — vous saurez bientôt." },
  { lemma: 'لٰكِن', translit: 'lākin', fr: 'mais' },
  { lemma: 'لٰكِنّ', translit: 'lākinna', fr: 'mais (avec insistance)' },
  { lemma: 'أَيّان', translit: 'ayyāna', fr: 'quand donc' },
  { lemma: 'أَمّا', translit: 'ammā', fr: 'quant à' },
  { lemma: 'نَعَم', translit: "na'am", fr: 'oui' },
  { lemma: 'كَي', translit: 'kay', fr: 'afin que' },
  { lemma: 'ثَمّ', translit: 'thamma', fr: 'là-bas' },
  { lemma: 'هَيْهات', translit: 'hayhāta', fr: 'bien loin de là !' },
  { lemma: 'وَيْ', translit: 'way', fr: 'hélas !' },
  { lemma: 'مَهْما', translit: 'mahmā', fr: 'quoi que' },
  { lemma: 'إِي', translit: 'ī', fr: 'oui', note: "« Ī wa rabbī » — oui, par mon Seigneur !" },
  { lemma: 'رُب', translit: 'rubba', fr: 'combien de fois' },
  { lemma: 'لَيْت', translit: 'layta', fr: 'si seulement', note: "Regret : « yā laytanī » — si seulement j'avais…" },
];

/** Noms propres : prophètes, peuples, lieux, réalités de l'au-delà. */
export const NOMS_PROPRES: MotOutil[] = [
  { lemma: 'مُوسَى', translit: 'Mūsā', fr: 'Moïse', note: "Le prophète le plus cité du Coran." },
  { lemma: 'جَهَنَّم', translit: 'Jahannam', fr: "l'Enfer" },
  { lemma: 'فِرْعَوْن', translit: "Fir'awn", fr: 'Pharaon' },
  { lemma: 'إِبْراهِيم', translit: 'Ibrāhīm', fr: 'Abraham' },
  { lemma: 'إِسْرائِيل', translit: "Isrā'īl", fr: 'Israël', note: "Autre nom du prophète Yaʿqūb (Jacob). « Banū Isrāʾīl » = ses descendants." },
  { lemma: 'نُوح', translit: 'Nūḥ', fr: 'Noé' },
  { lemma: 'مَرْيَم', translit: 'Maryam', fr: 'Marie', note: "Seule femme nommée dans le Coran ; une sourate porte son nom." },
  { lemma: 'يُوسُف', translit: 'Yūsuf', fr: 'Joseph' },
  { lemma: 'لُوط', translit: 'Lūṭ', fr: 'Loth' },
  { lemma: 'داوُد', translit: 'Dāwūd', fr: 'David' },
  { lemma: 'ثَمُود', translit: 'Thamūd', fr: 'les Thamoud', note: "Peuple du prophète Ṣāliḥ, anéanti." },
  { lemma: 'عِيسَى', translit: "'Īsā", fr: 'Jésus' },
  { lemma: 'هارُون', translit: 'Hārūn', fr: 'Aaron', note: "Frère de Mūsā." },
  { lemma: 'عَدْن', translit: "'Adn", fr: 'Éden', note: "« Jannāt ʿAdn » : les jardins d'Éden, séjour permanent." },
  { lemma: 'سُلَيْمان', translit: 'Sulaymān', fr: 'Salomon' },
  { lemma: 'إِبْلِيس', translit: 'Iblīs', fr: 'Iblīs', note: "Le djinn qui refusa de se prosterner devant Adam." },
  { lemma: 'شُعَيْب', translit: "Shu'ayb", fr: 'Chouʿayb', note: "Prophète envoyé aux gens de Madyan." },
  { lemma: 'إِسْحاق', translit: 'Isḥāq', fr: 'Isaac' },
  { lemma: 'يَعْقُوب', translit: "Ya'qūb", fr: 'Jacob' },
  { lemma: 'زَكَرِيّا', translit: 'Zakariyyā', fr: 'Zacharie' },
  { lemma: 'سَقَر', translit: 'Saqar', fr: 'Saqar', note: "Un des noms de l'Enfer." },
  { lemma: 'عِمْران', translit: "'Imrān", fr: 'ʿImrān', note: "Père de Maryam ; sourate Āl ʿImrān." },
  { lemma: 'إِسْماعِيل', translit: "Ismā'īl", fr: 'Ismaël' },
  { lemma: 'سُندُس', translit: 'sundus', fr: 'soie fine', note: "Vêtement des habitants du Paradis." },
  { lemma: 'طالُوت', translit: 'Ṭālūt', fr: 'Saül' },
  { lemma: 'يُونُس', translit: 'Yūnus', fr: 'Jonas' },
  { lemma: 'يَأْجُوج', translit: "Ya'jūj", fr: 'Gog' },
  { lemma: 'قارُون', translit: 'Qārūn', fr: 'Coré', note: "Riche du peuple de Mūsā, englouti avec ses trésors." },
  { lemma: 'لُقْمان', translit: 'Luqmān', fr: 'Luqmān', note: "Le sage dont les conseils à son fils forment la sourate 31." },
  { lemma: 'إِلْياس', translit: 'Ilyās', fr: 'Élie' },
  { lemma: 'تُبَّع', translit: "Tubba'", fr: 'Tubbaʿ', note: "Titre des rois himyarites du Yémen." },
  { lemma: 'هارُوت', translit: 'Hārūt', fr: 'Hārūt', note: "Avec Mārūt : les deux anges de Babylone (2:102)." },
  { lemma: 'جالُوت', translit: 'Jālūt', fr: 'Goliath' },
  { lemma: 'آزَر', translit: 'Āzar', fr: 'Āzar', note: "Le père d'Ibrāhīm." },
  { lemma: 'حُنَيْن', translit: 'Ḥunayn', fr: 'Hunayn', note: "Vallée d'une bataille, an 8 de l'hégire." },
  { lemma: 'عُزَيْر', translit: "'Uzayr", fr: 'ʿUzayr', note: "Souvent identifié à Esdras." },
  { lemma: 'إِدْرِيس', translit: 'Idrīs', fr: 'Idrīs', note: "Souvent identifié à Hénoch." },
  { lemma: 'سَيْناء', translit: "Sīnā'", fr: 'le Sinaï' },
  { lemma: 'سِينِين', translit: 'Sīnīn', fr: 'le Sinaï', note: "« Ṭūri Sīnīn » : le mont Sinaï (sourate At-Tīn)." },
  { lemma: 'يَثْرِب', translit: 'Yathrib', fr: 'Yathrib', note: "Nom de Médine avant l'hégire." },
  { lemma: 'مَكَّة', translit: 'Makka', fr: 'La Mecque' },
  { lemma: 'زَيْد', translit: 'Zayd', fr: 'Zayd', note: "Zayd ibn Ḥāritha, seul Compagnon nommé dans le Coran." },
  { lemma: 'يَقْطِين', translit: 'yaqṭīn', fr: 'une courge', note: "La plante qui abrita Yūnus (37:146)." },
  { lemma: 'أَيُّوب', translit: 'Ayyūb', fr: 'Job' },
  { lemma: 'اللّات', translit: 'al-Lāt', fr: 'al-Lāt', note: "Idole de l'Arabie préislamique." },
  { lemma: 'إِسْتَبْرَق', translit: 'istabraq', fr: 'brocart', note: "Étoffe de soie épaisse, vêtement du Paradis." },
  { lemma: 'لَظَى', translit: 'Laẓā', fr: 'Laẓā', note: "Un des noms de l'Enfer : « le Brasier »." },
  { lemma: 'يَغُوث', translit: 'Yaghūth', fr: 'Yaghūth', note: "Idole du peuple de Nūḥ." },
  { lemma: 'زَنجَبِيل', translit: 'zanjabīl', fr: 'gingembre', note: "Parfum d'une boisson du Paradis (76:17)." },
  { lemma: 'سَلْسَبِيل', translit: 'Salsabīl', fr: 'Salsabīl', note: "Source du Paradis (76:18)." },
  { lemma: 'إِرَم', translit: 'Iram', fr: 'Iram', note: "Cité du peuple de ʿĀd, « aux colonnes » (89:7)." },
];

export const MOTS_OUTILS: MotOutil[] = [...PARTICULES, ...NOMS_PROPRES];

/**
 * Index à deux niveaux — voir `indexArabe`.
 *
 * Indispensable ici : plusieurs particules ne se distinguent que par une
 * shadda (إِنّ « certes » / إِن « si », أَن / أَنّ, ثُمّ / ثَمّ). Une comparaison
 * dévocalisée les confondrait.
 */
const OUTILS_INDEX = indexArabe(MOTS_OUTILS, (m) => m.lemma);

export function getOutil(lemma: string | null | undefined): MotOutil | undefined {
  return OUTILS_INDEX.get(lemma);
}
