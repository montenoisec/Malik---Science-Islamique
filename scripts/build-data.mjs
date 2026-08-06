/**
 * Pipeline de données Malik.
 *
 * Assemble, à partir de sources publiques, les fichiers JSON locaux dont
 * l'application a besoin pour fonctionner hors-ligne :
 *
 *   data/surahs.json            index des 114 sourates (noms FR/AR/translit)
 *   data/quran/surah-N.json     versets + mot-à-mot + racine de chaque mot
 *   data/roots.json             les 1651 racines coraniques, triées par fréquence
 *
 * Sources :
 *   - Quran.com API v4        texte Uthmani, mot-à-mot, traductions françaises
 *   - mustafa0x/quran-morphology  morphologie (racine + lemme de chaque segment),
 *                             dérivée du Quranic Arabic Corpus (GPL, Kais Dukes)
 *
 * Lancer :  npm run data
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/**
 * `data/` : petits fichiers importés par le bundler (index, racines).
 * `public/data/` : les 114 sourates, servies telles quelles et mises en cache
 * par le service worker — 11,7 Mo n'ont rien à faire dans un bundle JS.
 */
const DATA_DIR = path.join(ROOT_DIR, 'data');
const QURAN_DIR = path.join(ROOT_DIR, 'public', 'data', 'quran');
const CACHE_DIR = path.join(ROOT_DIR, '.cache');

const API = 'https://api.quran.com/api/v4';
const MORPHOLOGY_URL =
  'https://raw.githubusercontent.com/mustafa0x/quran-morphology/master/quran-morphology.txt';

/** Traductions françaises retenues (ids Quran.com). */
const TRANSLATIONS = {
  hamidullah: 31, // Muhammad Hamidullah — la référence historique en français
  maash: 779, // Rashid Maash — plus récente, formulation plus fluide
};

// ---------------------------------------------------------------------------
// Utilitaires
// ---------------------------------------------------------------------------

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function log(step, msg) {
  console.log(`  ${String(step).padEnd(14)} ${msg}`);
}

/** GET JSON avec réessais : les API publiques renvoient parfois des 429/5xx. */
async function getJSON(url, { retries = 4 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { Accept: 'application/json', 'User-Agent': 'Malik/0.1 (build-data)' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (attempt === retries) throw new Error(`Échec sur ${url} — ${err.message}`);
      await sleep(600 * 2 ** attempt);
    }
  }
}

/** Télécharge un fichier texte une seule fois, puis le relit depuis .cache/. */
async function getCachedText(url, filename) {
  const cached = path.join(CACHE_DIR, filename);
  try {
    const txt = await fs.readFile(cached, 'utf8');
    log('cache', `${filename} (déjà téléchargé)`);
    return txt;
  } catch {
    // pas encore en cache
  }
  log('téléchargement', filename);
  const res = await fetch(url, { headers: { 'User-Agent': 'Malik/0.1 (build-data)' } });
  if (!res.ok) throw new Error(`Échec du téléchargement de ${url} — HTTP ${res.status}`);
  const txt = await res.text();
  await fs.mkdir(CACHE_DIR, { recursive: true });
  await fs.writeFile(cached, txt, 'utf8');
  return txt;
}

// ---------------------------------------------------------------------------
// 1. Morphologie : racine + lemme pour chaque mot du Coran
// ---------------------------------------------------------------------------

/**
 * Le fichier de morphologie décrit chaque *segment* :
 *   1:1:1:2 <tab> سْمِ <tab> N <tab> ROOT:سمو|LEM:اسْم|M|GEN
 *
 * Un mot se découpe en préfixes + radical + suffixes. Exemple : وَإِيَّاكَ
 * (« et c'est Toi seul ») = و (préfixe « et ») + إِيَّا (radical) + ك (suffixe).
 *
 * Le sens du mot est porté par le RADICAL, jamais par le préfixe : retenir le
 * lemme du premier segment donnerait « et » pour وَإِيَّاكَ. On écarte donc
 * explicitement les segments marqués PREF, tout en conservant leurs lemmes à
 * part pour pouvoir les afficher dans le détail du mot.
 */
async function loadMorphology() {
  const raw = await getCachedText(MORPHOLOGY_URL, 'quran-morphology.txt');
  const byWord = new Map(); // "sourate:verset:mot" -> { root, lemma, pos, prefixes }
  const rootFreq = new Map();

  for (const line of raw.split('\n')) {
    if (!line.trim()) continue;
    const parts = line.split('\t');
    if (parts.length < 4) continue;

    const [loc, , pos, feats] = parts;
    const [s, a, w] = loc.split(':');
    if (!w) continue;

    const key = `${s}:${a}:${w}`;
    const root = /(?:^|\|)ROOT:([^|]+)/.exec(feats)?.[1];
    const lemma = /(?:^|\|)LEM:([^|]+)/.exec(feats)?.[1];
    const estPrefixe = /(?:^|\|)PREF(?:\||$)/.test(feats);

    let entry = byWord.get(key);
    if (!entry) {
      entry = { root: null, lemma: null, pos: null, prefixes: [] };
      byWord.set(key, entry);
    }

    if (estPrefixe) {
      if (lemma) entry.prefixes.push(lemma);
      continue;
    }

    // Le segment porteur de racine est le radical : il définit le mot.
    if (root && !entry.root) {
      entry.root = root;
      entry.pos = pos;
      if (lemma) entry.lemma = lemma;
      rootFreq.set(root, (rootFreq.get(root) || 0) + 1);
    } else if (lemma && !entry.lemma) {
      entry.lemma = lemma;
      if (!entry.pos) entry.pos = pos;
    }
  }

  // Un mot entièrement composé de préfixes (rare) garde le premier comme lemme.
  let recuperes = 0;
  for (const entry of byWord.values()) {
    if (!entry.lemma && !entry.root && entry.prefixes.length > 0) {
      entry.lemma = entry.prefixes[0];
      entry.prefixes = entry.prefixes.slice(1);
      recuperes++;
    }
  }

  log(
    'morphologie',
    `${byWord.size} mots analysés, ${rootFreq.size} racines distinctes` +
      (recuperes ? ` (${recuperes} mots réduits à un préfixe)` : '')
  );
  return { byWord, rootFreq };
}

// ---------------------------------------------------------------------------
// 2. Index des sourates
// ---------------------------------------------------------------------------

async function buildSurahIndex() {
  const [fr, en] = await Promise.all([
    getJSON(`${API}/chapters?language=fr`),
    getJSON(`${API}/chapters?language=en`),
  ]);

  const enById = new Map(en.chapters.map((c) => [c.id, c]));

  return fr.chapters.map((c) => ({
    number: c.id,
    nameAr: c.name_arabic,
    nameTranslit: c.name_simple,
    nameFr: c.translated_name?.name ?? enById.get(c.id)?.translated_name?.name ?? c.name_simple,
    verses: c.verses_count,
    revelation: c.revelation_place === 'makkah' ? 'mecquoise' : 'médinoise',
    revelationOrder: c.revelation_order,
    bismillahPre: c.bismillah_pre,
    pages: c.pages,
  }));
}

// ---------------------------------------------------------------------------
// 3. Sourates : versets, mot-à-mot, traductions
// ---------------------------------------------------------------------------

async function buildSurah(meta, morphology) {
  const translationIds = Object.values(TRANSLATIONS).join(',');
  const url =
    `${API}/verses/by_chapter/${meta.number}` +
    `?language=fr&words=true` +
    `&word_fields=text_uthmani,text_imlaei,location` +
    `&fields=text_uthmani,text_imlaei` +
    `&translations=${translationIds}` +
    `&per_page=300`;

  const all = [];
  let page = 1;
  let totalPages = 1;

  do {
    const res = await getJSON(`${url}&page=${page}`);
    all.push(...res.verses);
    totalPages = res.pagination?.total_pages ?? 1;
    page++;
    if (page <= totalPages) await sleep(150);
  } while (page <= totalPages);

  const translationOrder = Object.entries(TRANSLATIONS);

  const verses = all.map((v) => {
    const [, ayahNum] = v.verse_key.split(':');

    // Les traductions reviennent dans l'ordre demandé ; on les renomme.
    const fr = {};
    translationOrder.forEach(([name], i) => {
      const t = v.translations?.[i];
      if (t) fr[name] = cleanTranslation(t.text);
    });

    const words = (v.words ?? [])
      // `end` = le glyphe du numéro de verset, ce n'est pas un mot à traduire.
      .filter((w) => w.char_type_name === 'word')
      .map((w, i) => {
        const key = `${meta.number}:${ayahNum}:${i + 1}`;
        const m = morphology.byWord.get(key) ?? {};
        return {
          ar: w.text_uthmani ?? w.text ?? '',
          translit: w.transliteration?.text ?? null,
          en: w.translation?.text ?? null, // glose anglaise (source Quran.com)
          root: m.root ?? null,
          lemma: m.lemma ?? null,
          pos: m.pos ?? null,
          // Préfixes attachés (« et », « par », « le »…), pour le détail du mot.
          pre: m.prefixes?.length ? m.prefixes : undefined,
        };
      });

    return {
      n: Number(ayahNum),
      ar: v.text_uthmani,
      fr,
      words,
    };
  });

  return {
    number: meta.number,
    nameAr: meta.nameAr,
    nameFr: meta.nameFr,
    nameTranslit: meta.nameTranslit,
    revelation: meta.revelation,
    bismillahPre: meta.bismillahPre,
    verses,
  };
}

/** Les traductions Quran.com contiennent des notes de bas de page en HTML. */
function cleanTranslation(text) {
  return text
    .replace(/<sup[^>]*>.*?<\/sup>/gs, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------------------------------------------------------------------------
// 4. Racines, triées par fréquence
// ---------------------------------------------------------------------------

async function buildRoots(rootFreq) {
  const sorted = [...rootFreq.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  const total = sorted.reduce((s, [, c]) => s + c, 0);
  let running = 0;

  return sorted.map(([root, count], i) => {
    running += count;
    return {
      root,
      rank: i + 1,
      count,
      // Part du Coran couverte si l'on connaît toutes les racines jusqu'à celle-ci.
      coverage: Number(((running / total) * 100).toFixed(2)),
    };
  });
}

// ---------------------------------------------------------------------------
// Orchestration
// ---------------------------------------------------------------------------

async function main() {
  if (process.argv.includes('--clean')) {
    await fs.rm(CACHE_DIR, { recursive: true, force: true });
    log('nettoyage', 'cache supprimé');
  }

  console.log('\n▸ Construction des données Malik\n');

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(QURAN_DIR, { recursive: true });

  const morphology = await loadMorphology();

  log('sourates', 'récupération de l’index…');
  const index = await buildSurahIndex();
  await fs.writeFile(
    path.join(DATA_DIR, 'surahs.json'),
    JSON.stringify(index, null, 2),
    'utf8'
  );
  log('sourates', `${index.length} sourates indexées`);

  const roots = await buildRoots(morphology.rootFreq);
  await fs.writeFile(path.join(DATA_DIR, 'roots.json'), JSON.stringify(roots, null, 2), 'utf8');
  log('racines', `${roots.length} racines — 300 premières = ${roots[299]?.coverage}% du Coran`);

  console.log('');
  let totalWords = 0;
  let missingRoot = 0;

  for (const meta of index) {
    const target = path.join(QURAN_DIR, `surah-${meta.number}.json`);

    // Reprise possible : on ne retélécharge pas ce qui existe déjà.
    try {
      await fs.access(target);
      process.stdout.write(`\r  sourate ${String(meta.number).padStart(3)}/114  (déjà présente)   `);
      continue;
    } catch {
      // à construire
    }

    const surah = await buildSurah(meta, morphology);
    for (const v of surah.verses) {
      totalWords += v.words.length;
      missingRoot += v.words.filter((w) => !w.root).length;
    }

    await fs.writeFile(target, JSON.stringify(surah), 'utf8');
    process.stdout.write(
      `\r  sourate ${String(meta.number).padStart(3)}/114  ${meta.nameTranslit.padEnd(22)}`
    );
    await sleep(200); // on reste poli avec l'API
  }

  console.log('\n');
  if (totalWords) {
    const pct = (((totalWords - missingRoot) / totalWords) * 100).toFixed(1);
    log('mot-à-mot', `${totalWords} mots, ${pct}% rattachés à une racine`);
  }
  console.log('\n✓ Données prêtes dans data/\n');
}

main().catch((err) => {
  console.error('\n✗ Échec du pipeline :', err.message);
  process.exit(1);
});
