<div align="center">

# Malik · مالك

**Apprendre l'islam en français, sans passer par l'anglais.**

Le Coran mot à mot avec la racine de chaque mot · l'arabe par ses racines ·
la mémorisation · le tajwid · les hadiths · les douas · les 99 noms ·
les prophètes · les nuances entre écoles

*Hors connexion. Sans compte. Sans publicité. Sans traqueur.*

</div>

---

## Pourquoi ce projet existe

Quand on se convertit à l'islam en France, on se heurte vite au même mur : **tout
le bon contenu est en anglais ou en arabe.** Les applications francophones se
limitent souvent à une traduction du Coran et à des horaires de prière. Dès qu'on
veut comprendre *pourquoi* un mot est là, ce qu'il partage avec un autre, ou d'où
vient une pratique — il faut aller voir ailleurs, dans une langue qu'on ne
maîtrise pas forcément.

Malik est né de ce constat. C'est l'outil qu'on aurait voulu avoir en commençant.

### Le problème du mot à mot

Il n'existe **aucune** traduction mot à mot du Coran en français. Ni API, ni jeu
de données ouvert. Traduire les 77 429 mots un par un n'était pas réaliste.

La solution est venue de la langue elle-même. En arabe, chaque mot de sens est
bâti sur une racine de trois lettres qui porte une idée ; tous ses dérivés en
sont des déclinaisons. **Le Coran entier n'utilise que 1 651 racines.**

| Racines connues | Part des mots de sens comprise |
| --------------: | -----------------------------: |
|              50 |                           46 % |
|             100 |                           61 % |
|             300 |                           84 % |
|           1 651 |                          100 % |

Et c'est pédagogiquement supérieur. Apprendre que **ج-ن-ن** signifie « couvrir »
explique d'un seul coup :

| | | |
| --- | --- | --- |
| `جَنَّة` | *janna* | le jardin — caché par son feuillage |
| `جِنّ` | *jinn* | les djinns — les êtres invisibles |
| `جَنِين` | *janîn* | le fœtus — caché dans le ventre |
| `مَجْنُون` | *majnûn* | le fou — dont l'esprit est voilé |

Quatre mots que tout semble opposer, une seule idée. C'est ce qui rend les
moyens mnémotechniques possibles — et il y en a un sur chaque fiche.

**Aujourd'hui : 77,2 % des mots du Coran ont un sens français dans Malik.**

---

## Ce qu'il y a dedans

| | |
| --- | --- |
| 📖 **Coran** | 114 sourates · racine et sens français sous chaque mot · 7 récitateurs · marque-pages |
| ✎ **Étude d'un verset** | Les deux traductions confrontées · mot à mot · tafsir Muyassar, Sa'di, Ibn Kathir |
| ✿ **Hifdh** | Mémorisation par masquage progressif réglable · suivi verset par verset |
| ◎ **QCM** | Lettres et racines interrogées **dans les deux sens**, avec la phonétique |
| ♪ **Réciter** | 13 règles de tajwid, chacune ancrée dans une sourate que tu connais déjà, avec l'audio |
| أ **Alphabet** | 28 lettres · 4 formes · point d'articulation · voyelles et signes |
| ع **Arabe** | 130 racines par fréquence · familles de mots · mnémotechniques |
| ۩ **99 noms** | Al-asmâ' al-husnâ, chacun rattaché à sa racine |
| ☾ **Douas** | 68 invocations sourcées, classées par moment **et par intention** |
| ◇ **Astaghfir** | Compteur de rappel : istighfâr, tasbîh, tahlîl |
| ↻ **Routines** | Compose tes suites d'invocations, déroule-les avec un compteur |
| ☘ **Prophètes** | Les 25 nommés dans le Coran · résumé et récit détaillé |
| ⌖ **La prière** | Les nuances entre les quatre écoles, de façon strictement descriptive |
| ✦ **Vertus** | Quelle sourate lire pour quoi — **avec le degré d'authenticité** |
| ✧ **Hadiths** | 14 978 hadiths en français **et** en arabe |

Tous les modules alimentent **une seule file de révision** (algorithme SM-2) :
une lettre, une racine, un verset et une doua passent par le même écran.

---

## Le parti pris : dire d'où ça vient

C'est ce qui distingue Malik d'une application de contenu religieux ordinaire.

**Les vertus des sourates ne sont pas une liste de promesses.** La plupart des
listes « lis telle sourate et tu obtiendras telle chose » descendent d'une
narration attribuée à Ubayy ibn Ka'b que les spécialistes du hadith s'accordent
à déclarer **forgée**. Malik ne retient que ce qui repose sur une chaîne
acceptable, affiche le degré à chaque mention, et **liste à part les
attributions répandues sans base** plutôt que de les passer sous silence.

**Les récits des prophètes distinguent le Coran des isrâ'îliyyât.** Ce qui vient
des traditions juives et chrétiennes est signalé dans un encadré séparé, jamais
raconté comme s'il venait du texte.

**La comparaison des écoles ne tranche pas.** Malik décrit ce que chacune
enseigne, sans dire laquelle a raison — et renvoie vers une personne de science.

**Le mot à mot ne ment pas sur sa langue.** Les 22,8 % de mots pas encore
traduits affichent leur glose anglaise, toujours marquée `(anglais)`.

**La phonétique est française, pas anglaise.** Celle de Quran.com écrit « sh »
pour ش et « u » pour la damma — pour un francophone, c'est trois mauvaises
prononciations installées d'entrée. Malik recalcule la transcription depuis
l'arabe vocalisé, aux conventions françaises : `ch`, `ou`, `dj`.

```
بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ  →  bismi Allâhi arraḥmâni arraḥîmi
ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ   →  al-ḥamdou lillâhi rabbi al-ʿâlamîna
```

Le transcripteur gère l'assimilation de l'article devant les lettres solaires,
les allongements, la shadda, le tanwîn, l'alif instable et le nom divin avec ses
particules collées. `npm run verifier:phonetique` rejoue 23 cas de contrôle.

> Malik est un outil d'étude, pas une autorité religieuse.

---

## Version portable

Un dossier de 37 Mo, un exécutable de **15 Ko**. Sur une clé USB, double-clic,
aucune installation, aucun droit administrateur.

```
Malik/
  Malik.exe        serveur local + icône près de l'horloge
  app/             tout le contenu
  LISEZ-MOI.txt
```

Compilé avec le `csc.exe` livré avec Windows — pas d'Electron, pas de 200 Mo.
[Détails plus bas](#version-portable-1).

---

## Démarrer

```bash
npm install
```

```bash
npm run dev
```

L'application s'ouvre sur <http://localhost:5173>.

Les données sont déjà construites et versionnées dans le dépôt. Tu n'as besoin
de relancer les pipelines que si tu veux les régénérer (voir plus bas).

Pour produire la version installable :

```bash
npm run build
```

Pour produire la version portable (clé USB, double-clic) :

```bash
npm run portable
```

---

## Version portable

`npm run portable` produit `portable/Malik/` : un dossier autonome de 37 Mo qui
tourne depuis une clé USB, **sans installation ni droits administrateur**, sur
toute machine Windows depuis Windows 8.

```
portable/Malik/
  Malik.exe        15 Ko — serveur local + icône près de l'horloge
  app/             le contenu (Coran, hadiths, polices, code)
  LISEZ-MOI.txt
```

Double-clic sur `Malik.exe` : l'application s'ouvre en fenêtre applicative
(sans barre d'adresse ni onglets, via Edge ou Chrome en mode `--app`), et une
icône apparaît près de l'horloge pour rouvrir ou quitter.

### Trois décisions techniques

**Compilé par le `csc.exe` fourni avec Windows**, contre .NET Framework 4,
présent sur toute machine depuis Windows 8. Aucune chaîne de compilation à
installer, et un exécutable de 15 Ko — là où Electron en aurait demandé 200 Mo.

**TcpListener plutôt que HttpListener.** Ce dernier exige une réservation d'URL
(`netsh`) ou des droits administrateur : rédhibitoire sur une clé USB, chez
quelqu'un d'autre. Le lanceur implémente donc un serveur HTTP minimal sur
TcpListener, qui n'a besoin d'aucun privilège.

**Écoute sur 127.0.0.1 uniquement**, avec garde-fou contre la traversée de
répertoire — y compris sous forme encodée (`%2e%2e`), que le client ne
normalise pas. Rien n'est exposé au réseau local.

### Ce que la version portable ne transporte pas

La progression est enregistrée par le navigateur de la machine, pas dans le
dossier. Sur un autre ordinateur, on repart de zéro. Pour l'emporter :
Réglages → Exporter, puis Réglages → Restaurer.

Le Coran, les traductions, les hadiths, les racines, les douas et les polices
sont dans `app/` et fonctionnent hors ligne. Seuls les récitations audio et les
tafsirs demandent une connexion la première fois.

---

## L'idée centrale : les racines, pas les mots

Il n'existe **aucune** traduction mot à mot du Coran en français, ni en API ni
en jeu de données ouvert. Traduire les 77 429 mots un par un n'était pas
réaliste.

L'arabe offre une meilleure porte d'entrée. Chaque mot de sens est bâti sur une
racine de trois lettres qui porte une idée ; tous ses dérivés en sont des
déclinaisons. Le Coran entier n'utilise que **1 651 racines**.

| Racines connues | Part des mots de sens comprise |
| --------------: | -----------------------------: |
|              50 |                           46 % |
|             100 |                           61 % |
|             200 |                           76 % |
|             300 |                           84 % |
|             500 |                           92 % |
|           1 651 |                          100 % |

Les 35 % de mots restants n'ont pas de racine : ce sont les particules et les
noms propres. Ils se réduisent à **122 lemmes**, tous rédigés.

C'est aussi pédagogiquement supérieur : apprendre que ج-ن-ن signifie « couvrir »
explique d'un coup `janna` (le jardin caché par son feuillage), `jinn` (les
êtres invisibles), `janīn` (le fœtus) et `majnūn` (celui dont l'esprit est
voilé). C'est ce qui rend les moyens mnémotechniques possibles.

### État du dictionnaire

| Fichier                   | Rédigé                | Apport                  |
| ------------------------- | --------------------- | ----------------------- |
| `src/data/racines-fr.ts`  | 130 sur 1 651         | 43,3 % de tous les mots |
| `src/data/outils-fr.ts`   | 122 sur 122           | 33,9 % de tous les mots |
| `src/data/alphabet.ts`    | 28 lettres, 10 signes | —                       |
| `src/data/noms-allah.ts`  | 99 noms               | —                       |
| `src/data/douas.ts`       | 68 invocations        | 14 intentions           |

**77,2 % des 77 429 mots du Coran ont aujourd'hui un sens français.** Les 22,8 %
restants s'affichent avec leur glose anglaise, **signalée comme telle** dans
l'interface — jamais présentée comme du français.

Pour mesurer l'état exact et savoir quelles racines rédiger ensuite :

```bash
npm run verifier
```

Le script affiche la couverture, les racines manquantes par ordre de gain, et
rejoue les erreurs de traduction déjà corrigées (voir plus bas) pour qu'elles ne
reviennent pas.

### Enrichir le dictionnaire

Ajoute une entrée dans `src/data/racines-fr.ts` :

```ts
{
  root: 'حمد',
  translit: 'ḥ-m-d',
  sens: 'louer',
  champ: "La louange due à ce qui est bon en soi — pas la flatterie.",
  derives: [
    { ar: 'حَمْد', translit: 'ḥamd', fr: 'la louange' },
    { ar: 'مُحَمَّد', translit: 'Muḥammad', fr: 'le très loué' },
  ],
  memo: "« Mohammed » et « Ahmed » viennent de cette racine.",
}
```

L'ordre n'a pas d'importance : le classement par fréquence vient de
`data/roots.json`. Prends les racines dans l'ordre de leur rang pour maximiser
le gain de couverture.

---

## Les modules

| Module        | Ce qu'il fait                                                        |
| ------------- | -------------------------------------------------------------------- |
| **Accueil**   | File de révision unique, routines du jour, progression, séries        |
| **Routines**  | Composer et dérouler ses suites d'invocations, avec compteur          |
| **Coran**     | 114 sourates, racine et sens français sous chaque mot, audio, tafsir  |
| **Astaghfir** | Compteur de rappel : istighfâr, tasbîh, tahlîl, prière sur le Prophète |
| **Douas**     | 68 invocations sourcées, classées par intention et par moment         |
| **Hifdh**     | Mémorisation par masquage progressif, suivi verset par verset         |
| **Réciter**   | Tajwid progressif, chaque règle ancrée dans une sourate connue        |
| **Alphabet**  | 28 lettres, 4 formes, articulation, voyelles et signes                |
| **Arabe**     | Racines par fréquence, familles de mots, mnémotechniques              |
| **99 noms**   | Al-asmâ' al-husnâ, chacun rattaché à sa racine                        |
| **Prophètes** | Les 25 nommés dans le Coran, résumé et récit                          |
| **La prière** | Les nuances entre les quatre écoles, de façon descriptive             |
| **Vertus**    | Quelle sourate lire pour quoi — avec le degré d'authenticité          |
| **Hadiths**   | Bukhari, Muslim, 40 de Nawawi, qudsi — français et arabe              |
| **Réglages**  | Sauvegarde, thème, inventaire du contenu                              |

Sur écran étroit, la barre du bas ne montre que cinq entrées — au-delà, les
cibles deviennent trop étroites au pouce. Le reste passe par « Plus ».

Tous les modules alimentent **une seule file de révision** (algorithme SM-2,
`src/lib/srs.ts`) : une lettre, une racine, un nom d'Allah, un verset et une
doua passent par le même écran.

### Les douas ont deux axes

Le classement par **moment** répond à « quand ? » (au réveil, après la prière,
en sortant de chez soi). Le classement par **intention** répond à « pourquoi ? »
— se préserver du châtiment de la tombe, demander la guérison, rester ferme sur
la voie.

L'index des intentions est volontairement séparé du texte des douas
(`INTENTIONS_PAR_DOUA` dans `src/data/douas.ts`) : une même invocation sert
plusieurs intentions, et ce classement doit pouvoir s'enrichir sans qu'on
touche au texte des invocations, qui, lui, ne doit plus bouger.

### Routines

Une routine assemble ce qui existe déjà — douas, noms d'Allah, sourates, dhikr
comptés, séance de révision — plutôt que de dupliquer du contenu. Six modèles
sont fournis (`MODELES` dans `src/lib/routines.ts`), volontairement courts : une
routine qu'on tient trois minutes vaut mieux qu'une routine de vingt minutes
abandonnée au bout d'une semaine.

Le suivi est quotidien et non horaire : Malik ne notifie pas et ne surveille pas
l'heure, il montre ce qui reste à faire aujourd'hui. Le compteur de répétitions
n'est pas persisté — reprendre une routine le lendemain doit repartir de zéro,
personne ne veut retrouver « 17/33 » de la veille.

### Les quatre formes des lettres

Elles ne sont pas stockées. Encadrer une lettre du liant U+200D suffit à faire
produire la bonne forme par la police (`formes()` dans `src/data/alphabet.ts`) :
112 variantes qu'il aurait fallu saisir à la main, avec autant d'occasions de se
tromper.

Effet secondaire heureux : pour les six lettres qui ne s'attachent pas à la
suivante (ا د ذ ر ز و), la forme initiale sort identique à l'isolée et la
médiane à la finale — ce qui est exactement leur comportement réel, sans avoir
eu à coder l'exception.

### Prononciation au survol

Passer le curseur sur une ligne affiche aussitôt le nom de la lettre, son son et
sa prononciation. Si une **voix arabe** est installée sur l'appareil, la lettre
est aussi prononcée, après 250 ms — sans ce délai, traverser le tableau
déclencherait vingt-huit lectures à la suite.

En l'absence de voix arabe, Malik **ne prononce rien** et explique comment en
installer une (`src/lib/voix.ts`). Laisser une voix française lire de l'arabe
donnerait une prononciation fausse : sur un outil d'apprentissage, c'est pire
que le silence. Android, iOS et macOS en fournissent une par défaut ; Windows
demande d'ajouter le module de langue arabe.

---

## Données

Aucun compte, aucun serveur : toute la progression vit dans IndexedDB, sur
l'appareil. La sauvegarde se fait par export de fichier depuis les Réglages.

### Régénérer

```bash
npm run data
```

Reconstruit le Coran puis les hadiths. Le script reprend où il s'est arrêté :
les sourates déjà présentes ne sont pas retéléchargées. Pour repartir de zéro,
supprime `public/data/quran/`.

```bash
npm run icons
```

Regénère les icônes de l'application (motif `rub' al-hizb`, encodage PNG sans
dépendance externe).

```bash
npm run fonts
```

Retélécharge les polices arabes dans `public/fonts/`. Amiri Quran (45 Ko) est
la police du moushaf — la seule à rendre correctement les signes de récitation.
Elle est **embarquée**, pas chargée depuis Google Fonts : rien ne part vers un
tiers pendant la lecture du Coran, et tout fonctionne hors connexion. Licence
SIL OFL 1.1, qui autorise la redistribution.

### Structure

```
data/                     petits fichiers, importés par le bundler
  surahs.json             index des 114 sourates
  roots.json              1 651 racines, fréquence et couverture cumulée
  hadith-index.json       métadonnées des recueils

public/data/              gros fichiers, servis et mis en cache hors-ligne
  quran/surah-N.json      versets, mot à mot, racines  (11,7 Mo)
  hadith/*.json           14 978 hadiths                (~30 Mo)
```

### Sources

| Donnée                      | Source                                        |
| --------------------------- | --------------------------------------------- |
| Texte coranique, traductions | Quran.com API v4 (Hamidullah, Rashid Maash)   |
| Morphologie, racines         | Quranic Arabic Corpus (Kais Dukes)            |
| Hadiths                      | `fawazahmed0/hadith-api`, d'après sunnah.com  |
| Récitations                  | everyayah.com                                 |
| Racines FR, mots-outils, douas | rédigés pour Malik                          |

---

## Trois modules qui demandent de la rigueur

Ces trois-là touchent à des sujets où l'erreur se propage vite. Les partis pris
sont documentés en tête de chaque fichier de données ; les respecter si tu les
modifies.

**Vertus des sourates** (`src/data/vertus-sourates.ts`). La plupart des listes
qui circulent descendent d'une narration attribuée à Ubayy ibn Ka‘b, que les
spécialistes du hadith s'accordent à déclarer **forgée**. Le module ne retient
que ce qui repose sur une chaîne acceptable, affiche le degré à chaque mention,
et liste à part les attributions répandues sans base — Al-Wâqi‘a contre la
pauvreté, les mérites propres de Yâ-Sîn — plutôt que de les passer sous silence.

**La prière selon les écoles** (`src/data/priere-ecoles.ts`). Strictement
descriptif. Le module expose ce que chaque école enseigne sans dire laquelle a
raison. Les autres traditions (ja‘farite, zaydite, ibadite) sont explicitement
hors périmètre : les résumer en trois lignes les trahirait.

**Histoires des prophètes** (`src/data/prophetes.ts`). Le récit s'appuie sur le
Coran. Ce qui vient des isrâ'îliyyât est signalé comme tel dans un encadré
distinct, jamais raconté comme s'il venait du texte — c'est là que la plupart
des recueils populaires dérapent.

---

## Trois pièges rencontrés, et corrigés

Notés ici parce qu'ils reviendront si tu touches au pipeline ou au glossaire.
`npm run verifier` rejoue les trois.

**L'ordre des diacritiques.** Le même mot arabe s'écrit avec les signes
vocaliques dans un ordre variable selon la source (lām+shadda+fatha contre
lām+fatha+shadda) : identique à l'œil, différent en mémoire, donc introuvable
dans un dictionnaire. `ٱلَّذِينَ` restait en anglais pour cette seule raison. La
normalisation NFC d'Unicode réordonne les signes sans rien perdre —
`normaliserArabe()` dans `src/lib/arabe.ts`.

**Les préfixes.** Un mot comme وَإِيَّاكَ se découpe en `و` (« et ») + `إِيَّا` +
`ك`. Retenir le premier segment donne « et » comme traduction du mot entier.
Le pipeline écarte explicitement les segments marqués `PREF` et conserve leurs
lemmes à part, affichés dans le détail du mot.

**L'ordre de recherche.** Dévocaliser pour comparer est tentant, mais
destructeur : رَبّ (« Seigneur ») et رُب (« combien de fois ») deviennent le même
mot, et `رَبِّ ٱلْعَٰلَمِينَ` se traduisait « combien de fois ». La règle est dans
`glose()` : **un mot qui porte une racine est un mot de sens, jamais une
particule** — on ne cherche donc parmi les mots-outils que les mots sans
racine. La dévocalisation ne sert plus que de secours, et `indexArabe()` écarte
les clés qui deviendraient ambiguës.

---

## Mise en cache

Le contenu pèse une quarantaine de mégaoctets. Tout précacher imposerait ce
téléchargement dès l'installation, données mobiles comprises.

Seule la coquille de l'application est précachée (654 Ko). Les sourates, les
recueils de hadiths, les commentaires et les récitations sont mis en cache **au
fil de la lecture** : ce que tu as ouvert une fois reste disponible hors
connexion. Voir `workbox.runtimeCaching` dans `vite.config.ts`.

---

## Contribuer

La façon la plus utile d'aider : **rédiger des racines.** Il en reste 1 521 sur
1 651, et chacune fait progresser la couverture pour tout le monde.

```bash
npm run verifier
```

Le script affiche la couverture actuelle et **les prochaines racines à rédiger,
classées par gain**. Prends-en une, ajoute une entrée dans
`src/data/racines-fr.ts`, relance le script pour voir le chiffre monter.

Le format d'une entrée :

```ts
{
  root: 'حمد',
  translit: 'ḥ-m-d',
  sens: 'louer',
  champ: "La louange due à ce qui est bon en soi — pas la flatterie.",
  derives: [
    { ar: 'حَمْد', translit: 'ḥamd', fr: 'la louange' },
    { ar: 'مُحَمَّد', translit: 'Muḥammad', fr: 'le très loué' },
  ],
  memo: "« Mohammed » et « Ahmed » viennent de cette racine.",
}
```

Le `memo` est facultatif mais c'est ce qui fait la valeur de la fiche : accroche
à un mot français, un prénom connu, une phrase de la prière.

Pour le reste — corrections de traduction, sources manquantes, erreurs
d'authenticité — les issues sont ouvertes. Une correction sourcée est toujours
la bienvenue, surtout sur les modules sensibles.

---

## Licence

**GPL-3.0-or-later.**

Ce n'est pas un choix militant mais une obligation : la morphologie vient du
[Quranic Arabic Corpus](https://corpus.quran.com) de Kais Dukes, publié sous
GPL, et les données de racines en dérivent.

Le détail de chaque source et de sa licence est dans **[SOURCES.md](SOURCES.md)**.

Les polices (Amiri Quran, Scheherazade New) sont sous SIL Open Font License 1.1,
qui autorise leur redistribution.

---

## Une note sur l'usage

Malik est un outil d'étude, pas une autorité religieuse. Les traductions et les
fiches de racines aident à approcher le texte ; elles ne remplacent ni le Coran
en arabe, ni un enseignant.

Les fiches rédigées ici — racines, vertus, comparaisons entre écoles, récits des
prophètes — sont un travail de compilation. Elles citent leurs sources et
signalent les degrés d'authenticité, mais elles n'engagent aucune autorité.
Pour une question de pratique, adresse-toi à une personne de science.

<div align="center">
<sub>

`رَبِّ زِدْنِي عِلْمًا` — *Seigneur, accrois-moi en science.* (Coran 20:114)

</sub>
</div>
