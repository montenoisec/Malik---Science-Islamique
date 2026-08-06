/**
 * Nuances de la prière selon les écoles juridiques.
 *
 * PARTI PRIS, à respecter si ce fichier est modifié.
 *
 * Ce module est **descriptif**, jamais prescriptif. Il expose ce que chaque
 * école enseigne, sans dire laquelle a raison — ce n'est ni le rôle d'une
 * application, ni celui de son auteur. Les quatre écoles sunnites sont
 * reconnues comme valides entre elles depuis plus de mille ans ; leurs
 * divergences portent sur des détails de pratique, jamais sur les fondements.
 *
 * L'utilité de ce module est précise : quand on voit quelqu'un prier
 * autrement, comprendre pourquoi plutôt que se demander qui se trompe.
 *
 * Les positions rapportées sont les avis les plus répandus (mashhûr) de chaque
 * école. Chacune connaît des avis internes divergents, que ce résumé ne peut
 * pas restituer.
 */

export type Ecole = 'hanafite' | 'malikite' | 'shafiite' | 'hanbalite';

export const ECOLES: { cle: Ecole; nom: string; fondateur: string; aire: string }[] = [
  {
    cle: 'hanafite',
    nom: 'Hanafite',
    fondateur: 'Abû Hanîfa (m. 150 H.)',
    aire: 'Turquie, Balkans, Asie centrale, sous-continent indien',
  },
  {
    cle: 'malikite',
    nom: 'Malikite',
    fondateur: 'Mâlik ibn Anas (m. 179 H.)',
    aire: 'Maghreb, Afrique de l’Ouest — l’école la plus répandue chez les musulmans de France',
  },
  {
    cle: 'shafiite',
    nom: 'Shâfi‘ite',
    fondateur: 'Ash-Shâfi‘î (m. 204 H.)',
    aire: 'Égypte, Levant, Afrique de l’Est, Asie du Sud-Est',
  },
  {
    cle: 'hanbalite',
    nom: 'Hanbalite',
    fondateur: 'Ahmad ibn Hanbal (m. 241 H.)',
    aire: 'Péninsule arabique',
  },
];

export type Rubrique = 'posture' | 'recitation' | 'deroulement' | 'purete' | 'horaires';

export const RUBRIQUES: { cle: Rubrique; nom: string; icone: string }[] = [
  { cle: 'posture', nom: 'Postures et gestes', icone: '⌖' },
  { cle: 'recitation', nom: 'Ce qu’on récite', icone: '❁' },
  { cle: 'deroulement', nom: 'Déroulement', icone: '↻' },
  { cle: 'purete', nom: 'Ablutions', icone: '◇' },
  { cle: 'horaires', nom: 'Horaires', icone: '☀' },
];

export interface Divergence {
  id: string;
  rubrique: Rubrique;
  question: string;
  /** Pourquoi cette différence existe — ce qui l'explique dans les sources. */
  origine: string;
  positions: Record<Ecole, string>;
  /** Ce que ça change concrètement quand on prie derrière quelqu'un. */
  enPratique?: string;
}

export const DIVERGENCES: Divergence[] = [
  // ----------------------------------------------------------------- posture
  {
    id: 'mains',
    rubrique: 'posture',
    question: 'Où placer les mains debout ?',
    origine:
      "Plusieurs hadiths décrivent la position des mains sans toujours préciser la hauteur, et un rapport de l'école malikite privilégie les bras le long du corps dans la prière obligatoire.",
    positions: {
      hanafite: 'Sous le nombril pour les hommes ; sur la poitrine pour les femmes.',
      malikite:
        'Bras le long du corps (sadl) dans la prière obligatoire, selon l’avis le plus répandu — les mains croisées (qabd) sont aussi rapportées et pratiquées.',
      shafiite: 'Sous la poitrine, au-dessus du nombril, légèrement vers la gauche.',
      hanbalite: 'Sous le nombril.',
    },
    enPratique:
      'C’est la différence la plus visible en mosquée. Voir quelqu’un prier bras le long du corps n’a rien d’anormal : c’est l’avis malikite classique.',
  },
  {
    id: 'lever-mains',
    rubrique: 'posture',
    question: 'Quand lever les mains ?',
    origine:
      "Ibn ‘Umar rapporte que le Prophète ﷺ levait les mains en plusieurs endroits ; Ibn Mas‘ûd rapporte qu'il ne les levait qu'à l'ouverture.",
    positions: {
      hanafite: 'Uniquement au takbîr d’ouverture.',
      malikite: 'Uniquement au takbîr d’ouverture, selon l’avis répandu.',
      shafiite:
        'Quatre fois : à l’ouverture, en s’inclinant, en se relevant de l’inclinaison, et en se levant après le premier tashahhud.',
      hanbalite: 'À l’ouverture, en s’inclinant, et en se relevant de l’inclinaison.',
    },
  },
  {
    id: 'assise',
    rubrique: 'posture',
    question: 'Comment s’asseoir au dernier tashahhud ?',
    origine:
      "Deux postures sont décrites dans les hadiths : iftirâsh (assis sur le pied gauche replié) et tawarruk (hanche au sol, pied gauche passé sous la jambe droite).",
    positions: {
      hanafite: 'Iftirâsh dans les deux assises.',
      malikite: 'Tawarruk dans les deux assises.',
      shafiite: 'Iftirâsh à la première assise, tawarruk à la dernière.',
      hanbalite: 'Iftirâsh à la première assise, tawarruk à la dernière.',
    },
  },
  {
    id: 'doigt',
    rubrique: 'posture',
    question: 'Que fait l’index au tashahhud ?',
    origine:
      "Les hadiths mentionnent que le Prophète ﷺ pointait l'index ; ils divergent sur le mouvement.",
    positions: {
      hanafite: 'Levé à l’attestation d’unicité, puis reposé.',
      malikite: 'Mouvement latéral continu, de droite à gauche, pendant toute l’assise.',
      shafiite: 'Levé une seule fois, sans mouvement, à « illâ-Llâh ».',
      hanbalite: 'Levé à chaque mention du nom d’Allah, sans mouvement continu.',
    },
  },

  // -------------------------------------------------------------- récitation
  {
    id: 'basmala',
    rubrique: 'recitation',
    question: 'La basmala fait-elle partie de la Fâtiha ?',
    origine:
      "La question est de savoir si « Bismi-Llâh… » est le premier verset de la Fâtiha ou une séparation entre les sourates. Les copies anciennes et les hadiths sont lus différemment sur ce point.",
    positions: {
      hanafite: 'Récitée à voix basse, y compris dans les prières à voix haute.',
      malikite:
        'Non récitée dans la prière obligatoire, selon l’avis répandu — la Fâtiha commence à « Al-hamdu li-Llâh ».',
      shafiite:
        'C’est un verset de la Fâtiha : récitée à voix haute dans les prières à voix haute.',
      hanbalite: 'Récitée à voix basse.',
    },
    enPratique:
      'Si l’imam commence directement par « Al-hamdu li-Llâh », il suit vraisemblablement l’école malikite. S’il dit la basmala à voix haute, l’école shâfi‘ite.',
  },
  {
    id: 'amin',
    rubrique: 'recitation',
    question: 'Dit-on « âmîn » à voix haute ?',
    origine:
      "Des hadiths rapportent que les compagnons faisaient résonner la mosquée de leur « âmîn » ; d'autres rapports sont plus discrets.",
    positions: {
      hanafite: 'À voix basse.',
      malikite: 'À voix basse pour l’imam selon l’avis répandu ; l’assemblée le dit.',
      shafiite: 'À voix haute dans les prières à voix haute, imam et assemblée.',
      hanbalite: 'À voix haute dans les prières à voix haute.',
    },
  },
  {
    id: 'fatiha-derriere-imam',
    rubrique: 'recitation',
    question: 'Récite-t-on la Fâtiha derrière l’imam ?',
    origine:
      "Deux textes se rencontrent : « pas de prière sans la Fâtiha » et « celui qui a un imam, la récitation de l'imam est la sienne », auxquels s'ajoute l'ordre coranique d'écouter en silence.",
    positions: {
      hanafite:
        'Non, jamais : la récitation de l’imam vaut pour l’assemblée. Le fidèle écoute en silence.',
      malikite:
        'Non dans les prières à voix haute ; oui dans les prières à voix basse.',
      shafiite:
        'Oui, dans toutes les prières : c’est un pilier pour chacun, y compris derrière l’imam.',
      hanbalite:
        'Oui dans les prières à voix basse ; dans les prières à voix haute, on écoute et l’on récite pendant les silences de l’imam.',
    },
    enPratique:
      'C’est la divergence qui surprend le plus quand on change de mosquée : dans certaines, chacun récite ; dans d’autres, le silence est complet.',
  },

  // ------------------------------------------------------------- déroulement
  {
    id: 'qunut',
    rubrique: 'deroulement',
    question: 'Y a-t-il un qunût au fajr ?',
    origine:
      "Anas rapporte que le Prophète ﷺ fit le qunût au fajr ; d'autres rapports indiquent qu'il ne le fit qu'un temps, pour une circonstance donnée.",
    positions: {
      hanafite: 'Non — le qunût est propre au witr, et aux calamités.',
      malikite: 'Oui, recommandé au fajr, avant l’inclinaison.',
      shafiite: 'Oui, recommandé au fajr, après s’être relevé de l’inclinaison.',
      hanbalite: 'Non — seulement dans le witr et en cas de calamité.',
    },
  },
  {
    id: 'witr',
    rubrique: 'deroulement',
    question: 'Comment prier le witr ?',
    origine:
      "Le Prophète ﷺ a prié le witr de plusieurs manières : une unité, trois, cinq, sept ou neuf.",
    positions: {
      hanafite: 'Trois unités liées, un seul salut, obligatoire (wâjib).',
      malikite: 'Deux unités, salut, puis une unité seule. Fortement recommandé.',
      shafiite: 'De une à onze unités ; une seule unité suffit. Fortement recommandé.',
      hanbalite: 'Une unité, ou trois. Fortement recommandé.',
    },
  },
  {
    id: 'tarawih',
    rubrique: 'deroulement',
    question: 'Combien d’unités pour les tarâwîh ?',
    origine:
      "‘Â'isha décrit onze unités ; la pratique établie sous ‘Umar et suivie ensuite à La Mecque et Médine fut de vingt.",
    positions: {
      hanafite: 'Vingt unités.',
      malikite: 'Vingt unités (trente-six dans une pratique médinoise ancienne).',
      shafiite: 'Vingt unités.',
      hanbalite: 'Vingt unités.',
    },
    enPratique:
      'Les quatre écoles retiennent vingt. La pratique de huit unités, courante aujourd’hui dans certaines mosquées, s’appuie sur le hadith de ‘Â’isha. Les deux se rencontrent en France.',
  },

  // ------------------------------------------------------------------ pureté
  {
    id: 'toucher',
    rubrique: 'purete',
    question: 'Toucher une personne du sexe opposé rompt-il les ablutions ?',
    origine:
      "Le verset parle de « toucher les femmes » (4:43), que certains lisent au sens propre et d'autres comme un euphémisme pour les rapports.",
    positions: {
      hanafite: 'Non, le simple contact ne rompt pas les ablutions.',
      malikite: 'Oui, si le contact s’accompagne de désir.',
      shafiite: 'Oui, tout contact direct de peau avec une personne non-mahram.',
      hanbalite: 'Oui, si le contact s’accompagne de désir.',
    },
    enPratique:
      'Concret en France : selon l’école, se serrer la main avant la prière oblige ou non à refaire ses ablutions.',
  },
  {
    id: 'chameau',
    rubrique: 'purete',
    question: 'Manger de la viande de chameau rompt-il les ablutions ?',
    origine:
      "Un hadith de Muslim ordonne de refaire les ablutions après avoir mangé de la viande de chameau ; les autres écoles le lisent comme abrogé ou recommandé.",
    positions: {
      hanafite: 'Non.',
      malikite: 'Non.',
      shafiite: 'Non.',
      hanbalite: 'Oui.',
    },
  },

  // ---------------------------------------------------------------- horaires
  {
    id: 'asr',
    rubrique: 'horaires',
    question: 'Quand commence la prière du ‘asr ?',
    origine:
      "Les hadiths sur les horaires décrivent l'ombre d'un objet ; la mesure retenue diffère.",
    positions: {
      hanafite:
        'Quand l’ombre d’un objet atteint deux fois sa hauteur (en plus de l’ombre de midi).',
      malikite: 'Quand l’ombre atteint une fois la hauteur de l’objet.',
      shafiite: 'Quand l’ombre atteint une fois la hauteur de l’objet.',
      hanbalite: 'Quand l’ombre atteint une fois la hauteur de l’objet.',
    },
    enPratique:
      'C’est pourquoi les applications d’horaires proposent un réglage « hanafite » : le ‘asr y tombe nettement plus tard.',
  },
];

// ---------------------------------------------------------------------------

export const CADRE_ECOLES = {
  titre: 'Comment lire ce tableau',
  paragraphes: [
    "Ces quatre écoles ne sont pas quatre religions ni quatre sectes : ce sont quatre méthodes d'interprétation des mêmes textes, élaborées aux deux premiers siècles de l'islam. Elles se reconnaissent mutuellement comme valides depuis plus de mille ans.",
    "Les divergences ci-dessous portent sur des détails de forme. Sur les fondements — le nombre de prières, leurs moments, leurs piliers — il n'y a pas de divergence.",
    "Malik décrit, il ne tranche pas. Pour ta pratique, le plus simple est de suivre l'école majoritaire de ta mosquée, ou de demander à une personne de science. En France, c'est le plus souvent l'école malikite.",
    "Prier derrière un imam d'une autre école que la sienne est valide selon les quatre écoles. Une divergence n'est pas une erreur.",
  ],
  autresCourants:
    "D'autres traditions juridiques existent — ja‘farite, zaydite, ibadite — avec leurs propres règles de prière. Elles ne figurent pas ici : les résumer en quelques lignes les trahirait plus que cela ne t'aiderait.",
};

export function divergencesDe(rubrique: Rubrique): Divergence[] {
  return DIVERGENCES.filter((d) => d.rubrique === rubrique);
}
