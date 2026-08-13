/**
 * Contrôle du transcripteur phonétique.
 *
 * Chaque cas est un mot dont la prononciation ne prête pas à discussion.
 * On vérifie non pas une chaîne exacte — la transcription est un compromis —
 * mais que les traits qui comptent sont présents : « ch » et non « sh »,
 * « ou » et non « u », les allongements, l'assimilation de l'article,
 * le doublement de la shadda.
 *
 * Lancer :  npm run verifier:phonetique
 */

import { phonetique, phonetiqueMot, sonInitial } from '../src/lib/phonetique.ts';

const CAS = [
  // --- conventions françaises ---------------------------------------------
  { ar: 'شَمْس', attendu: /^chams$/, quoi: 'ش donne « ch », pas « sh »' },
  { ar: 'قُلْ', attendu: /^qoul$/, quoi: 'damma donne « ou », pas « u »' },
  { ar: 'جَنَّة', attendu: /^djanna/, quoi: 'ج donne « dj », pas « j »' },

  // --- allongements --------------------------------------------------------
  { ar: 'قَالَ', attendu: /^qâla$/, quoi: 'fatha + alif donne « â »' },
  { ar: 'نُور', attendu: /^noûr$/, quoi: 'damma + wâw donne « oû »' },
  { ar: 'دِين', attendu: /^dîn$/, quoi: 'kasra + yâ donne « î »' },
  { ar: 'رَحْمَٰن', attendu: /raḥmân$/, quoi: 'alif suscrit donne « â »' },

  // --- shadda --------------------------------------------------------------
  { ar: 'رَبَّنَا', attendu: /^rabbanâ$/, quoi: 'la shadda double la consonne' },
  { ar: 'إِنَّ', attendu: /inna$/, quoi: 'noûn doublé' },

  // --- article défini ------------------------------------------------------
  { ar: 'الْقَمَر', attendu: /^al-qamar$/, quoi: 'lettre lunaire : le lâm s’entend' },
  { ar: 'الشَّمْس', attendu: /^achchams$|^ achchams$/, quoi: 'lettre solaire : le lâm s’assimile' },
  { ar: 'الرَّحِيم', attendu: /^arraḥîm$/, quoi: 'assimilation devant ر' },

  // --- lettres à distinguer -------------------------------------------------
  { ar: 'حَمْد', attendu: /^ḥamd$/, quoi: 'ح distingué de ه' },
  { ar: 'عِلْم', attendu: /^ʿilm$/, quoi: 'ع transcrit' },
  { ar: 'صَلَاة', attendu: /^ṣalâ/, quoi: 'ص distingué de س' },
  { ar: 'ظُلْم', attendu: /^ẓoulm$/, quoi: 'ظ distingué de ز' },
  { ar: 'خَلَقَ', attendu: /^khalaqa$/, quoi: 'خ donne « kh »' },

  // --- tanwîn ---------------------------------------------------------------
  { ar: 'أَحَدٌ', attendu: /adoun$/, quoi: 'tanwîn damm donne « oun »' },
  { ar: 'كُفُوًا', attendu: /an$/, quoi: 'tanwîn fath donne « an »' },

  // --- alif instable en tête de mot -----------------------------------------
  { ar: 'ٱهْدِنَا', attendu: /^ihdinâ$/, quoi: 'voyelle d’appui « i »' },
  { ar: 'ٱسْتَغْفِرْ', attendu: /^istaghfir$/, quoi: 'voyelle d’appui sur un impératif' },

  // --- nom divin avec particule collée --------------------------------------
  { ar: 'لِلَّهِ', attendu: /^lillâhi$/, quoi: 'لِ + nom divin' },
  { ar: 'بِٱللَّهِ', attendu: /^billâhi$/, quoi: 'بِ + nom divin' },
];

console.log('\n▸ Contrôle du transcripteur phonétique\n');

let echecs = 0;
for (const c of CAS) {
  const obtenu = phonetiqueMot(c.ar);
  const ok = c.attendu.test(obtenu);
  if (!ok) echecs++;
  console.log(
    `  ${ok ? '✓' : '✗'} ${c.ar.padEnd(12)} → ${obtenu.padEnd(14)} ${ok ? '' : '  ATTENDU ' + c.attendu} ${c.quoi}`
  );
}

console.log('\n  Phrases complètes :');
for (const p of [
  'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
  'قُلْ هُوَ ٱللَّهُ أَحَدٌ',
  'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
]) {
  console.log(`    ${p}`);
  console.log(`      → ${phonetique(p)}`);
}

console.log('\n  Son initial (repérage de la première lettre) :');
for (const m of ['شَمْس', 'قُلْ', 'عِلْم', 'ٱللَّه']) {
  console.log(`    ${m.padEnd(10)} commence par « ${sonInitial(m)} »`);
}

if (echecs > 0) {
  console.error(`\n✗ ${echecs} cas en échec sur ${CAS.length}\n`);
  process.exit(1);
}
console.log(`\n✓ ${CAS.length} cas vérifiés\n`);
