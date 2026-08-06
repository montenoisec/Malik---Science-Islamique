/**
 * Pipeline des hadiths.
 *
 * Récupère les recueils en français ET en arabe, puis les fusionne pour que
 * chaque hadith s'affiche dans les deux langues.
 *
 * Source : fawazahmed0/hadith-api (agrégat de sunnah.com et d'autres corpus),
 * distribué via le CDN jsDelivr.
 *
 * Sortie : public/data/hadith/{recueil}.json
 *
 * Lancer :  npm run data:hadith
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT_DIR, 'public', 'data', 'hadith');
const CDN = 'https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions';

/**
 * Recueils retenus. On s'en tient aux deux Sahih — les seuls dont
 * l'authenticité de l'ensemble fait consensus — plus deux compilations
 * classiques dont chaque hadith est par ailleurs rapporté dans les Sahih.
 */
const RECUEILS = [
  {
    cle: 'bukhari',
    nom: 'Sahih al-Bukhari',
    auteur: 'Muhammad al-Bukhari (m. 256 H.)',
    note: "Le recueil le plus rigoureux de la Sunna. Tous les hadiths y sont authentiques (sahih).",
    fr: 'fra-bukhari',
    ar: 'ara-bukhari',
  },
  {
    cle: 'muslim',
    nom: 'Sahih Muslim',
    auteur: 'Muslim ibn al-Hajjaj (m. 261 H.)',
    note: "Le second des deux Sahih. Réputé pour la qualité de son classement par thèmes.",
    fr: 'fra-muslim',
    ar: 'ara-muslim',
  },
  {
    cle: 'nawawi',
    nom: 'Les 40 hadiths de an-Nawawi',
    auteur: 'Yahya an-Nawawi (m. 676 H.)',
    note: "42 hadiths choisis, considérés comme les fondements de la religion. Le point de départ classique de l'étudiant.",
    fr: 'fra-nawawi',
    ar: 'ara-nawawi',
  },
  {
    cle: 'qudsi',
    nom: 'Les hadiths qudsi',
    auteur: 'Compilation',
    note: "Paroles rapportées par le Prophète ﷺ mais attribuées à Allah — distinctes du Coran, qui seul est révélation littérale et inimitable.",
    fr: 'fra-qudsi',
    ar: 'ara-qudsi',
  },
];

async function getJSON(url) {
  for (let essai = 0; essai < 4; essai++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Malik/0.1 (build-hadith)' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      if (essai === 3) throw new Error(`${url} — ${err.message}`);
      await new Promise((r) => setTimeout(r, 800 * 2 ** essai));
    }
  }
}

/** Nettoie les artefacts de mise en forme des textes récupérés. */
function nettoyer(texte) {
  if (!texte) return '';
  return texte
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function construire(recueil) {
  process.stdout.write(`  ${recueil.nom.padEnd(30)}`);

  const [fr, ar] = await Promise.all([
    getJSON(`${CDN}/${recueil.fr}.min.json`),
    getJSON(`${CDN}/${recueil.ar}.min.json`).catch(() => null),
  ]);

  // Index arabe par numéro de hadith, pour la fusion.
  const arParNumero = new Map();
  if (ar?.hadiths) {
    for (const h of ar.hadiths) arParNumero.set(String(h.hadithnumber), h.text);
  }

  // Les titres de chapitres vivent dans metadata.sections.
  const sections = fr.metadata?.sections ?? {};

  const hadiths = fr.hadiths
    .map((h) => {
      const texte = nettoyer(h.text);
      if (!texte) return null;

      return {
        n: h.hadithnumber,
        fr: texte,
        ar: nettoyer(arParNumero.get(String(h.hadithnumber))) || null,
        chapitre: sections[String(h.reference?.book)] || null,
        livre: h.reference?.book ?? null,
        grades: (h.grades ?? [])
          .map((g) => ({ par: g.name, grade: g.grade }))
          .filter((g) => g.grade),
      };
    })
    .filter(Boolean);

  const sortie = {
    cle: recueil.cle,
    nom: recueil.nom,
    auteur: recueil.auteur,
    note: recueil.note,
    total: hadiths.length,
    avecArabe: hadiths.filter((h) => h.ar).length,
    hadiths,
  };

  await fs.writeFile(
    path.join(OUT_DIR, `${recueil.cle}.json`),
    JSON.stringify(sortie),
    'utf8'
  );

  console.log(
    `${String(hadiths.length).padStart(5)} hadiths, ${sortie.avecArabe} avec le texte arabe`
  );

  return { cle: recueil.cle, nom: recueil.nom, auteur: recueil.auteur, note: recueil.note, total: hadiths.length };
}

async function main() {
  console.log('\n▸ Construction des recueils de hadiths\n');
  await fs.mkdir(OUT_DIR, { recursive: true });

  const index = [];
  for (const r of RECUEILS) {
    index.push(await construire(r));
  }

  await fs.writeFile(
    path.join(ROOT_DIR, 'data', 'hadith-index.json'),
    JSON.stringify(index, null, 2),
    'utf8'
  );

  console.log(`\n✓ ${index.reduce((n, r) => n + r.total, 0)} hadiths prêts\n`);
}

main().catch((err) => {
  console.error('\n✗ Échec :', err.message);
  process.exit(1);
});
