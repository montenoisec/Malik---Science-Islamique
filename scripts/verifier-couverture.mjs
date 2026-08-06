/**
 * Contrôle de la traduction mot à mot.
 *
 * Mesure la part des 77 429 mots du Coran dont le sens est disponible en
 * français, et vérifie que les particules qui ne se distinguent que par une
 * shadda ne sont pas confondues.
 *
 * Lancer :  npm run verifier
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// --- mêmes règles que src/lib/arabe.ts -------------------------------------

const DIACRITIQUES = /[ً-ٰۖ-ۭـ]/g;
const ALIFS = /[آأإٱ]/g;

const exactDe = (t) => t.normalize('NFC').trim();
const approxDe = (t) =>
  t
    .normalize('NFC')
    .replace(DIACRITIQUES, '')
    .replace(ALIFS, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();

function indexArabe(entrees) {
  const exact = new Map();
  const approche = new Map();
  const collisions = new Set();

  for (const [cle, valeur] of entrees) {
    exact.set(exactDe(cle), valeur);
    const a = approxDe(cle);
    if (collisions.has(a)) continue;
    if (approche.has(a)) {
      approche.delete(a);
      collisions.add(a);
    } else {
      approche.set(a, valeur);
    }
  }

  return {
    get: (t) => (t ? (exact.get(exactDe(t)) ?? approche.get(approxDe(t))) : undefined),
    ambigues: collisions.size,
  };
}

// --- extraction des dictionnaires -------------------------------------------

/**
 * Extrait les paires (mot arabe, sens) d'un fichier de dictionnaire.
 *
 * Les chaînes y sont écrites tantôt entre apostrophes, tantôt entre
 * guillemets — `translit: "'-l-h"` doit utiliser des guillemets puisqu'il
 * contient une apostrophe. Le motif doit donc accepter les deux, sans quoi ce
 * sont justement les racines les plus fréquentes qui échappent au contrôle.
 */
function lireEntrees(fichier, champCle, champSens) {
  const src = fs.readFileSync(path.join(ROOT, fichier), 'utf8');
  const chaine = `(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)")`;
  const motif = new RegExp(
    `${champCle}:\\s*${chaine}[\\s\\S]{0,200}?${champSens}:\\s*${chaine}`,
    'g'
  );

  return [...src.matchAll(motif)].map((m) => [m[1] ?? m[2], m[3] ?? m[4]]);
}

const racines = lireEntrees('src/data/racines-fr.ts', 'root', 'sens');
const outils = lireEntrees('src/data/outils-fr.ts', 'lemma', 'fr');

const idxRacines = indexArabe(racines);
const idxOutils = indexArabe(outils);

console.log('\n▸ Contrôle de la couverture mot à mot\n');
console.log(`  racines rédigées   : ${racines.length}`);
console.log(`  mots-outils        : ${outils.length}`);
console.log(`  clés ambiguës      : ${idxOutils.ambigues} (écartées du niveau approché)`);

// --- distinctions critiques -------------------------------------------------

const PIEGES = [
  ['إِنّ', 'certes'],
  ['إِن', 'si'],
  ['أَن', 'que'],
  ['أَنّ', 'que'],
  ['ثُمّ', 'puis'],
  ['ثَمّ', 'là-bas'],
];

console.log('\n  Particules qui ne diffèrent que par une shadda :');
let echecs = 0;
for (const [ar, attendu] of PIEGES) {
  const obtenu = idxOutils.get(ar);
  const ok = obtenu && obtenu.startsWith(attendu);
  if (!ok) echecs++;
  console.log(`    ${ok ? '✓' : '✗'} ${ar}  →  ${obtenu ?? '(rien)'}`);
}

// --- couverture sur le texte intégral ---------------------------------------

/**
 * Même règle que `glose()` : la racine tranche. Un mot qui en porte une est un
 * mot de sens et ne doit jamais être cherché parmi les particules.
 */
function sensDe(mot) {
  if (mot.root) {
    const r = idxRacines.get(mot.root);
    return r ? { fr: r, via: 'racine' } : null;
  }
  const o = idxOutils.get(mot.lemma);
  return o ? { fr: o, via: 'outil' } : null;
}

let total = 0;
let parOutil = 0;
let parRacine = 0;
let anglais = 0;
const racinesManquantes = new Map();

// Mots dont la traduction a déjà été fausse par le passé — voir README.
const REGRESSIONS = [
  { ou: '1:2', ar: 'رَبِّ', attendu: 'Seigneur', pourquoi: 'ne doit pas devenir « combien de fois » (رُب)' },
  { ou: '1:5', ar: 'وَإِيَّاكَ', attendu: 'pronom', pourquoi: 'le préfixe و ne doit pas manger le mot' },
  { ou: '1:7', ar: 'وَلَا', attendu: 'ne', pourquoi: 'idem' },
  { ou: '1:7', ar: 'ٱلَّذِينَ', attendu: 'celui qui', pourquoi: 'ordre des diacritiques' },
];
const vus = new Map();

for (let i = 1; i <= 114; i++) {
  const s = JSON.parse(
    fs.readFileSync(path.join(ROOT, `public/data/quran/surah-${i}.json`), 'utf8')
  );
  for (const v of s.verses) {
    for (const w of v.words) {
      total++;
      const sens = sensDe(w);
      if (sens?.via === 'outil') parOutil++;
      else if (sens?.via === 'racine') parRacine++;
      else {
        anglais++;
        if (w.root) racinesManquantes.set(w.root, (racinesManquantes.get(w.root) ?? 0) + 1);
      }

      // Clé dévocalisée : les chaînes écrites dans REGRESSIONS n'ont aucune
      // raison d'avoir le même ordre de diacritiques que le corpus.
      if (i === 1) vus.set(`${i}:${v.n}|${approxDe(w.ar)}`, sens?.fr ?? w.en ?? '(rien)');
    }
  }
}

const pc = (n) => `${((n / total) * 100).toFixed(1)} %`;
const enFrancais = parOutil + parRacine;

console.log('\n  Sur les 77 429 mots du Coran :');
console.log(`    par un mot-outil : ${String(parOutil).padStart(6)}  ${pc(parOutil)}`);
console.log(`    par une racine   : ${String(parRacine).padStart(6)}  ${pc(parRacine)}`);
console.log(`    ─────────────────────────────────────`);
console.log(`    EN FRANÇAIS      : ${String(enFrancais).padStart(6)}  ${pc(enFrancais)}`);
console.log(`    encore en anglais: ${String(anglais).padStart(6)}  ${pc(anglais)}`);

const prochaines = [...racinesManquantes.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
console.log('\n  Prochaines racines à rédiger (gain le plus fort) :');
console.log('    ' + prochaines.map(([r, n]) => `${r}(${n})`).join('  '));

console.log('\n  Régressions déjà rencontrées :');
for (const r of REGRESSIONS) {
  const obtenu = vus.get(`${r.ou}|${approxDe(r.ar)}`);
  const ok = obtenu?.toLowerCase().includes(r.attendu.toLowerCase());
  if (!ok) echecs++;
  console.log(`    ${ok ? '✓' : '✗'} ${r.ou} ${r.ar} → ${obtenu ?? '(introuvable)'}`);
  if (!ok) console.log(`        attendu « ${r.attendu} » — ${r.pourquoi}`);
}

if (echecs > 0) {
  console.error(`\n✗ ${echecs} contrôle(s) en échec\n`);
  process.exit(1);
}
console.log('\n✓ Tous les contrôles passent\n');
