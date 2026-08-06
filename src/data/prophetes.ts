/**
 * Les prophètes nommés dans le Coran.
 *
 * Vingt-cinq sont nommés explicitement, sur un nombre bien plus grand : « Il
 * en est dont Nous t'avons raconté l'histoire, et d'autres dont Nous ne t'avons
 * pas parlé » (Coran 40:78).
 *
 * Règle suivie ici : le récit s'appuie sur le Coran, et sur les hadiths
 * authentiques quand ils précisent. Ce qui provient des isrâ'îliyyât — les
 * récits transmis des traditions juive et chrétienne, dont l'islam ne garantit
 * ni la véracité ni la fausseté — est signalé comme tel, jamais raconté comme
 * s'il venait du Coran. C'est là que la plupart des recueils populaires
 * dérapent.
 */

export interface Prophete {
  id: string;
  /** Nom arabe. */
  ar: string;
  /** Nom transcrit. */
  nom: string;
  /** Équivalent biblique connu en français, quand il existe. */
  nomFr: string | null;
  /** Deux ou trois phrases : de quoi savoir qui c'est. */
  resume: string;
  /** Le récit, tel que le Coran le donne. */
  recit: string[];
  /** Sourates et versets principaux. */
  references: string[];
  /** Ce que l'histoire enseigne. */
  lecon: string;
  /** Est-il aussi messager (rasûl), porteur d'une Loi ? */
  messager: boolean;
  /** Précisions sur ce qui relève des isrâ'îliyyât ou d'une confusion courante. */
  precision?: string;
  /** Sourate qui porte son nom, le cas échéant. */
  sourateEponyme?: number;
}

export const PROPHETES: Prophete[] = [
  {
    id: 'adam',
    ar: 'آدَم',
    nom: 'Âdam',
    nomFr: 'Adam',
    messager: false,
    resume:
      "Le premier homme et le premier prophète. Créé de terre, honoré par la prosternation des anges, éprouvé par l'oubli, puis pardonné.",
    recit: [
      "Allah annonce aux anges qu'Il va établir sur terre un lieutenant (khalîfa). Les anges s'interrogent : « Vas-Tu y désigner qui y sèmera la corruption ? » Allah répond : « Je sais ce que vous ne savez pas. »",
      "Il enseigne à Âdam les noms de toutes choses, puis met les anges au défi de les énoncer : ils ne le peuvent pas. C'est le savoir qui fonde la dignité de l'homme.",
      "Allah ordonne aux anges de se prosterner devant Âdam. Tous obéissent, sauf Iblîs — un djinn — qui refuse par orgueil : « Je suis meilleur que lui : Tu m'as créé de feu, et lui d'argile. » Il est banni, et demande un répit pour égarer les hommes.",
      "Âdam et son épouse habitent le Jardin, avec un seul interdit : un arbre. Iblîs les trompe. Ils en mangent, prennent conscience de leur nudité, et sont établis sur terre.",
      "Âdam reçoit alors de son Seigneur des paroles, et se repent : « Notre Seigneur, nous nous sommes fait du tort à nous-mêmes. » Son repentir est agréé.",
    ],
    references: ['2:30-38', '7:11-25', '15:26-44', '20:115-123'],
    lecon:
      "La faute d'Âdam n'est pas ce qui le définit : c'est son repentir. Face à la même épreuve, Iblîs a justifié son refus, Âdam a reconnu son tort. Toute la différence est là.",
    precision:
      "Le Coran ne nomme jamais le fruit, ni ne dit que Hawwâ' (Ève) aurait entraîné Âdam : le texte les tient conjointement responsables, et attribue la tromperie à Iblîs. L'idée d'une faute féminine originelle vient d'ailleurs.",
  },
  {
    id: 'idris',
    ar: 'إِدْرِيس',
    nom: 'Idrîs',
    nomFr: 'Hénoch',
    messager: false,
    resume:
      "Cité deux fois seulement, décrit comme véridique, prophète, et élevé par Allah « à un rang sublime ».",
    recit: [
      "Le Coran dit de lui : « C'était un véridique, un prophète. Et Nous l'élevâmes à un haut rang. » (19:56-57)",
      "Il figure aussi parmi les endurants : « Et Ismâ‘îl, Idrîs et Dhû-l-Kifl, tous étaient du nombre des endurants. » (21:85)",
    ],
    references: ['19:56-57', '21:85'],
    lecon: "Le Coran ne dit presque rien de lui — et cela suffit. Le silence du texte est un enseignement.",
    precision:
      "Les nombreux récits sur Idrîs — premier à écrire, premier tailleur, son ascension — proviennent des isrâ'îliyyât. Ils ne sont ni à croire ni à démentir.",
  },
  {
    id: 'nuh',
    ar: 'نُوح',
    nom: 'Nûh',
    nomFr: 'Noé',
    messager: true,
    sourateEponyme: 71,
    resume:
      "Le premier messager envoyé à un peuple. Il appela pendant 950 ans, ne fut suivi que par un petit nombre, et fut sauvé par l'arche.",
    recit: [
      "Nûh appelle son peuple à n'adorer qu'Allah. Ils s'attachent à leurs idoles — Wadd, Suwâ‘, Yaghûth, Ya‘ûq, Nasr — et se bouchent les oreilles, se couvrent de leurs vêtements pour ne pas l'entendre.",
      "Il persévère « mille ans moins cinquante » : de nuit et de jour, en public et en secret. Il leur promet le pardon, la pluie, les biens et les enfants. Ils ne font que fuir.",
      "Allah lui ordonne de construire l'arche. Les notables se moquent de lui à mesure qu'il la bâtit. Il répond : « Si vous vous moquez de nous, nous nous moquerons de vous comme vous vous moquez. »",
      "Le déluge vient. Nûh appelle son fils, resté à l'écart : « Monte avec nous, ne sois pas des mécréants. » Le fils répond qu'il va se réfugier sur une montagne. La vague les sépare.",
      "Nûh implore : « Mon fils est de ma famille. » Allah répond : « Il n'est pas de ta famille : c'est un acte non vertueux. » Nûh demande alors pardon de sa demande.",
    ],
    references: ['7:59-64', '11:25-49', '23:23-30', '71:1-28'],
    lecon:
      "Neuf siècles et demi de prédication pour une poignée de croyants : le succès n'est pas la mesure de la fidélité. Et le lien du sang ne remplace pas la foi.",
  },
  {
    id: 'hud',
    ar: 'هُود',
    nom: 'Hûd',
    nomFr: null,
    messager: true,
    sourateEponyme: 11,
    resume:
      "Envoyé au peuple de ‘Âd, un peuple puissant et bâtisseur, détruit par un vent glacial après avoir démenti.",
    recit: [
      "‘Âd est un peuple d'une force physique remarquable, bâtisseur de « Iram aux colonnes », dont le Coran dit que rien de semblable ne fut créé dans les pays.",
      "Hûd leur reproche de bâtir des monuments par vanité, d'ériger des forteresses comme s'ils devaient être éternels, et de frapper en tyrans.",
      "Ils répondent : « Qui est plus fort que nous ? » Un vent mugissant, envoyé sept nuits et huit jours, les emporte comme des souches de palmiers creux.",
    ],
    references: ['7:65-72', '11:50-60', '26:123-140', '41:15-16', '89:6-8'],
    lecon:
      "La puissance matérielle donne l'illusion de l'invulnérabilité. « Qui est plus fort que nous ? » est la phrase qui précède la chute.",
  },
  {
    id: 'salih',
    ar: 'صَالِح',
    nom: 'Sâlih',
    nomFr: null,
    messager: true,
    resume:
      "Envoyé aux Thamûd, tailleurs de demeures dans la roche. Le signe fut une chamelle ; ils l'égorgèrent.",
    recit: [
      "Les Thamûd taillaient des maisons dans les montagnes. Ils demandent un signe à Sâlih.",
      "Allah leur envoie une chamelle : elle boit un jour, eux le lendemain. Sâlih les avertit de ne pas lui faire de mal.",
      "Les plus insolents d'entre eux l'égorgent. Trois jours de sursis, puis le Cri les saisit ; ils se retrouvent gisants dans leurs demeures.",
    ],
    references: ['7:73-79', '11:61-68', '26:141-159', '54:23-31', '91:11-15'],
    lecon:
      "Le crime fut commis par quelques-uns, la sanction frappa tous : ceux qui laissent faire sans s'opposer partagent la responsabilité.",
  },
  {
    id: 'ibrahim',
    ar: 'إِبْرَاهِيم',
    nom: 'Ibrâhîm',
    nomFr: 'Abraham',
    messager: true,
    sourateEponyme: 14,
    resume:
      "L'ami intime d'Allah (khalîl), père des prophètes. Il brisa les idoles, survécut au feu, bâtit la Kaaba, et accepta de sacrifier son fils.",
    recit: [
      "Jeune, il cherche son Seigneur. Il voit une étoile : « Voilà mon Seigneur. » Elle disparaît : « Je n'aime pas ce qui disparaît. » Puis la lune, puis le soleil. Quand le soleil se couche : « Je tourne mon visage vers Celui qui a créé les cieux et la terre. »",
      "Il affronte son père Âzar et son peuple, adorateurs d'idoles. Il brise les statues, sauf la plus grande, et laisse la hache à son cou. Interrogé, il répond : « C'est la plus grande qui l'a fait. Interrogez-les, si elles peuvent parler. »",
      "Condamné au bûcher, il est sauvé : « Ô feu, sois pour Ibrâhîm fraîcheur et paix. »",
      "Il émigre, et implore une descendance. Ismâ‘îl lui est donné dans sa vieillesse, puis Ishâq. Il installe Hâjar et l'enfant dans une vallée aride — la future Mecque — et invoque : « Fais que les cœurs de gens se penchent vers eux. »",
      "Éprouvé par la vision du sacrifice de son fils, il en parle à celui-ci, qui répond : « Ô mon père, fais ce qui t'est ordonné : tu me trouveras, si Allah le veut, parmi les endurants. » Au moment du geste, Allah le rachète par une immolation immense.",
      "Avec Ismâ‘îl, il élève les fondations de la Maison sacrée : « Notre Seigneur, accepte de nous. »",
    ],
    references: ['2:124-132', '6:74-83', '19:41-50', '21:51-70', '37:99-113'],
    lecon:
      "Ibrâhîm cherche par la raison, tranche par la foi, et obéit sans marchander. Le Coran l'appelle « une communauté à lui seul ».",
    precision:
      "Le Coran ne nomme pas le fils du sacrifice. La majorité des savants musulmans retiennent Ismâ‘îl, à partir du contexte du récit ; d'autres ont dit Ishâq. Le texte lui-même laisse ouvert.",
  },
  {
    id: 'lut',
    ar: 'لُوط',
    nom: 'Lût',
    nomFr: 'Loth',
    messager: true,
    resume:
      "Neveu d'Ibrâhîm, envoyé à un peuple qui commettait une turpitude inédite. Sauvé avec les siens, hormis sa femme.",
    recit: [
      "Lût appelle son peuple à cesser une turpitude « que nul n'a commise avant vous ». Ils le menacent d'expulsion.",
      "Les anges viennent chez lui sous forme d'hôtes. Le peuple accourt ; Lût, angoissé, dit : « Si seulement j'avais de la force contre vous, ou un appui solide ! »",
      "Les anges se dévoilent. La cité est renversée, sous une pluie de pierres. La femme de Lût, restée en arrière, subit le sort du peuple.",
    ],
    references: ['7:80-84', '11:77-83', '15:57-77', '26:160-175'],
    lecon:
      "Le lien conjugal ne sauve pas plus que le lien du sang : la femme de Lût et le fils de Nûh en sont les deux exemples que le Coran met en regard (66:10).",
  },
  {
    id: 'ismail',
    ar: 'إِسْمَاعِيل',
    nom: 'Ismâ‘îl',
    nomFr: 'Ismaël',
    messager: true,
    resume:
      "Fils aîné d'Ibrâhîm, « véridique en sa promesse ». Il aida son père à bâtir la Kaaba et accepta le sacrifice.",
    recit: [
      "Enfant, il est laissé avec sa mère Hâjar dans une vallée sans culture, près de la Maison sacrée.",
      "Adolescent, il répond à son père au sujet du sacrifice : « Fais ce qui t'est ordonné. »",
      "Adulte, il élève avec Ibrâhîm les fondations de la Kaaba.",
      "Le Coran le loue : « Il ordonnait à sa famille la prière et l'aumône, et il était agréé auprès de son Seigneur. »",
    ],
    references: ['2:125-129', '19:54-55', '37:101-107'],
    lecon:
      "La course de Hâjar entre Safâ et Marwa, à sa recherche d'eau pour lui, est devenue un rite du pèlerinage : le geste d'une mère désespérée est refait par des millions de croyants.",
  },
  {
    id: 'ishaq',
    ar: 'إِسْحَاق',
    nom: 'Ishâq',
    nomFr: 'Isaac',
    messager: false,
    resume:
      "Second fils d'Ibrâhîm, annoncé à ses parents âgés par les anges. Père de Ya‘qûb.",
    recit: [
      "Les anges annoncent sa naissance à Ibrâhîm et à son épouse, alors très âgés. Elle rit, s'étonne : « Malheur à moi ! Vais-je enfanter alors que je suis vieille ? »",
      "Les anges répondent : « T'étonnes-tu de l'ordre d'Allah ? »",
      "Ishâq et Ya‘qûb sont donnés à Ibrâhîm, et la prophétie établie dans sa descendance.",
    ],
    references: ['11:69-73', '19:49', '21:72', '37:112-113'],
    lecon: "Le rire d'incrédulité devient le nom d'un prophète : rien n'est hors de portée pour Allah.",
  },
  {
    id: 'yaqub',
    ar: 'يَعْقُوب',
    nom: 'Ya‘qûb',
    nomFr: 'Jacob',
    messager: false,
    resume:
      "Fils d'Ishâq, aussi appelé Isrâ'îl. Père de Yûsuf, modèle de la patience qui ne se plaint qu'à Allah.",
    recit: [
      "Ses fils lui reviennent avec la chemise de Yûsuf tachée d'un sang mensonger. Il répond : « Vos âmes vous ont suggéré quelque chose. Belle patience ! »",
      "Il perd la vue à force de chagrin, sans jamais désespérer : « Je ne me plains qu'à Allah de mon déchirement et de mon chagrin. »",
      "Il dit à ses fils : « Ne désespérez pas de la miséricorde d'Allah ; seuls les mécréants désespèrent. »",
      "La chemise de Yûsuf, ramenée d'Égypte, lui rend la vue.",
    ],
    references: ['12:4-18', '12:83-87', '12:93-98'],
    lecon:
      "« Belle patience » (sabrun jamîl) : endurer sans se plaindre aux créatures. Ya‘qûb pleure, mais ne s'adresse qu'à Allah.",
  },
  {
    id: 'yusuf',
    ar: 'يُوسُف',
    nom: 'Yûsuf',
    nomFr: 'Joseph',
    messager: false,
    sourateEponyme: 12,
    resume:
      "Sa vie occupe une sourate entière, « le plus beau des récits ». Jeté au puits par ses frères, esclave, calomnié, emprisonné, puis intendant d'Égypte — et il pardonna.",
    recit: [
      "Enfant, il voit en songe onze étoiles, le soleil et la lune se prosterner devant lui. Son père lui recommande de ne pas le raconter à ses frères.",
      "Jaloux, ceux-ci le jettent dans un puits et rapportent sa chemise ensanglantée. Une caravane le recueille et le vend en Égypte pour quelques dirhams.",
      "Chez le notable qui l'achète, l'épouse de celui-ci tente de le séduire et ferme les portes. Il refuse. Elle l'accuse ; sa chemise déchirée par-derrière prouve son innocence, mais il est tout de même emprisonné.",
      "En prison, il interprète les rêves de deux codétenus, et appelle au tawhîd : « Des seigneurs séparés valent-ils mieux qu'Allah, l'Unique, le Dominateur ? »",
      "Le roi rêve de sept vaches grasses dévorées par sept maigres. Yûsuf l'interprète : sept années d'abondance, sept de disette. Il conseille de stocker le grain dans ses épis.",
      "Il refuse de sortir de prison avant que son innocence soit établie. Devenu intendant des greniers, il retrouve ses frères venus chercher du blé.",
      "Quand il se fait reconnaître, il leur dit : « Pas de reproche contre vous aujourd'hui. Qu'Allah vous pardonne : Il est le plus Miséricordieux des miséricordieux. »",
    ],
    references: ['12:1-111'],
    lecon:
      "Le puits, l'esclavage, la calomnie, la prison : chaque étape qui semblait le détruire le rapprochait du trône. Et au sommet, il pardonne sans une once de revanche.",
  },
  {
    id: 'ayyub',
    ar: 'أَيُّوب',
    nom: 'Ayyûb',
    nomFr: 'Job',
    messager: false,
    resume:
      "Éprouvé dans son corps, ses biens et sa famille. Le Coran retient l'extrême retenue de sa plainte.",
    recit: [
      "Ayyûb est frappé d'un mal long et de la perte de tout ce qu'il possédait.",
      "Son invocation, telle que le Coran la rapporte, est d'une pudeur remarquable : « Le mal m'a touché. Et Toi, Tu es le plus Miséricordieux des miséricordieux. » Il décrit sa situation sans rien demander.",
      "Allah lui répond : « Frappe du pied : voici une eau fraîche pour te laver et pour boire. » Il lui rend sa famille et autant en plus.",
      "Le Coran conclut : « Nous l'avons trouvé endurant. Quel excellent serviteur ! Il revenait sans cesse à Allah. »",
    ],
    references: ['21:83-84', '38:41-44'],
    lecon:
      "Sa doua ne contient aucune demande : il expose son état et rappelle la miséricorde d'Allah. C'est le sommet de l'adab dans l'invocation.",
  },
  {
    id: 'shuayb',
    ar: 'شُعَيْب',
    nom: 'Shu‘ayb',
    nomFr: 'Jéthro',
    messager: true,
    resume:
      "Envoyé aux gens de Madyan, qui fraudaient dans la mesure et le poids. Appelé « l'orateur des prophètes ».",
    recit: [
      "Shu‘ayb appelle son peuple au tawhîd, puis à l'honnêteté commerciale : « Donnez la pleine mesure et le poids exact, et ne dépréciez pas les biens des gens. »",
      "Ils raillent : « Ta prière te commande-t-elle que nous abandonnions ce qu'adoraient nos ancêtres, ou de ne plus faire de nos biens ce que nous voulons ? »",
      "Il refuse de céder : « Je ne veux nullement faire ce que je vous interdis. Je ne veux que la réforme, autant que je le peux. »",
      "Le Cri, puis un tremblement, saisissent les injustes.",
    ],
    references: ['7:85-93', '11:84-95', '26:176-191'],
    lecon:
      "La foi ne s'arrête pas au seuil du commerce. Frauder sur la balance est présenté comme un motif d'anéantissement, au même titre que l'idolâtrie.",
  },
  {
    id: 'musa',
    ar: 'مُوسَى',
    nom: 'Mûsâ',
    nomFr: 'Moïse',
    messager: true,
    resume:
      "Le prophète le plus cité du Coran. Sauvé des eaux, il affronta Pharaon, reçut la Torah, et guida les Banû Isrâ'îl.",
    recit: [
      "Pharaon fait égorger les fils des Banû Isrâ'îl. La mère de Mûsâ, inspirée, le dépose dans un coffret sur le fleuve. Il est recueilli — et élevé — dans la maison même de Pharaon.",
      "Adulte, il tue involontairement un Égyptien en secourant un homme de son peuple. Il fuit à Madyan, y travaille dix ans, et s'y marie.",
      "Au retour, près du Mont, il aperçoit un feu. C'est l'appel : « Ô Mûsâ, Je suis Allah, le Puissant, le Sage. » Il reçoit deux signes : le bâton qui devient serpent, la main qui devient blanche.",
      "Il demande de l'aide : « Dénoue le nœud de ma langue, afin qu'ils comprennent mes paroles », et que son frère Hârûn l'assiste. Allah accorde tout.",
      "Devant Pharaon, les magiciens sont convoqués. Leurs cordes semblent ramper ; le bâton de Mûsâ les engloutit. Les magiciens se prosternent, et préfèrent le supplice au reniement.",
      "La mer s'ouvre pour le passage ; Pharaon s'y noie, croyant trop tard.",
      "Mûsâ monte recevoir la Torah. Pendant son absence, son peuple adore un veau d'or.",
      "Le Coran rapporte aussi son voyage auprès d'un serviteur d'Allah — que la Sunna nomme al-Khidr — dont les actes incompréhensibles lui apprennent les limites de son propre savoir.",
    ],
    references: ['2:49-61', '7:103-155', '20:9-98', '26:10-68', '28:3-46', '18:60-82'],
    lecon:
      "Le Coran ne cache ni sa colère, ni son impatience, ni ses questions. Sa grandeur n'est pas une perfection lisse : c'est une fidélité maintenue à travers l'épreuve.",
  },
  {
    id: 'harun',
    ar: 'هَارُون',
    nom: 'Hârûn',
    nomFr: 'Aaron',
    messager: true,
    resume:
      "Frère de Mûsâ, plus éloquent que lui, envoyé à ses côtés. Il retint le peuple pendant l'épisode du veau.",
    recit: [
      "Mûsâ demande son assistance : « Il est plus éloquent que moi. » Allah accepte : « Nous allons, par ton frère, fortifier ton bras. »",
      "Laissé à la tête du peuple, il tente d'empêcher l'adoration du veau : « Ô mon peuple, vous êtes seulement éprouvés par lui. »",
      "À son retour, Mûsâ le saisit par la tête. Hârûn répond : « Fils de ma mère, ne me prends ni par la barbe ni par la tête. J'ai craint que tu ne dises : tu as divisé les enfants d'Isrâ'îl. »",
    ],
    references: ['20:29-36', '20:90-94', '28:34-35'],
    lecon:
      "Hârûn choisit de préserver l'unité en attendant le retour de Mûsâ. Le Coran ne tranche pas contre lui : il rapporte les deux préoccupations.",
  },
  {
    id: 'dawud',
    ar: 'دَاوُود',
    nom: 'Dâwûd',
    nomFr: 'David',
    messager: false,
    resume:
      "Roi et prophète, à qui furent donnés les Psaumes (Zabûr), le fer amolli entre les mains, et les montagnes glorifiant avec lui.",
    recit: [
      "Jeune, il tue Jâlût (Goliath) dans l'armée de Tâlût. Allah lui donne ensuite la royauté et la sagesse.",
      "Les montagnes et les oiseaux glorifient Allah avec lui, soir et matin. Le fer est amolli entre ses mains : il fabrique des cottes de mailles.",
      "Deux plaideurs escaladent son sanctuaire pour lui soumettre un litige. Il tranche trop vite, comprend l'avertissement, se prosterne et se repent.",
      "Le Coran le donne en modèle de dévotion : la Sunna rapporte qu'il jeûnait un jour sur deux, et dormait la moitié de la nuit.",
    ],
    references: ['2:251', '21:78-80', '34:10-11', '38:17-26'],
    lecon:
      "Un prophète-roi, riche et puissant, qui travaillait de ses mains pour manger de son propre gain. Le pouvoir n'exempte pas du labeur.",
  },
  {
    id: 'sulayman',
    ar: 'سُلَيْمَان',
    nom: 'Sulaymân',
    nomFr: 'Salomon',
    messager: false,
    resume:
      "Fils de Dâwûd. Il comprenait le langage des oiseaux et des fourmis, commandait aux vents et aux djinns, et reçut un royaume sans pareil.",
    recit: [
      "Il demande : « Seigneur, pardonne-moi et accorde-moi un royaume tel que nul après moi n'en aura de semblable. »",
      "Passant sur la vallée des fourmis, il entend l'une d'elles avertir les siennes de rentrer. Il sourit et remercie Allah de ce bienfait.",
      "La huppe lui rapporte l'existence de la reine de Saba' et de son peuple qui se prosterne devant le soleil. Il lui envoie une lettre.",
      "Le trône de la reine lui est apporté « avant qu'il ne cille ». Elle entre dans le palais, prend le sol de cristal pour de l'eau, et déclare : « Je me soumets avec Sulaymân à Allah, Seigneur des mondes. »",
      "Sa mort elle-même est un signe : appuyé sur son bâton, les djinns continuent de travailler sans savoir, jusqu'à ce qu'une bête de terre ronge le bâton.",
    ],
    references: ['21:81-82', '27:15-44', '34:12-14', '38:30-40'],
    lecon:
      "Devant le trône apporté, sa réaction n'est pas la fierté : « Ceci est une grâce de mon Seigneur, pour m'éprouver : serai-je reconnaissant ou ingrat ? »",
    precision:
      "Le Coran défend explicitement Sulaymân de l'accusation de sorcellerie : « Sulaymân n'a jamais été mécréant, mais les diables l'ont été » (2:102).",
  },
  {
    id: 'ilyas',
    ar: 'إِلْيَاس',
    nom: 'Ilyâs',
    nomFr: 'Élie',
    messager: true,
    resume:
      "Envoyé à un peuple qui adorait Ba‘l. Le Coran retient son appel et le salut qui lui est adressé.",
    recit: [
      "Il dit à son peuple : « Ne craindrez-vous pas Allah ? Invoquerez-vous Ba‘l et délaisserez-vous le Meilleur des créateurs ? »",
      "Ils le démentent, sauf les serviteurs élus d'Allah.",
      "Le Coran conclut : « Paix sur Ilyâs ! Ainsi récompensons-Nous les bienfaisants. »",
    ],
    references: ['6:85', '37:123-132'],
    lecon: "Le salut d'Allah sur un prophète démenti vaut plus que l'assentiment d'un peuple.",
  },
  {
    id: 'alyasa',
    ar: 'ٱلْيَسَع',
    nom: 'Al-Yasa‘',
    nomFr: 'Élisée',
    messager: false,
    resume: "Cité deux fois, parmi les élus et les meilleurs.",
    recit: [
      "« Et Ismâ‘îl, Al-Yasa‘, Yûnus et Lût : Nous les avons tous favorisés par-dessus le reste du monde. » (6:86)",
      "« Rappelle-toi Ismâ‘îl, Al-Yasa‘ et Dhû-l-Kifl : tous sont du nombre des meilleurs. » (38:48)",
    ],
    references: ['6:86', '38:48'],
    lecon: "Deux mentions, deux éloges. Le Coran n'a pas besoin d'en dire plus.",
  },
  {
    id: 'yunus',
    ar: 'يُونُس',
    nom: 'Yûnus',
    nomFr: 'Jonas',
    messager: true,
    sourateEponyme: 10,
    resume:
      "Il quitta son peuple sans en avoir reçu l'ordre, fut englouti par le poisson, et son invocation dans les ténèbres reste la doua de la détresse.",
    recit: [
      "Yûnus s'en va irrité, croyant qu'Allah ne l'éprouverait pas. Il embarque ; le sort le désigne, et il est jeté à la mer.",
      "Le poisson l'engloutit. Dans les ténèbres — celles du ventre, de la mer et de la nuit — il appelle : « Il n'est de divinité que Toi. Gloire à Toi ! J'ai été du nombre des injustes. »",
      "Allah l'exauce et le sauve : « Ainsi sauvons-Nous les croyants. »",
      "Rejeté sur une terre nue, malade, une plante de courge pousse au-dessus de lui.",
      "Son peuple, unique cas dans le Coran, croit avant que le châtiment ne tombe — et il est levé.",
    ],
    references: ['10:98', '21:87-88', '37:139-148', '68:48-50'],
    lecon:
      "« Aucun musulman n'emploie cette invocation pour quoi que ce soit sans qu'Allah ne l'exauce » (at-Tirmidhî). Elle commence par reconnaître Allah, puis son propre tort — et ne demande rien.",
  },
  {
    id: 'dhulkifl',
    ar: 'ذُو ٱلْكِفْل',
    nom: 'Dhû-l-Kifl',
    nomFr: null,
    messager: false,
    resume: "Cité deux fois parmi les endurants et les meilleurs. Son identité n'est pas précisée.",
    recit: [
      "« Et Ismâ‘îl, Idrîs et Dhû-l-Kifl : tous étaient du nombre des endurants. Nous les fîmes entrer en Notre miséricorde. » (21:85-86)",
    ],
    references: ['21:85-86', '38:48'],
    lecon: "L'endurance suffit à mériter d'être nommé dans le Coran.",
    precision:
      "Les savants divergent même sur le fait qu'il soit prophète ou simplement un homme vertueux. Les identifications proposées relèvent de la conjecture.",
  },
  {
    id: 'zakariyya',
    ar: 'زَكَرِيَّا',
    nom: 'Zakariyyâ',
    nomFr: 'Zacharie',
    messager: false,
    resume:
      "Âgé et sans descendance, il invoqua discrètement son Seigneur et reçut Yahyâ. Il était le tuteur de Maryam.",
    recit: [
      "Chaque fois qu'il entrait auprès de Maryam dans le sanctuaire, il trouvait auprès d'elle une subsistance. « D'où te vient cela ? » — « Cela vient d'Allah. »",
      "Il invoque alors, « d'un appel secret » : « Mes os sont affaiblis et ma tête s'est enflammée de vieillesse. Je n'ai jamais été malheureux en T'invoquant, mon Seigneur. »",
      "L'annonce lui est faite de Yahyâ, « à qui Nous n'avons pas donné d'homonyme auparavant ». Comme signe, il reste trois jours sans parler aux gens, sinon par gestes.",
    ],
    references: ['3:37-41', '19:2-11', '21:89-90'],
    lecon:
      "Voir la subsistance de Maryam lui a rendu l'espoir. Ce qu'Allah accorde à un autre est aussi un rappel de ce qu'Il peut t'accorder.",
  },
  {
    id: 'yahya',
    ar: 'يَحْيَى',
    nom: 'Yahyâ',
    nomFr: 'Jean-Baptiste',
    messager: false,
    resume:
      "Fils de Zakariyyâ. Il reçut le Livre « avec force » dès l'enfance, et le Coran le salue à sa naissance, sa mort et sa résurrection.",
    recit: [
      "« Ô Yahyâ, tiens fermement au Livre. » La sagesse lui est donnée alors qu'il est encore enfant.",
      "Le Coran le décrit : « tendresse de Notre part et pureté ; il était pieux, et bon envers ses père et mère, ni violent ni désobéissant. »",
      "« Paix sur lui le jour où il naquit, le jour où il mourut, et le jour où il sera ressuscité vivant. »",
    ],
    references: ['3:39', '19:12-15', '21:90'],
    lecon:
      "Le triple salut — naissance, mort, résurrection — n'est adressé qu'à deux personnes dans le Coran : Yahyâ, et ‘Îsâ qui se l'adresse à lui-même.",
  },
  {
    id: 'isa',
    ar: 'عِيسَى',
    nom: '‘Îsâ',
    nomFr: 'Jésus',
    messager: true,
    resume:
      "Fils de Maryam, né sans père, parlant au berceau, guérissant et ressuscitant par la permission d'Allah. Il reçut l'Évangile, et n'a pas été crucifié.",
    recit: [
      "Maryam, retirée du côté de l'orient, reçoit la visite de l'Esprit sous forme humaine. Elle s'effraie ; il annonce « un garçon pur ». Elle objecte : « Comment, alors qu'aucun homme ne m'a touchée ? » — « Ainsi. Cela M'est facile. »",
      "Les douleurs la mènent au tronc d'un palmier. Elle souhaite être morte et oubliée. Une voix la rassure : une source coule à ses pieds, les dattes tombent si elle secoue le tronc.",
      "Revenue vers les siens avec l'enfant, elle est accusée. Elle désigne le nourrisson. Il parle : « Je suis le serviteur d'Allah. Il m'a donné le Livre et fait prophète. »",
      "Adulte, il vient confirmer la Torah et alléger certains interdits. Ses signes : façonner un oiseau d'argile qui s'envole, guérir l'aveugle-né et le lépreux, rendre la vie aux morts — chaque fois « par la permission d'Allah ».",
      "Le Coran est catégorique sur la fin : « Ils ne l'ont ni tué ni crucifié, mais cela leur est apparu ainsi. » Allah l'a élevé vers Lui.",
      "Interrogé au Jour dernier sur le fait qu'on l'ait pris pour dieu, il répondra : « Gloire à Toi ! Je ne dis que ce que Tu m'as commandé : adorez Allah, mon Seigneur et le vôtre. »",
    ],
    references: ['3:45-59', '4:157-159', '5:110-118', '19:16-36', '61:6'],
    lecon:
      "Le Coran l'honore immensément — Messie, Parole d'Allah, Esprit venant de Lui — tout en le maintenant serviteur. C'est le point où l'islam et le christianisme se séparent, et ce n'est pas un détail.",
    precision:
      "Maryam est la seule femme nommée dans le Coran, et une sourate porte son nom. Le Coran la défend explicitement de l'accusation portée contre elle.",
  },
  {
    id: 'muhammad',
    ar: 'مُحَمَّد',
    nom: 'Muhammad ﷺ',
    nomFr: null,
    messager: true,
    sourateEponyme: 47,
    resume:
      "Le sceau des prophètes. Orphelin de La Mecque, il reçut la révélation à quarante ans, endura treize ans de persécution, émigra à Médine, et transmit le message en vingt-trois ans.",
    recit: [
      "Orphelin de père avant sa naissance, de mère à six ans, il est élevé par son grand-père puis son oncle. Sa droiture lui vaut le surnom d'Al-Amîn, le digne de confiance, avant toute révélation.",
      "À quarante ans, retiré dans la grotte de Hirâ', l'ange vient à lui : « Iqra' » — Lis. Il répond qu'il ne sait pas lire. L'ange le serre par trois fois, puis récite les premiers versets de la sourate Al-‘Alaq.",
      "Il rentre tremblant chez Khadîja, qui le rassure : « Jamais Allah ne t'humiliera : tu maintiens les liens de parenté, tu portes le faible, tu aides face aux revers du sort. »",
      "Treize ans à La Mecque : moqueries, boycott, persécution des plus faibles, perte de Khadîja et d'Abû Tâlib la même année. Il continue.",
      "L'émigration à Médine fonde une communauté et un calendrier. Une charte y règle la vie commune avec les tribus juives de la ville.",
      "Vingt-trois ans de révélation, de Badr à la conquête de La Mecque — où il pardonne à ceux qui l'avaient chassé : « Allez, vous êtes libres. »",
      "Au pèlerinage d'adieu, devant une foule immense : « Nul n'a de supériorité sur un autre, si ce n'est par la piété. » Il meurt quelques mois plus tard, à Médine.",
    ],
    references: ['33:40', '68:4', '93:1-11', '94:1-8', '96:1-5'],
    lecon:
      "Le Coran le décrit en une phrase : « Tu es d'une moralité éminente » (68:4). Et ‘Â'isha, interrogée sur son caractère, répondit : « Son caractère était le Coran. »",
  },
];

export const CADRE_PROPHETES = {
  nombre:
    "Vingt-cinq prophètes sont nommés dans le Coran. Ils sont bien plus nombreux : « Il en est dont Nous t'avons raconté l'histoire, et d'autres dont Nous ne t'avons pas parlé » (40:78).",
  israiliyyat:
    "Les récits détaillés qu'on trouve dans les recueils populaires viennent souvent des isrâ'îliyyât — des traditions juives et chrétiennes transmises par des convertis des premières générations. Le Prophète ﷺ a dit à leur sujet : « Ne les démentez pas, ne les confirmez pas. » Ce module signale ce qui en relève plutôt que de le mêler au Coran.",
  foi:
    "Croire en tous les prophètes sans distinction fait partie de la foi : « Nous ne faisons de différence entre aucun de Ses messagers » (2:285).",
};

export function getProphete(id: string): Prophete | undefined {
  return PROPHETES.find((p) => p.id === id);
}
