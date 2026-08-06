/**
 * Prononciation par synthèse vocale.
 *
 * Le navigateur ne sait lire l'arabe que si une voix arabe est installée sur
 * l'appareil. C'est le cas par défaut sur Android, iOS et macOS ; ça ne l'est
 * pas sur Windows, où il faut ajouter le module de langue.
 *
 * En l'absence de voix arabe, on ne prononce RIEN. Laisser une voix française
 * lire un texte arabe produirait une prononciation fausse — sur un outil
 * d'apprentissage, c'est pire que le silence.
 */

export type EtatVoix =
  /** Une voix arabe est disponible. */
  | 'prete'
  /** Le navigateur gère la synthèse, mais aucune voix arabe n'est installée. */
  | 'sans-voix-arabe'
  /** Le navigateur ne gère pas la synthèse vocale. */
  | 'non-supportee'
  /** Détection en cours. */
  | 'inconnu';

export interface Voix {
  etat: EtatVoix;
  nom: string | null;
}

let voixArabe: SpeechSynthesisVoice | null = null;

function chercherVoixArabe(): SpeechSynthesisVoice | null {
  const voix = speechSynthesis.getVoices();
  // On accepte n'importe quelle variante régionale (ar-SA, ar-EG, ar-001…).
  return voix.find((v) => /^ar(-|$)/i.test(v.lang)) ?? null;
}

/**
 * Détecte la disponibilité d'une voix arabe.
 *
 * `getVoices()` renvoie souvent une liste vide au premier appel : les voix
 * arrivent de façon asynchrone. On attend l'événement, avec un délai de garde
 * pour ne pas rester bloqué sur les navigateurs qui ne l'émettent jamais.
 */
export function detecterVoix(): Promise<Voix> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve({ etat: 'non-supportee', nom: null });
  }

  return new Promise((resolve) => {
    const conclure = () => {
      voixArabe = chercherVoixArabe();
      resolve(
        voixArabe
          ? { etat: 'prete', nom: voixArabe.name }
          : { etat: 'sans-voix-arabe', nom: null }
      );
    };

    if (speechSynthesis.getVoices().length > 0) return conclure();

    const surChangement = () => {
      speechSynthesis.removeEventListener('voiceschanged', surChangement);
      conclure();
    };
    speechSynthesis.addEventListener('voiceschanged', surChangement);

    // Certains navigateurs n'émettent jamais l'événement.
    setTimeout(() => {
      speechSynthesis.removeEventListener('voiceschanged', surChangement);
      conclure();
    }, 1500);
  });
}

/**
 * Prononce un texte arabe. Sans effet si aucune voix arabe n'est disponible.
 *
 * `cancel()` d'abord : en survolant un tableau, on déclenche vite une dizaine
 * de demandes, et sans cela elles s'empileraient au lieu de se remplacer.
 */
export function prononcer(texte: string, { lent = true } = {}): void {
  if (!voixArabe) return;

  speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(texte);
  u.voice = voixArabe;
  u.lang = voixArabe.lang;
  u.rate = lent ? 0.75 : 1;
  u.pitch = 1;
  speechSynthesis.speak(u);
}

export function stopper(): void {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/** Marche à suivre pour installer une voix arabe, selon la plateforme. */
export function commentInstaller(): string {
  const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent;

  if (/Windows/i.test(ua)) {
    return (
      'Sur Windows : Paramètres → Heure et langue → Langue et région → ' +
      'Ajouter une langue → Arabe → cocher « Synthèse vocale » à l’installation. ' +
      'Redémarre ensuite le navigateur.'
    );
  }
  if (/Android/i.test(ua)) {
    return 'Sur Android : Paramètres → Système → Langues → Synthèse vocale → installer les données de la voix arabe.';
  }
  if (/iPhone|iPad|Mac OS X/i.test(ua)) {
    return 'Sur iPhone, iPad ou Mac : Réglages → Accessibilité → Contenu énoncé → Voix → ajouter l’arabe.';
  }
  return 'Installe une voix arabe dans les réglages de synthèse vocale de ton système, puis redémarre le navigateur.';
}
