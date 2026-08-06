/**
 * Les 99 plus beaux noms d'Allah — al-asmâ' al-husnâ.
 *
 * La liste retenue est celle de la narration de at-Tirmidhî, la plus répandue.
 * Les savants rappellent que le hadith « Allah a quatre-vingt-dix-neuf noms »
 * (Bukhârî, Muslim) n'énumère pas ces noms : l'énumération vient d'une
 * narration distincte, et d'autres noms apparaissent ailleurs dans le Coran et
 * la Sunna. Cette liste est donc la plus connue, non un inventaire clos.
 *
 * Chaque nom porte sa racine quand elle est identifiable : c'est ce qui relie
 * ce module au dictionnaire des racines. Connaître ر-ح-م, c'est comprendre
 * d'un coup ar-Rahmân, ar-Rahîm et le mot « matrice ».
 */

export interface NomAllah {
  /** Rang dans la liste traditionnelle. */
  n: number;
  ar: string;
  translit: string;
  /** Traduction courante. */
  fr: string;
  /** Ce que le nom dit précisément. */
  sens: string;
  /** Racine trilitère, quand elle existe — sert à lier au module Arabe. */
  racine: string | null;
}

export const NOMS: NomAllah[] = [
  { n: 1, ar: 'ٱلرَّحْمَٰن', translit: 'Ar-Raḥmân', fr: 'Le Tout-Miséricordieux', sens: "Une miséricorde immense qui embrasse toute la création, croyants et non-croyants, dans cette vie.", racine: 'رحم' },
  { n: 2, ar: 'ٱلرَّحِيم', translit: 'Ar-Raḥîm', fr: 'Le Très-Miséricordieux', sens: "Une miséricorde continue, réservée aux croyants dans l'au-delà.", racine: 'رحم' },
  { n: 3, ar: 'ٱلْمَلِك', translit: 'Al-Malik', fr: 'Le Souverain', sens: "Le Roi dont l'autorité ne dépend de personne. C'est le nom qui donne le sien à cette application.", racine: 'ملك' },
  { n: 4, ar: 'ٱلْقُدُّوس', translit: 'Al-Quddûs', fr: 'Le Très-Saint', sens: "Pur de tout défaut, de tout manque, de toute ressemblance avec le créé.", racine: 'قدس' },
  { n: 5, ar: 'ٱلسَّلَام', translit: 'As-Salâm', fr: 'La Paix', sens: "Exempt de toute imperfection, et source de la sécurité de Ses serviteurs.", racine: 'سلم' },
  { n: 6, ar: 'ٱلْمُؤْمِن', translit: "Al-Mu'min", fr: 'Celui qui donne la sécurité', sens: "Il rend Ses serviteurs sûrs, et confirme la véracité de Ses messagers.", racine: 'أمن' },
  { n: 7, ar: 'ٱلْمُهَيْمِن', translit: 'Al-Muhaymin', fr: 'Le Vigilant', sens: "Rien ne Lui échappe : Il veille sur toute chose et la préserve.", racine: null },
  { n: 8, ar: 'ٱلْعَزِيز', translit: "Al-'Azîz", fr: 'Le Tout-Puissant', sens: "Une puissance que rien n'atteint et que rien ne domine.", racine: 'عزز' },
  { n: 9, ar: 'ٱلْجَبَّار', translit: 'Al-Jabbâr', fr: 'Celui qui restaure', sens: "Il remet droit ce qui est brisé — la racine dit « réparer un os » — et Sa volonté s'impose.", racine: 'جبر' },
  { n: 10, ar: 'ٱلْمُتَكَبِّر', translit: 'Al-Mutakabbir', fr: 'Le Superbe', sens: "La grandeur ne Lui est pas disputée. Chez l'homme, cette même racine nomme l'orgueil.", racine: 'كبر' },
  { n: 11, ar: 'ٱلْخَالِق', translit: 'Al-Khâliq', fr: 'Le Créateur', sens: "Il fait exister selon une mesure, à partir de rien.", racine: 'خلق' },
  { n: 12, ar: 'ٱلْبَارِئ', translit: "Al-Bâri'", fr: "Celui qui donne l'existence", sens: "Il tire les êtres du néant, distincts et sans défaut.", racine: 'برأ' },
  { n: 13, ar: 'ٱلْمُصَوِّر', translit: 'Al-Muṣawwir', fr: 'Celui qui façonne les formes', sens: "Il donne à chaque créature sa forme propre, unique.", racine: 'صور' },
  { n: 14, ar: 'ٱلْغَفَّار', translit: 'Al-Ghaffâr', fr: 'Le Grand Pardonneur', sens: "Il recouvre les fautes, encore et encore — la racine veut dire « couvrir ».", racine: 'غفر' },
  { n: 15, ar: 'ٱلْقَهَّار', translit: 'Al-Qahhâr', fr: 'Le Dominateur suprême', sens: "Tout se soumet à Lui ; rien ne Lui résiste.", racine: 'قهر' },
  { n: 16, ar: 'ٱلْوَهَّاب', translit: 'Al-Wahhâb', fr: 'Le Grand Donateur', sens: "Il donne sans compter et sans rien attendre en retour.", racine: 'وهب' },
  { n: 17, ar: 'ٱلرَّزَّاق', translit: 'Ar-Razzâq', fr: 'Le Pourvoyeur', sens: "Il accorde toute subsistance : nourriture, savoir, santé, enfants.", racine: 'رزق' },
  { n: 18, ar: 'ٱلْفَتَّاح', translit: 'Al-Fattâḥ', fr: 'Celui qui ouvre', sens: "Il ouvre les portes fermées, les cœurs et les issues — et Il tranche entre les hommes.", racine: 'فتح' },
  { n: 19, ar: 'ٱلْعَلِيم', translit: "Al-'Alîm", fr: "L'Omniscient", sens: "Sa science embrasse tout : le visible, le caché, le passé et l'à-venir.", racine: 'علم' },
  { n: 20, ar: 'ٱلْقَابِض', translit: 'Al-Qâbiḍ', fr: 'Celui qui restreint', sens: "Il retient la subsistance ou l'âme, selon Sa sagesse.", racine: 'قبض' },
  { n: 21, ar: 'ٱلْبَاسِط', translit: 'Al-Bâsiṭ', fr: 'Celui qui étend', sens: "Il élargit la subsistance et dilate les cœurs.", racine: 'بسط' },
  { n: 22, ar: 'ٱلْخَافِض', translit: 'Al-Khâfiḍ', fr: 'Celui qui abaisse', sens: "Il rabaisse les orgueilleux et les injustes.", racine: 'خفض' },
  { n: 23, ar: 'ٱلرَّافِع', translit: "Ar-Râfi'", fr: 'Celui qui élève', sens: "Il élève qui Il veut, en rang et en dignité.", racine: 'رفع' },
  { n: 24, ar: 'ٱلْمُعِزّ', translit: "Al-Mu'izz", fr: 'Celui qui honore', sens: "Il donne la puissance et la dignité à qui Il veut.", racine: 'عزز' },
  { n: 25, ar: 'ٱلْمُذِلّ', translit: 'Al-Mudhill', fr: 'Celui qui humilie', sens: "Il ôte la puissance à qui Il veut.", racine: 'ذلل' },
  { n: 26, ar: 'ٱلسَّمِيع', translit: "As-Samî'", fr: "L'Audient", sens: "Il entend tout, jusqu'à la parole intérieure.", racine: 'سمع' },
  { n: 27, ar: 'ٱلْبَصِير', translit: 'Al-Baṣîr', fr: 'Le Clairvoyant', sens: "Rien n'échappe à Son regard, si petit soit-il.", racine: 'بصر' },
  { n: 28, ar: 'ٱلْحَكَم', translit: 'Al-Ḥakam', fr: 'Le Juge', sens: "Son jugement est sans appel et sans erreur.", racine: 'حكم' },
  { n: 29, ar: 'ٱلْعَدْل', translit: "Al-'Adl", fr: 'Le Juste', sens: "Justice absolue : Il ne lèse personne, fût-ce du poids d'un atome.", racine: 'عدل' },
  { n: 30, ar: 'ٱللَّطِيف', translit: 'Al-Laṭîf', fr: 'Le Subtil et Bienveillant', sens: "Sa douceur atteint Ses serviteurs par des voies qu'ils ne soupçonnent pas.", racine: 'لطف' },
  { n: 31, ar: 'ٱلْخَبِير', translit: 'Al-Khabîr', fr: 'Le Parfaitement Informé', sens: "Il connaît le dessous des choses, pas seulement leur apparence.", racine: 'خبر' },
  { n: 32, ar: 'ٱلْحَلِيم', translit: 'Al-Ḥalîm', fr: "L'Indulgent", sens: "Il ne se hâte pas de punir, malgré Sa capacité à le faire.", racine: 'حلم' },
  { n: 33, ar: 'ٱلْعَظِيم', translit: "Al-'Aẓîm", fr: "L'Immense", sens: "Une grandeur qui dépasse toute mesure. Tu le dis à chaque inclinaison.", racine: 'عظم' },
  { n: 34, ar: 'ٱلْغَفُور', translit: 'Al-Ghafûr', fr: 'Le Très-Pardonnant', sens: "Son pardon recouvre les fautes, si nombreuses soient-elles.", racine: 'غفر' },
  { n: 35, ar: 'ٱلشَّكُور', translit: 'Ash-Shakûr', fr: 'Le Reconnaissant', sens: "Il récompense abondamment le peu qu'on fait pour Lui.", racine: 'شكر' },
  { n: 36, ar: 'ٱلْعَلِيّ', translit: "Al-'Aliyy", fr: 'Le Très-Haut', sens: "Élevé au-dessus de toute chose, en essence comme en rang.", racine: 'علو' },
  { n: 37, ar: 'ٱلْكَبِير', translit: 'Al-Kabîr', fr: 'Le Grand', sens: "Plus grand que tout ce que l'on peut concevoir. « Allâhu Akbar ».", racine: 'كبر' },
  { n: 38, ar: 'ٱلْحَفِيظ', translit: 'Al-Ḥafîẓ', fr: 'Le Gardien', sens: "Il préserve Ses créatures et tient le compte de leurs actes.", racine: 'حفظ' },
  { n: 39, ar: 'ٱلْمُقِيت', translit: 'Al-Muqît', fr: 'Le Nourricier', sens: "Il donne à chacun sa part, et veille sur toute chose.", racine: 'قوت' },
  { n: 40, ar: 'ٱلْحَسِيب', translit: 'Al-Ḥasîb', fr: 'Celui qui tient compte', sens: "Il demandera des comptes — et Il suffit à Ses serviteurs.", racine: 'حسب' },
  { n: 41, ar: 'ٱلْجَلِيل', translit: 'Al-Jalîl', fr: 'Le Majestueux', sens: "Une majesté qui impose le respect et le recueillement.", racine: 'جلل' },
  { n: 42, ar: 'ٱلْكَرِيم', translit: 'Al-Karîm', fr: 'Le Généreux', sens: "Il donne avant qu'on demande, et pardonne quand Il pourrait punir.", racine: 'كرم' },
  { n: 43, ar: 'ٱلرَّقِيب', translit: 'Ar-Raqîb', fr: "L'Observateur", sens: "Il surveille toute chose sans discontinuer.", racine: 'رقب' },
  { n: 44, ar: 'ٱلْمُجِيب', translit: 'Al-Mujîb', fr: 'Celui qui exauce', sens: "Il répond à celui qui L'invoque, à Sa manière et à Son heure.", racine: 'جوب' },
  { n: 45, ar: 'ٱلْوَاسِع', translit: "Al-Wâsi'", fr: "L'Immense en dons", sens: "Sa science, Sa miséricorde et Ses dons n'ont pas de limite.", racine: 'وسع' },
  { n: 46, ar: 'ٱلْحَكِيم', translit: 'Al-Ḥakîm', fr: 'Le Sage', sens: "Il place chaque chose exactement où elle doit être.", racine: 'حكم' },
  { n: 47, ar: 'ٱلْوَدُود', translit: 'Al-Wadûd', fr: 'Le Bien-Aimant', sens: "Il aime Ses serviteurs vertueux, et se fait aimer d'eux.", racine: 'ودد' },
  { n: 48, ar: 'ٱلْمَجِيد', translit: 'Al-Majîd', fr: 'Le Glorieux', sens: "Noblesse et gloire réunies, sans rien devoir à personne.", racine: 'مجد' },
  { n: 49, ar: 'ٱلْبَاعِث', translit: "Al-Bâ'ith", fr: 'Celui qui ressuscite', sens: "Il fera sortir les morts de leurs tombes, et envoie les prophètes.", racine: 'بعث' },
  { n: 50, ar: 'ٱلشَّهِيد', translit: 'Ash-Shahîd', fr: 'Le Témoin', sens: "Il est présent à toute chose et en atteste.", racine: 'شهد' },
  { n: 51, ar: 'ٱلْحَقّ', translit: 'Al-Ḥaqq', fr: 'La Vérité', sens: "Le seul réel absolu ; tout le reste n'existe que par Lui.", racine: 'حقق' },
  { n: 52, ar: 'ٱلْوَكِيل', translit: 'Al-Wakîl', fr: 'Le Garant', sens: "Celui à qui l'on confie ses affaires. « Hasbunâ-Llâhu wa ni'ma-l-wakîl ».", racine: 'وكل' },
  { n: 53, ar: 'ٱلْقَوِيّ', translit: 'Al-Qawiyy', fr: 'Le Fort', sens: "Une force parfaite, que rien n'épuise.", racine: 'قوي' },
  { n: 54, ar: 'ٱلْمَتِين', translit: 'Al-Matîn', fr: 'Le Ferme', sens: "Une solidité inébranlable.", racine: 'متن' },
  { n: 55, ar: 'ٱلْوَلِيّ', translit: 'Al-Waliyy', fr: 'Le Protecteur', sens: "L'allié proche, qui prend en charge les affaires de Ses serviteurs.", racine: 'ولي' },
  { n: 56, ar: 'ٱلْحَمِيد', translit: 'Al-Ḥamîd', fr: 'Le Digne de louange', sens: "Loué pour ce qu'Il est, avant même ce qu'Il donne.", racine: 'حمد' },
  { n: 57, ar: 'ٱلْمُحْصِي', translit: 'Al-Muḥṣî', fr: 'Celui qui dénombre', sens: "Il tient le compte exact de toute chose, jusqu'au dernier détail.", racine: 'حصي' },
  { n: 58, ar: 'ٱلْمُبْدِئ', translit: "Al-Mubdi'", fr: 'Celui qui commence', sens: "Il initie la création, sans modèle antérieur.", racine: 'بدأ' },
  { n: 59, ar: 'ٱلْمُعِيد', translit: "Al-Mu'îd", fr: 'Celui qui recommence', sens: "Il refera la création après sa disparition.", racine: 'عود' },
  { n: 60, ar: 'ٱلْمُحْيِي', translit: 'Al-Muḥyî', fr: 'Celui qui donne la vie', sens: "Il fait vivre les corps et les cœurs.", racine: 'حيي' },
  { n: 61, ar: 'ٱلْمُمِيت', translit: 'Al-Mumît', fr: 'Celui qui donne la mort', sens: "Nul ne meurt que par Son décret et à Son terme.", racine: 'موت' },
  { n: 62, ar: 'ٱلْحَيّ', translit: 'Al-Ḥayy', fr: 'Le Vivant', sens: "Une vie parfaite, sans début ni fin.", racine: 'حيي' },
  { n: 63, ar: 'ٱلْقَيُّوم', translit: 'Al-Qayyûm', fr: 'Le Subsistant par Soi', sens: "Il subsiste par Lui-même et fait subsister tout le reste. Verset du Trône.", racine: 'قوم' },
  { n: 64, ar: 'ٱلْوَاجِد', translit: 'Al-Wâjid', fr: 'Celui qui trouve', sens: "Rien ne Lui manque, rien ne Lui échappe.", racine: 'وجد' },
  { n: 65, ar: 'ٱلْمَاجِد', translit: 'Al-Mâjid', fr: 'Le Noble', sens: "Gloire et générosité réunies.", racine: 'مجد' },
  { n: 66, ar: 'ٱلْوَاحِد', translit: 'Al-Wâḥid', fr: "L'Unique", sens: "Un seul, sans second.", racine: 'وحد' },
  { n: 67, ar: 'ٱلْأَحَد', translit: 'Al-Aḥad', fr: "L'Un", sens: "Une unicité indivisible et sans comparaison. « Qul huwa-Llâhu Aḥad ».", racine: 'أحد' },
  { n: 68, ar: 'ٱلصَّمَد', translit: 'Aṣ-Ṣamad', fr: 'Le Soutien universel', sens: "Celui vers qui tout se tourne dans le besoin, et qui n'a besoin de rien.", racine: 'صمد' },
  { n: 69, ar: 'ٱلْقَادِر', translit: 'Al-Qâdir', fr: 'Le Capable', sens: "Rien n'excède Son pouvoir.", racine: 'قدر' },
  { n: 70, ar: 'ٱلْمُقْتَدِر', translit: 'Al-Muqtadir', fr: 'Le Tout-Puissant déterminant', sens: "Sa puissance s'exerce effectivement sur toute chose.", racine: 'قدر' },
  { n: 71, ar: 'ٱلْمُقَدِّم', translit: 'Al-Muqaddim', fr: 'Celui qui avance', sens: "Il place devant qui Il veut.", racine: 'قدم' },
  { n: 72, ar: 'ٱلْمُؤَخِّر', translit: "Al-Mu'akhkhir", fr: 'Celui qui retarde', sens: "Il place derrière qui Il veut, ou ajourne selon Sa sagesse.", racine: 'أخر' },
  { n: 73, ar: 'ٱلْأَوَّل', translit: 'Al-Awwal', fr: 'Le Premier', sens: "Rien ne Le précède.", racine: 'أول' },
  { n: 74, ar: 'ٱلْآخِر', translit: 'Al-Âkhir', fr: 'Le Dernier', sens: "Rien ne Lui succède. Ce nom répond au précédent.", racine: 'أخر' },
  { n: 75, ar: 'ٱلظَّاهِر', translit: 'Aẓ-Ẓâhir', fr: "L'Apparent", sens: "Manifeste par Ses signes, au point que rien n'est plus évident.", racine: 'ظهر' },
  { n: 76, ar: 'ٱلْبَاطِن', translit: 'Al-Bâṭin', fr: 'Le Caché', sens: "Sa réalité échappe aux sens et à l'imagination.", racine: 'بطن' },
  { n: 77, ar: 'ٱلْوَالِي', translit: 'Al-Wâlî', fr: 'Le Maître qui gouverne', sens: "Il administre la création par Son commandement.", racine: 'ولي' },
  { n: 78, ar: 'ٱلْمُتَعَالِي', translit: "Al-Muta'âlî", fr: 'Le Sublime', sens: "Au-dessus de tout ce que les hommes Lui prêtent.", racine: 'علو' },
  { n: 79, ar: 'ٱلْبَرّ', translit: 'Al-Barr', fr: 'Le Bienfaisant', sens: "Sa bonté est immense envers Ses créatures.", racine: 'برر' },
  { n: 80, ar: 'ٱلتَّوَّاب', translit: 'At-Tawwâb', fr: 'Celui qui agrée le repentir', sens: "Il revient sans cesse vers celui qui revient vers Lui — même racine que « tawba ».", racine: 'توب' },
  { n: 81, ar: 'ٱلْمُنْتَقِم', translit: 'Al-Muntaqim', fr: 'Celui qui rétribue les injustes', sens: "Il fait justice aux opprimés contre ceux qui persistent dans l'injustice.", racine: 'نقم' },
  { n: 82, ar: 'ٱلْعَفُوّ', translit: "Al-'Afuww", fr: "Celui qui efface", sens: "Il n'efface pas seulement la peine : Il efface la trace de la faute. C'est plus que le pardon.", racine: 'عفو' },
  { n: 83, ar: 'ٱلرَّءُوف', translit: "Ar-Ra'ûf", fr: 'Le Très-Doux', sens: "Une compassion qui écarte le mal avant même qu'il n'arrive.", racine: 'رأف' },
  { n: 84, ar: 'مَالِكُ ٱلْمُلْك', translit: 'Mâlik al-Mulk', fr: 'Le Détenteur de la royauté', sens: "Il donne le pouvoir à qui Il veut et le retire à qui Il veut.", racine: 'ملك' },
  { n: 85, ar: 'ذُو ٱلْجَلَالِ وَٱلْإِكْرَام', translit: "Dhû-l-Jalâli wa-l-Ikrâm", fr: 'Le Détenteur de la majesté et de la générosité', sens: "Majesté qui inspire la crainte, générosité qui inspire l'amour. Tu le dis après chaque prière.", racine: 'جلل' },
  { n: 86, ar: 'ٱلْمُقْسِط', translit: 'Al-Muqsiṭ', fr: "L'Équitable", sens: "Il rend à chacun son dû avec une justice parfaite.", racine: 'قسط' },
  { n: 87, ar: 'ٱلْجَامِع', translit: "Al-Jâmi'", fr: 'Celui qui rassemble', sens: "Il réunira les hommes au Jour du rassemblement.", racine: 'جمع' },
  { n: 88, ar: 'ٱلْغَنِيّ', translit: 'Al-Ghaniyy', fr: 'Celui qui se suffit', sens: "Il n'a besoin de rien ni de personne ; tout a besoin de Lui.", racine: 'غني' },
  { n: 89, ar: 'ٱلْمُغْنِي', translit: 'Al-Mughnî', fr: 'Celui qui enrichit', sens: "Il affranchit du besoin qui Il veut.", racine: 'غني' },
  { n: 90, ar: 'ٱلْمَانِع', translit: "Al-Mâni'", fr: 'Celui qui préserve', sens: "Il empêche ce qui nuit d'atteindre Ses serviteurs.", racine: 'منع' },
  { n: 91, ar: 'ٱلضَّارّ', translit: 'Aḍ-Ḍârr', fr: 'Celui qui peut nuire', sens: "Aucun mal n'atteint personne sans Sa permission — ce qui délivre de la crainte des créatures.", racine: 'ضرر' },
  { n: 92, ar: 'ٱلنَّافِع', translit: "An-Nâfi'", fr: 'Celui qui profite', sens: "Tout bien vient de Lui seul.", racine: 'نفع' },
  { n: 93, ar: 'ٱلنُّور', translit: 'An-Nûr', fr: 'La Lumière', sens: "Il éclaire les cieux, la terre et les cœurs. Sourate An-Nûr, verset 35.", racine: 'نور' },
  { n: 94, ar: 'ٱلْهَادِي', translit: 'Al-Hâdî', fr: 'Le Guide', sens: "Nul ne trouve la voie s'Il ne l'y conduit. « Ihdinâ-ṣ-ṣirâṭa-l-mustaqîm ».", racine: 'هدي' },
  { n: 95, ar: 'ٱلْبَدِيع', translit: "Al-Badî'", fr: 'Le Novateur', sens: "Il crée sans modèle préalable, l'inédit absolu.", racine: 'بدع' },
  { n: 96, ar: 'ٱلْبَاقِي', translit: 'Al-Bâqî', fr: 'Le Permanent', sens: "Il demeure quand tout disparaît.", racine: 'بقي' },
  { n: 97, ar: 'ٱلْوَارِث', translit: 'Al-Wârith', fr: "L'Héritier", sens: "Tout Lui revient après la disparition des créatures.", racine: 'ورث' },
  { n: 98, ar: 'ٱلرَّشِيد', translit: 'Ar-Rashîd', fr: 'Celui qui mène à la droiture', sens: "Il conduit à ce qui est juste, et Sa conduite du monde est parfaite.", racine: 'رشد' },
  { n: 99, ar: 'ٱلصَّبُور', translit: 'Aṣ-Ṣabûr', fr: 'Le Patient', sens: "Il ne se hâte pas, malgré la désobéissance de Ses serviteurs.", racine: 'صبر' },
];

/** Le hadith qui fonde la mémorisation de ces noms. */
export const HADITH_FONDATEUR = {
  texte:
    "Allah a quatre-vingt-dix-neuf noms, cent moins un. Quiconque les dénombre entre au Paradis.",
  source: 'Sahih al-Bukhari, Sahih Muslim',
  precision:
    "« Dénombrer » (aḥsâ) ne veut pas dire réciter par cœur : les savants l'entendent comme les connaître, en comprendre le sens, et agir en conséquence.",
};

export function getNom(n: number): NomAllah | undefined {
  return NOMS.find((x) => x.n === n);
}

/** Noms bâtis sur une même racine — pour les apprendre par familles. */
export function nomsDeLaRacine(racine: string): NomAllah[] {
  return NOMS.filter((n) => n.racine === racine);
}
