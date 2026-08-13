/**
 * Transcription phonétique de l'arabe, aux conventions françaises.
 *
 * Pourquoi ne pas reprendre celle de Quran.com : elle est pensée pour un
 * anglophone. Elle écrit « sh » là où un francophone lit « ch », « u » là où il
 * faut lire « ou », « j » là où il faut entendre « dj ». Pour quelqu'un qui
 * apprend à reconnaître les lettres, ces trois écarts suffisent à installer de
 * mauvaises prononciations.
 *
 * Ce module part donc du texte arabe vocalisé — qui contient toute
 * l'information nécessaire — et produit une transcription lisible à voix haute
 * par un francophone, sans rien lui apprendre de faux.
 *
 * Ce n'est pas un système savant. Les translittérations académiques (DMG, ALA-LC)
 * visent la réversibilité ; celle-ci vise la lecture. On garde toutefois les
 * signes diacritiques qui distinguent des lettres réellement différentes —
 * ḥ/h, ṣ/s, ṭ/t, ḍ/d, ẓ/z — sans quoi on ne pourrait plus les repérer.
 */

/**
 * Consonnes : lettre arabe vers son français.
 *
 * Les supports de hamza (أ إ ؤ ئ) ne produisent aucun son propre : la voyelle
 * qu'ils portent est fournie par la marque qui les accompagne. Leur attribuer
 * « a » ou « i » ici doublerait la voyelle — إِنَّ deviendrait « iinna ».
 */
const CONSONNES: Record<string, string> = {
  ء: '',
  آ: 'â',
  أ: '',
  إ: '',
  ؤ: '',
  ئ: '',
  ا: 'a',
  ٱ: '', // alif wasla : la voyelle vient du mot précédent
  ب: 'b',
  ت: 't',
  ث: 'th',
  ج: 'dj', // et non « j », qui se lirait comme dans « jour »
  ح: 'ḥ',
  خ: 'kh',
  د: 'd',
  ذ: 'dh',
  ر: 'r',
  ز: 'z',
  س: 's',
  ش: 'ch', // et non « sh »
  ص: 'ṣ',
  ض: 'ḍ',
  ط: 'ṭ',
  ظ: 'ẓ',
  ع: 'ʿ',
  غ: 'gh',
  ف: 'f',
  ق: 'q',
  ك: 'k',
  ل: 'l',
  م: 'm',
  ن: 'n',
  ه: 'h',
  و: 'w',
  ى: 'â',
  ي: 'y',
  ة: '', // tâ marbûta : muette à la pause, la voyelle précédente suffit
};

/**
 * Le nom divin.
 *
 * Il porte un alif suscrit rarement écrit, si bien que les règles générales
 * donneraient « allah » au lieu de « Allâh ». Il se rencontre aussi précédé
 * d'une particule collée — بِ, لِ, وَ, فَ — qu'il faut transcrire avant lui :
 * لِلَّهِ se dit « lillâhi », pas « li Allâh ».
 */
/**
 * Formes du nom divin, repérées par leur squelette sans voyelles.
 *
 * Comparer le squelette plutôt que la graphie complète évite d'avoir à prévoir
 * toutes les combinaisons de shadda, d'alif suscrit et d'alif wasla : لِلَّهِ,
 * لِلّٰهِ et لله se réduisent tous à « لله ».
 */
const FORMES_DIVINES: Record<string, string> = {
  الله: 'Allâh',
  لله: 'lillâh',
  بالله: 'billâh',
  والله: 'wallâh',
  فالله: 'fallâh',
  تالله: 'tallâh',
  كالله: 'kallâh',
  اللهم: 'Allâhoumma',
};

/** Transcrit le nom divin, avec sa particule collée et sa voyelle finale. */
function transcrireNomDivin(mot: string): string | null {
  const squelette = mot
    .replace(/[ً-ٰٕۖ-ۭـ]/g, '')
    .replace(/[آأإٱ]/g, 'ا');

  const base = FORMES_DIVINES[squelette];
  if (!base) return null;

  // « Allâhoumma » est un vocatif figé : il ne prend pas de désinence.
  if (squelette === 'اللهم') return base;

  // La voyelle de cas se lit sur la dernière marque du mot.
  const marques = mot.match(/[ًٌٍَُِ]/g);
  const derniere = marques ? marques[marques.length - 1] : null;
  return base + sonVoyelle(derniere);
}

/** Les quatorze lettres solaires : le « l » de « al- » s'y assimile. */
const SOLAIRES = new Set([
  'ت', 'ث', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ل', 'ن',
]);

const FATHA = 'َ';
const DAMMA = 'ُ';
const KASRA = 'ِ';
const SUKUN = 'ْ';
const SHADDA = 'ّ';
const TANWIN_FATH = 'ً';
const TANWIN_DAMM = 'ٌ';
const TANWIN_KASR = 'ٍ';
const ALIF_SUP = 'ٰ'; // petit alif suscrit
const MADDA = 'ٓ';

const VOYELLES = new Set([FATHA, DAMMA, KASRA, TANWIN_FATH, TANWIN_DAMM, TANWIN_KASR]);
const MARQUES = new Set([
  FATHA, DAMMA, KASRA, SUKUN, SHADDA, TANWIN_FATH, TANWIN_DAMM, TANWIN_KASR,
  ALIF_SUP, MADDA,
]);

/** Signes de récitation et ornements, sans valeur phonétique ici. */
const A_IGNORER = /[ؐ-ؚۖ-ۭـࣰ-ࣿ]/;

interface Segment {
  lettre: string;
  shadda: boolean;
  voyelle: string | null;
  sukun: boolean;
  alifSuscrit: boolean;
}

/** Découpe le mot en lettres, chacune avec les marques qui la suivent. */
function segmenter(texte: string): Segment[] {
  const segments: Segment[] = [];

  for (const c of texte.normalize('NFC')) {
    if (A_IGNORER.test(c)) continue;

    if (MARQUES.has(c)) {
      const dernier = segments[segments.length - 1];
      if (!dernier) continue;
      if (c === SHADDA) dernier.shadda = true;
      else if (c === SUKUN) dernier.sukun = true;
      else if (c === ALIF_SUP) dernier.alifSuscrit = true;
      else if (VOYELLES.has(c)) dernier.voyelle = c;
      continue;
    }

    if (CONSONNES[c] !== undefined) {
      segments.push({ lettre: c, shadda: false, voyelle: null, sukun: false, alifSuscrit: false });
    }
  }

  return segments;
}

function sonVoyelle(v: string | null): string {
  switch (v) {
    case FATHA: return 'a';
    case DAMMA: return 'ou'; // et non « u »
    case KASRA: return 'i';
    case TANWIN_FATH: return 'an';
    case TANWIN_DAMM: return 'oun';
    case TANWIN_KASR: return 'in';
    default: return '';
  }
}

/**
 * Transcrit un mot arabe vocalisé.
 *
 * Traite au passage les trois cas qui, non gérés, rendent la transcription
 * fausse à l'oreille : l'allongement (fatha + alif donne « â », pas « aa »),
 * l'assimilation de l'article devant une lettre solaire (ash-chams, pas
 * al-chams), et la shadda qui double la consonne.
 */
export function phonetiqueMot(arabe: string): string {
  const nettoye = arabe.normalize('NFC').trim();

  const divin = transcrireNomDivin(nettoye);
  if (divin) return divin;

  const segs = segmenter(nettoye);
  if (segs.length === 0) return '';

  let sortie = '';

  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    const suivant = segs[i + 1];
    const prec = segs[i - 1];

    // --- Article défini ---------------------------------------------------
    // ال suivi d'une consonne : « al- » devant une lunaire, assimilé devant
    // une solaire. Dans le cas solaire on n'émet que la voyelle : la lettre
    // suivante porte une shadda qui produira d'elle-même le doublement.
    if ((s.lettre === 'ا' || s.lettre === 'ٱ') && suivant?.lettre === 'ل' && segs[i + 2]) {
      const apres = segs[i + 2];
      const debutMot = i === 0;

      if (SOLAIRES.has(apres.lettre)) sortie += debutMot ? 'a' : '';
      else sortie += debutMot ? 'al-' : 'l-';

      i += 1; // alif et lâm consommés
      continue;
    }

    // --- Alif instable en tête de mot -------------------------------------
    // ٱ ne porte pas de voyelle propre : dans un enchaînement elle s'élide,
    // mais un mot isolé a besoin d'une voyelle d'appui, sans quoi ٱهْدِنَا se
    // lirait « hdinâ ». Cette voyelle est « i », sauf si la première consonne
    // vocalisée porte une damma — auquel cas c'est « ou ».
    //
    // Ce cas vient APRÈS celui de l'article : ٱلْحَمْدُ commence lui aussi par
    // une wasla, mais c'est l'article qui décide de sa transcription.
    if (i === 0 && s.lettre === 'ٱ' && !s.voyelle) {
      const premiereVoyelle = segs.slice(1, 4).find((x) => x.voyelle)?.voyelle;
      sortie += premiereVoyelle === DAMMA ? 'ou' : 'i';
      continue;
    }

    // --- Supports d'allongement -------------------------------------------
    // Un alif, un wâw ou un yâ qui ne porte aucune voyelle allonge la voyelle
    // précédente au lieu de sonner comme consonne. Le sukûn n'est pas toujours
    // écrit sur ces lettres : c'est l'absence de voyelle qui fait foi.
    if (i > 0 && !s.voyelle && !s.shadda) {
      if ((s.lettre === 'ا' || s.lettre === 'ى') && prec.voyelle === FATHA) {
        sortie = remplacerFinale(sortie, 'a', 'â');
        continue;
      }
      if (s.lettre === 'و' && prec.voyelle === DAMMA) {
        sortie = remplacerFinale(sortie, 'ou', 'oû');
        continue;
      }
      if (s.lettre === 'ي' && prec.voyelle === KASRA) {
        sortie = remplacerFinale(sortie, 'i', 'î');
        continue;
      }
      // Alif final après un tanwîn fath : simple support graphique, muet.
      if (s.lettre === 'ا' && prec.voyelle === TANWIN_FATH) continue;
    }

    // --- Consonne ---------------------------------------------------------
    let lettre = CONSONNES[s.lettre] ?? '';
    if (s.shadda) lettre = lettre + lettre;

    sortie += lettre;
    if (s.alifSuscrit) sortie += 'â';
    else sortie += sonVoyelle(s.voyelle);
  }

  return sortie.replace(/-+/g, '-').replace(/^-|-$/g, '');
}

/** Remplace la voyelle finale par sa version longue, si elle est bien là. */
function remplacerFinale(sortie: string, courte: string, longue: string): string {
  if (sortie.endsWith(courte)) return sortie.slice(0, -courte.length) + longue;
  return sortie + longue;
}

/** Transcrit une suite de mots. */
export function phonetique(arabe: string): string {
  return arabe
    .split(/\s+/)
    .map((m) => phonetiqueMot(m))
    .filter(Boolean)
    .join(' ');
}

/**
 * Repère, dans la phonétique, la portion qui correspond à la première lettre —
 * ce qui permet de la mettre en évidence quand on apprend à reconnaître les
 * lettres en début de mot.
 */
export function sonInitial(arabe: string): string {
  const segs = segmenter(arabe);
  for (const s of segs) {
    if (s.lettre === 'ٱ') continue;
    const son = CONSONNES[s.lettre];
    if (son) return son;
  }
  return '';
}
