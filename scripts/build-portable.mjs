/**
 * Construit la version portable de Malik.
 *
 * Produit un dossier autonome — exécutable + contenu — qui tourne depuis une
 * clé USB, sans installation ni droits administrateur, sur toute machine
 * Windows depuis Windows 8.
 *
 * L'exécutable est compilé avec le csc livré avec Windows (.NET Framework 4),
 * ce qui évite d'ajouter une chaîne de compilation au projet.
 *
 * Lancer :  npm run portable
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const SORTIE = path.join(ROOT, 'portable', 'Malik');

const CSC = [
  `${process.env.WINDIR}\\Microsoft.NET\\Framework64\\v4.0.30319\\csc.exe`,
  `${process.env.WINDIR}\\Microsoft.NET\\Framework\\v4.0.30319\\csc.exe`,
];

function log(etape, msg) {
  console.log(`  ${String(etape).padEnd(14)} ${msg}`);
}

async function existe(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function trouverCsc() {
  for (const c of CSC) if (await existe(c)) return c;
  throw new Error(
    'csc.exe introuvable. Il est fourni avec .NET Framework 4, présent sur Windows 8 et suivants.'
  );
}

// ---------------------------------------------------------------------------
// Icône
// ---------------------------------------------------------------------------

/**
 * Fabrique un .ico à partir d'un PNG.
 *
 * Depuis Windows Vista, un fichier ICO peut contenir directement une image PNG :
 * il suffit d'écrire l'en-tête ICONDIR puis les octets du PNG tels quels. Cela
 * évite d'ajouter une bibliothèque de conversion d'images au projet.
 */
async function fabriquerIco(sourcePng, cible, taille) {
  const png = await fs.readFile(sourcePng);

  const entete = Buffer.alloc(6);
  entete.writeUInt16LE(0, 0); // réservé
  entete.writeUInt16LE(1, 2); // type 1 = icône
  entete.writeUInt16LE(1, 4); // une seule image

  const entree = Buffer.alloc(16);
  entree[0] = taille >= 256 ? 0 : taille; // largeur (0 signifie 256)
  entree[1] = taille >= 256 ? 0 : taille; // hauteur
  entree[2] = 0; // palette
  entree[3] = 0; // réservé
  entree.writeUInt16LE(1, 4); // plans
  entree.writeUInt16LE(32, 6); // bits par pixel
  entree.writeUInt32LE(png.length, 8);
  entree.writeUInt32LE(entete.length + entree.length, 12);

  await fs.writeFile(cible, Buffer.concat([entete, entree, png]));
  return entete.length + entree.length + png.length;
}

// ---------------------------------------------------------------------------

const LISEZ_MOI = `Malik — version portable
========================

Double-clique sur Malik.exe.

L'application s'ouvre dans une fenêtre. Une icône apparaît en bas à droite,
près de l'horloge : elle sert à rouvrir la fenêtre, ou à quitter.

Ce qu'il faut savoir
--------------------

  - Rien ne s'installe. Aucune trace n'est laissée dans le registre.
  - Malik.exe et le dossier « app » vont ensemble. Ne les sépare pas.
  - Tu peux poser ce dossier sur une clé USB et l'emporter.
  - Aucun droit administrateur n'est nécessaire.

Ta progression
--------------

Elle est enregistrée par le navigateur de la machine sur laquelle tu lances
Malik — pas dans ce dossier. Sur un autre ordinateur, tu repars donc de zéro.

Pour la transporter : Réglages > Exporter ma progression sur la première
machine, puis Réglages > Restaurer une sauvegarde sur la seconde.

Connexion internet
------------------

Malik fonctionne hors ligne : le Coran, les traductions, les hadiths, les
racines et les douas sont dans le dossier « app ».

Deux choses demandent une connexion la première fois : les récitations audio
et les commentaires (tafsir). Une fois écoutées ou consultées, elles sont
gardées en mémoire par le navigateur.

Si rien ne s'ouvre
------------------

Ouvre toi-même cette adresse dans ton navigateur : http://localhost:5180
(le port peut changer s'il est déjà occupé — l'icône près de l'horloge
affiche l'adresse exacte au survol).
`;

// ---------------------------------------------------------------------------

async function main() {
  console.log('\n▸ Construction de la version portable\n');

  if (!(await existe(path.join(DIST, 'index.html')))) {
    throw new Error('dist/ est absent ou incomplet. Lance « npm run build » d’abord.');
  }

  const csc = await trouverCsc();
  log('compilateur', path.basename(path.dirname(csc)) + '\\csc.exe');

  // Repartir d'un dossier propre : un ancien contenu traînant fausserait le poids.
  await fs.rm(path.join(ROOT, 'portable'), { recursive: true, force: true });
  await fs.mkdir(SORTIE, { recursive: true });

  // 1. Le contenu de l'application
  await fs.cp(DIST, path.join(SORTIE, 'app'), { recursive: true });
  log('contenu', 'dist/ → app/');

  // 2. L'icône
  const ico = path.join(SORTIE, 'app', 'favicon.ico');
  const octets = await fabriquerIco(path.join(ROOT, 'public', 'icon-192.png'), ico, 192);
  log('icône', `favicon.ico (${Math.round(octets / 1024)} Ko)`);

  // 3. L'exécutable
  const exe = path.join(SORTIE, 'Malik.exe');
  execFileSync(
    csc,
    [
      '/nologo',
      '/target:winexe', // pas de fenêtre de console
      '/optimize+',
      '/platform:anycpu',
      `/out:${exe}`,
      `/win32icon:${ico}`,
      '/reference:System.dll',
      '/reference:System.Drawing.dll',
      '/reference:System.Windows.Forms.dll',
      path.join(ROOT, 'packaging', 'Malik.cs'),
    ],
    { stdio: 'inherit' }
  );

  const tailleExe = (await fs.stat(exe)).size;
  log('exécutable', `Malik.exe (${Math.round(tailleExe / 1024)} Ko)`);

  // 4. Le mode d'emploi
  await fs.writeFile(path.join(SORTIE, 'LISEZ-MOI.txt'), LISEZ_MOI, 'utf8');

  // 5. Bilan
  let total = 0;
  async function peser(dir) {
    for (const e of await fs.readdir(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await peser(p);
      else total += (await fs.stat(p)).size;
    }
  }
  await peser(SORTIE);

  console.log('');
  log('total', `${(total / 1024 / 1024).toFixed(1)} Mo`);
  console.log(`\n✓ Version portable prête : ${SORTIE}\n`);
  console.log('  Copie ce dossier entier sur une clé USB, puis double-clique sur Malik.exe.\n');
}

main().catch((e) => {
  console.error('\n✗ Échec :', e.message, '\n');
  process.exit(1);
});
