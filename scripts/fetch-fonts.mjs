/**
 * Récupère les polices arabes et les place dans public/fonts/.
 *
 * Elles sont embarquées plutôt que chargées depuis Google Fonts : l'application
 * doit fonctionner hors connexion, et aucune requête ne doit partir vers un
 * tiers pendant la lecture du Coran.
 *
 * Amiri Quran est la police du moushaf : c'est celle qui rend correctement les
 * signes de récitation. Elle ne pèse que 45 Ko une fois sous-ensemblée en arabe.
 *
 * Licence : SIL Open Font License 1.1 (redistribution et embarquement permis).
 *
 * Lancer :  npm run fonts
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FONTS_DIR = path.join(ROOT, 'public', 'fonts');

// Un navigateur moderne est nécessaire pour que Google Fonts serve du woff2
// plutôt que du ttf (trois fois plus lourd).
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const POLICES = [
  { famille: 'Amiri Quran', fichier: 'amiri-quran' },
  { famille: 'Scheherazade New', fichier: 'scheherazade-new' },
];

async function recuperer(police) {
  const url = `https://fonts.googleapis.com/css2?family=${police.famille.replace(/ /g, '+')}&display=swap`;
  const css = await fetch(url, { headers: { 'User-Agent': UA } }).then((r) => {
    if (!r.ok) throw new Error(`HTTP ${r.status} sur ${url}`);
    return r.text();
  });

  const liens = [...css.matchAll(/url\((https:\/\/[^)]+\.woff2)\)/g)].map((m) => m[1]);
  if (liens.length === 0) throw new Error(`Aucun woff2 trouvé pour ${police.famille}`);

  // Google découpe la police par jeu de caractères. Le plus gros fichier est
  // celui qui porte l'arabe ; c'est le seul dont nous ayons besoin.
  let plusGros = null;
  for (const lien of liens) {
    const buf = Buffer.from(
      await fetch(lien, { headers: { 'User-Agent': UA } }).then((r) => r.arrayBuffer())
    );
    if (!plusGros || buf.length > plusGros.length) plusGros = buf;
  }

  const cible = path.join(FONTS_DIR, `${police.fichier}.woff2`);
  await fs.writeFile(cible, plusGros);
  console.log(`  ${police.fichier}.woff2`.padEnd(32) + `${Math.round(plusGros.length / 1024)} Ko`);
}

async function main() {
  console.log('\n▸ Récupération des polices arabes\n');
  await fs.mkdir(FONTS_DIR, { recursive: true });

  for (const p of POLICES) await recuperer(p);

  await fs.writeFile(
    path.join(FONTS_DIR, 'LICENCE.txt'),
    [
      'Amiri Quran — Khaled Hosny et contributeurs',
      'Scheherazade New — SIL International',
      '',
      'Toutes deux distribuées sous SIL Open Font License 1.1,',
      'qui autorise la redistribution et l\'embarquement dans une application.',
      'https://scripts.sil.org/OFL',
      '',
      'Récupérées via Google Fonts par scripts/fetch-fonts.mjs.',
    ].join('\n'),
    'utf8'
  );

  console.log('\n✓ Polices prêtes dans public/fonts/\n');
}

main().catch((e) => {
  console.error('\n✗ Échec :', e.message);
  process.exit(1);
});
