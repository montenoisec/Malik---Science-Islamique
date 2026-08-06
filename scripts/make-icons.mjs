/**
 * Génère les icônes de l'application.
 *
 * Motif : le « rub' al-hizb » (۞), l'étoile à huit branches formée de deux
 * carrés superposés, qui marque les huitièmes de juz' dans les moushafs.
 *
 * Le PNG est encodé à la main (zlib est dans Node) pour éviter d'ajouter une
 * dépendance de rendu graphique au projet.
 *
 * Lancer :  npm run icons
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');

const FOND = [15, 118, 110]; // teal 700 — l'accent de l'application
const TRAIT = [250, 246, 238]; // parchemin

// ---------------------------------------------------------------------------
// Encodage PNG
// ---------------------------------------------------------------------------

function crc32(buf) {
  let c;
  const table = [];
  for (let n = 0; n < 256; n++) {
    c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  let crc = 0xffffffff;
  for (const b of buf) crc = table[(crc ^ b) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const corps = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(corps));
  return Buffer.concat([len, corps, crc]);
}

/** `pixels` : Uint8Array RGBA de taille width*height*4. */
function encodePNG(pixels, width, height) {
  // Chaque ligne est préfixée de son octet de filtre (0 = aucun).
  const brut = Buffer.alloc(height * (width * 4 + 1));
  for (let y = 0; y < height; y++) {
    brut[y * (width * 4 + 1)] = 0;
    pixels.copy
      ? pixels.copy(brut, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4)
      : Buffer.from(pixels.subarray(y * width * 4, (y + 1) * width * 4)).copy(
          brut,
          y * (width * 4 + 1) + 1
        );
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // 8 bits par canal
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(brut, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// ---------------------------------------------------------------------------
// Dessin
// ---------------------------------------------------------------------------

/** Un point est-il dans un carré tourné de `angle` autour du centre ? */
function dansCarre(x, y, cx, cy, demi, angle) {
  const dx = x - cx;
  const dy = y - cy;
  const cos = Math.cos(-angle);
  const sin = Math.sin(-angle);
  const rx = dx * cos - dy * sin;
  const ry = dx * sin + dy * cos;
  return Math.abs(rx) <= demi && Math.abs(ry) <= demi;
}

function dessiner(taille) {
  const px = Buffer.alloc(taille * taille * 4);
  const c = taille / 2;
  const rayonCoin = taille * 0.22;
  const demiExt = taille * 0.30;
  const demiInt = taille * 0.20;

  // Échantillonnage 3×3 par pixel — sans cela les diagonales crénellent.
  const S = 3;

  for (let y = 0; y < taille; y++) {
    for (let x = 0; x < taille; x++) {
      let dedansFond = 0;
      let dedansTrait = 0;

      for (let sy = 0; sy < S; sy++) {
        for (let sx = 0; sx < S; sx++) {
          const px_ = x + (sx + 0.5) / S;
          const py_ = y + (sy + 0.5) / S;

          // Carré à coins arrondis pour le fond.
          const dx = Math.abs(px_ - c);
          const dy = Math.abs(py_ - c);
          const limite = taille / 2;
          const qx = Math.max(dx - (limite - rayonCoin), 0);
          const qy = Math.max(dy - (limite - rayonCoin), 0);
          if (dx <= limite && dy <= limite && Math.hypot(qx, qy) <= rayonCoin) {
            dedansFond++;
          }

          // Étoile à huit branches = deux carrés à 45°, évidés au centre.
          const a = dansCarre(px_, py_, c, c, demiExt, 0);
          const b = dansCarre(px_, py_, c, c, demiExt, Math.PI / 4);
          const trouA = dansCarre(px_, py_, c, c, demiInt, 0);
          const trouB = dansCarre(px_, py_, c, c, demiInt, Math.PI / 4);
          if ((a || b) && !(trouA && trouB)) dedansTrait++;
        }
      }

      const total = S * S;
      const aFond = dedansFond / total;
      const aTrait = dedansTrait / total;

      // Composition : trait par-dessus fond, le tout par-dessus la transparence.
      const r = FOND[0] * (1 - aTrait) + TRAIT[0] * aTrait;
      const g = FOND[1] * (1 - aTrait) + TRAIT[1] * aTrait;
      const b2 = FOND[2] * (1 - aTrait) + TRAIT[2] * aTrait;

      const i = (y * taille + x) * 4;
      px[i] = Math.round(r);
      px[i + 1] = Math.round(g);
      px[i + 2] = Math.round(b2);
      px[i + 3] = Math.round(aFond * 255);
    }
  }

  return encodePNG(px, taille, taille);
}

// ---------------------------------------------------------------------------

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#0f766e"/>
  <g fill="none" stroke="#faf6ee" stroke-width="6">
    <rect x="20" y="20" width="60" height="60"/>
    <rect x="20" y="20" width="60" height="60" transform="rotate(45 50 50)"/>
  </g>
</svg>
`;

async function main() {
  await fs.mkdir(PUBLIC, { recursive: true });

  for (const taille of [192, 512]) {
    await fs.writeFile(path.join(PUBLIC, `icon-${taille}.png`), dessiner(taille));
    console.log(`  icon-${taille}.png`);
  }

  await fs.writeFile(path.join(PUBLIC, 'favicon.svg'), FAVICON_SVG, 'utf8');
  console.log('  favicon.svg');
  console.log('\n✓ Icônes générées dans public/\n');
}

main().catch((e) => {
  console.error('✗', e.message);
  process.exit(1);
});
