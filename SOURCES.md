# Sources et licences

Malik assemble des données provenant de plusieurs projets. Ce fichier dit
lesquelles, d'où elles viennent, et sous quelles conditions elles sont
redistribuées.

---

## Données

| Donnée | Origine | Licence |
| --- | --- | --- |
| Texte coranique (Uthmani) | [Quran.com API v4](https://api-docs.quran.com) | Domaine public |
| Traduction — Muhammad Hamidullah | Quran.com API v4 | Diffusion libre, largement rediffusée |
| Traduction — Rashid Maash | Quran.com API v4 | Diffusion libre, largement rediffusée |
| **Morphologie et racines** | [Quranic Arabic Corpus](https://corpus.quran.com), Kais Dukes | **GPL** |
| Hadiths (fr + ar) | [fawazahmed0/hadith-api](https://github.com/fawazahmed0/hadith-api), d'après sunnah.com | Domaine public (Unlicense) |
| Récitations audio | [everyayah.com](https://everyayah.com) — chargées à la demande, non redistribuées | — |
| Commentaires (tafsir) | Quran.com API v4 — chargés à la demande, non redistribués | — |

### Pourquoi ce projet est en GPL

La morphologie du **Quranic Arabic Corpus** est publiée sous GPL. Les fichiers
de `public/data/quran/` en dérivent : chaque mot y porte sa racine et son lemme,
issus de ce corpus. Le projet entier est donc publié sous **GPL-3.0-or-later**,
par respect de cette licence.

C'est un choix conservateur et assumé : il vaut mieux une licence trop
contraignante qu'une licence contestable.

---

## Contenu rédigé pour Malik

Ces fichiers ne proviennent d'aucune source externe. Ils ont été écrits pour ce
projet, et sont couverts par la même licence GPL-3.0-or-later.

| Fichier | Contenu |
| --- | --- |
| `src/data/racines-fr.ts` | Fiches françaises des racines coraniques |
| `src/data/outils-fr.ts` | Mots-outils et noms propres du Coran |
| `src/data/alphabet.ts` | Les 28 lettres, articulation, mnémotechniques |
| `src/data/noms-allah.ts` | Les 99 noms, avec leur racine |
| `src/data/douas.ts` | Invocations, avec leur source |
| `src/data/dhikr.ts` | Formules de rappel comptées |
| `src/data/vertus-sourates.ts` | Vertus des sourates et mises en garde |
| `src/data/tajwid.ts` | Règles de récitation |
| `src/data/priere-ecoles.ts` | Comparaison des quatre écoles |
| `src/data/prophetes.ts` | Récits des prophètes |

---

## Polices

| Police | Auteur | Licence |
| --- | --- | --- |
| Amiri Quran | Khaled Hosny et contributeurs | SIL Open Font License 1.1 |
| Scheherazade New | SIL International | SIL Open Font License 1.1 |

Les deux autorisent la redistribution et l'embarquement dans une application.
Elles sont récupérées par `npm run fonts` et servies depuis `public/fonts/`.

---

## Une note sur le contenu religieux

Les textes du Coran et des hadiths sont reproduits d'après les sources
ci-dessus. Les traductions françaises sont des traductions humaines existantes,
non des traductions automatiques.

Les fiches rédigées pour Malik — racines, vertus, comparaisons entre écoles,
récits des prophètes — sont un travail de compilation et de vulgarisation. Elles
citent leurs sources et signalent les degrés d'authenticité, mais elles
n'engagent aucune autorité religieuse.

**Malik est un outil d'étude, pas une fatwa.** Pour une question de pratique,
adresse-toi à une personne de science.
