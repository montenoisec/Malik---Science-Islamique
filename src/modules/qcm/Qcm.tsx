import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  composerSerie,
  REGLAGES_DEFAUT,
  type Question,
  type Reglages,
  type Theme,
} from '@/lib/qcm';
import { LETTRES } from '@/data/alphabet';
import { RACINES } from '@/data/racines-fr';
import { addCard, db, getSetting, setSetting } from '@/lib/db';
import { newCard, review } from '@/lib/srs';
import { detecterVoix, prononcer, type Voix } from '@/lib/voix';
import { Badge, Button, Card, PageTitle, ProgressBar, cx } from '@/components/ui';

type Etape = 'reglages' | 'en-cours' | 'bilan';

interface Resultat {
  question: Question;
  reponseDonnee: string;
  juste: boolean;
}

export default function Qcm() {
  const [etape, setEtape] = useState<Etape>('reglages');
  const [reglages, setReglages] = useState<Reglages>(REGLAGES_DEFAUT);
  const [serie, setSerie] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [choix, setChoix] = useState<string | null>(null);
  const [resultats, setResultats] = useState<Resultat[]>([]);
  const [voix, setVoix] = useState<Voix>({ etat: 'inconnu', nom: null });

  useEffect(() => {
    void detecterVoix().then(setVoix);
    void getSetting<Reglages>('qcm.reglages', REGLAGES_DEFAUT).then(setReglages);
  }, []);

  const question = serie[index];

  function demarrer() {
    const s = composerSerie(reglages);
    if (s.length === 0) return;
    setSerie(s);
    setIndex(0);
    setChoix(null);
    setResultats([]);
    setEtape('en-cours');
    void setSetting('qcm.reglages', reglages);
  }

  /**
   * Enregistre la réponse.
   *
   * Une erreur ajoute l'item à la file de révision et le note comme oublié :
   * le QCM ne se contente pas de mesurer, il alimente le travail de fond.
   */
  const repondre = useCallback(
    async (idProposition: string) => {
      if (!question || choix !== null) return;
      setChoix(idProposition);

      const juste = idProposition === question.bonneReponse;
      setResultats((r) => [...r, { question, reponseDonnee: idProposition, juste }]);

      const { kind, valeur } = question.ref;
      const id = `${kind}:${valeur}`;
      const existante = await db.cards.get(id);

      if (!existante) {
        await addCard(kind, valeur);
      }
      const carte = await db.cards.get(id);
      if (carte) {
        await db.cards.update(id, {
          srs: review(carte.srs ?? newCard(), juste ? 'correct' : 'oublie'),
        });
      }
    },
    [question, choix]
  );

  function suivante() {
    setChoix(null);
    if (index + 1 >= serie.length) setEtape('bilan');
    else setIndex((i) => i + 1);
  }

  // Raccourcis clavier : 1-4 pour répondre, entrée pour enchaîner.
  useEffect(() => {
    if (etape !== 'en-cours') return;
    function onKey(e: KeyboardEvent) {
      if (choix !== null) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          suivante();
        }
        return;
      }
      const n = Number(e.key);
      if (question && n >= 1 && n <= question.propositions.length) {
        e.preventDefault();
        void repondre(question.propositions[n - 1].id);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ------------------------------------------------------------------ écrans

  if (etape === 'reglages') {
    return (
      <EcranReglages
        reglages={reglages}
        onChange={setReglages}
        onDemarrer={demarrer}
        voix={voix}
      />
    );
  }

  if (etape === 'bilan') {
    return <EcranBilan resultats={resultats} onRecommencer={() => setEtape('reglages')} />;
  }

  if (!question) return null;

  return (
    <>
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm text-[var(--fg-muted)]">
          <button onClick={() => setEtape('reglages')} className="hover:text-[var(--fg)]">
            ← Quitter
          </button>
          <span className="tabular-nums">
            {index + 1} / {serie.length}
            <span className="ml-3 text-[var(--accent)]">
              {resultats.filter((r) => r.juste).length} ✓
            </span>
          </span>
        </div>
        <ProgressBar value={index} max={serie.length} label="Progression du QCM" />
      </div>

      <CarteQuestion
        question={question}
        choix={choix}
        onRepondre={repondre}
        peutParler={voix.etat === 'prete'}
      />

      {choix !== null && (
        <Button variant="primary" className="mt-5 w-full" size="lg" onClick={suivante}>
          {index + 1 >= serie.length ? 'Voir le bilan' : 'Question suivante'}
          <span className="ml-2 opacity-60">(entrée)</span>
        </Button>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

function CarteQuestion({
  question,
  choix,
  onRepondre,
  peutParler,
}: {
  question: Question;
  choix: string | null;
  onRepondre: (id: string) => void;
  peutParler: boolean;
}) {
  const repondu = choix !== null;
  const juste = choix === question.bonneReponse;

  return (
    <>
      <Card>
        <div className="mb-4 flex items-center gap-2">
          <Badge>{question.theme === 'lettre' ? 'Lettre' : 'Racine'}</Badge>
          {repondu && (
            <Badge tone={juste ? 'accent' : 'warn'}>{juste ? 'juste ✓' : 'à revoir'}</Badge>
          )}
        </div>

        <p className="text-sm text-[var(--fg-muted)]">{question.consigne}</p>

        <div className="mt-5 text-center">
          {question.enonceArabe ? (
            <p className="arabic text-6xl leading-tight">{question.enonce}</p>
          ) : (
            <p className="text-3xl font-medium">{question.enonce}</p>
          )}

          {question.enonceSon && (
            <p className="mt-2 text-sm italic text-[var(--accent)]">{question.enonceSon}</p>
          )}

          {peutParler && question.enonceArabe && (
            <Button
              size="sm"
              variant="ghost"
              className="mt-3"
              onClick={() => prononcer(question.enonce)}
            >
              ▶ Écouter
            </Button>
          )}
        </div>
      </Card>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {question.propositions.map((p, i) => {
          const estBonne = p.id === question.bonneReponse;
          const estChoisie = p.id === choix;

          return (
            <li key={p.id}>
              <button
                disabled={repondu}
                onClick={() => onRepondre(p.id)}
                className={cx(
                  'flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition-colors',
                  !repondu && 'border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--accent)]',
                  repondu && estBonne && 'border-[var(--accent)] bg-[var(--accent-soft)]/50',
                  repondu && estChoisie && !estBonne && 'border-red-500/50 bg-red-500/10',
                  repondu && !estBonne && !estChoisie && 'border-[var(--border)] opacity-50'
                )}
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--bg-sunken)] text-xs tabular-nums">
                  {repondu ? (estBonne ? '✓' : estChoisie ? '✗' : i + 1) : i + 1}
                </span>

                <span className="min-w-0 flex-1">
                  <span className={cx('block', p.arabe ? 'arabic text-2xl' : 'text-base')}>
                    {p.texte}
                  </span>
                  {repondu && p.detail && (
                    <span className="mt-0.5 block text-xs text-[var(--fg-muted)]">{p.detail}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {repondu && question.explication && (
        <Card className="mt-4 border-[var(--accent)]/30 bg-[var(--accent-soft)]/25">
          <p className="text-sm leading-relaxed">{question.explication}</p>
        </Card>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

function EcranReglages({
  reglages,
  onChange,
  onDemarrer,
  voix,
}: {
  reglages: Reglages;
  onChange: (r: Reglages) => void;
  onDemarrer: () => void;
  voix: Voix;
}) {
  const nbDifficiles = LETTRES.filter((l) => l.difficile).length;

  const themes: { cle: Theme; nom: string; texte: string }[] = [
    { cle: 'lettres', nom: 'Lettres', texte: `Les 28 lettres et leur son` },
    { cle: 'racines', nom: 'Racines', texte: `${RACINES.length} racines et leur sens` },
    { cle: 'mixte', nom: 'Les deux', texte: 'Alternance lettres et racines' },
  ];

  return (
    <>
      <PageTitle
        titre="QCM"
        sous="Reconnaître dans les deux sens : voir la lettre et retrouver le son, entendre le son et retrouver la lettre."
      />

      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">Sur quoi ?</h2>
        <div className="grid gap-2 sm:grid-cols-3">
          {themes.map((t) => (
            <button
              key={t.cle}
              onClick={() => onChange({ ...reglages, theme: t.cle })}
              className={cx(
                'rounded-2xl border p-3 text-left transition-colors',
                reglages.theme === t.cle
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30'
                  : 'border-[var(--border)] hover:border-[var(--accent)]'
              )}
            >
              <span className="block font-medium">{t.nom}</span>
              <span className="mt-0.5 block text-xs text-[var(--fg-muted)]">{t.texte}</span>
            </button>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">Réglages</h2>

        <label className="mb-4 block">
          <span className="flex items-baseline justify-between text-sm">
            <span>Nombre de questions</span>
            <span className="tabular-nums text-[var(--accent)]">{reglages.nombre}</span>
          </span>
          <input
            type="range"
            min={5}
            max={30}
            step={5}
            value={reglages.nombre}
            onChange={(e) => onChange({ ...reglages, nombre: Number(e.target.value) })}
            className="mt-2 w-full accent-[var(--accent)]"
          />
        </label>

        <label className="mb-4 block">
          <span className="flex items-baseline justify-between text-sm">
            <span>Choix par question</span>
            <span className="tabular-nums text-[var(--accent)]">{reglages.nbChoix}</span>
          </span>
          <input
            type="range"
            min={2}
            max={6}
            step={1}
            value={reglages.nbChoix}
            onChange={(e) => onChange({ ...reglages, nbChoix: Number(e.target.value) })}
            className="mt-2 w-full accent-[var(--accent)]"
          />
        </label>

        {reglages.theme !== 'racines' && (
          <label className="flex items-center justify-between gap-4 text-sm">
            <span>
              Seulement les sons difficiles
              <span className="block text-xs text-[var(--fg-muted)]">
                Les {nbDifficiles} lettres dont le son n’existe pas en français
              </span>
            </span>
            <input
              type="checkbox"
              checked={reglages.seulementDifficiles}
              onChange={(e) => onChange({ ...reglages, seulementDifficiles: e.target.checked })}
              className="h-5 w-5 accent-[var(--accent)]"
            />
          </label>
        )}

        {reglages.theme !== 'lettres' && (
          <label className="mt-4 flex items-center justify-between gap-4 text-sm">
            <span>
              Limiter aux plus fréquentes
              <span className="block text-xs text-[var(--fg-muted)]">
                Les racines les plus utiles d’abord
              </span>
            </span>
            <select
              value={reglages.limiteRacines ?? 0}
              onChange={(e) =>
                onChange({ ...reglages, limiteRacines: Number(e.target.value) || null })
              }
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] px-2 py-1.5 text-sm"
            >
              <option value={0}>Toutes ({RACINES.length})</option>
              <option value={25}>25 premières</option>
              <option value={50}>50 premières</option>
              <option value={100}>100 premières</option>
            </select>
          </label>
        )}
      </Card>

      {voix.etat === 'sans-voix-arabe' && (
        <Card className="mb-4">
          <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
            Aucune voix arabe n’est installée : les questions s’appuieront sur la phonétique
            écrite. Pour activer l’écoute, voir le module{' '}
            <Link to="/alphabet" className="text-[var(--accent)]">
              Alphabet
            </Link>
            .
          </p>
        </Card>
      )}

      <Button variant="primary" size="lg" className="w-full" onClick={onDemarrer}>
        Commencer
      </Button>
    </>
  );
}

// ---------------------------------------------------------------------------

function EcranBilan({
  resultats,
  onRecommencer,
}: {
  resultats: Resultat[];
  onRecommencer: () => void;
}) {
  const justes = resultats.filter((r) => r.juste).length;
  const total = resultats.length;
  const pourcentage = total === 0 ? 0 : Math.round((justes / total) * 100);
  const erreurs = useMemo(() => resultats.filter((r) => !r.juste), [resultats]);

  return (
    <>
      <PageTitle titre="Bilan" />

      <Card className="mb-4 text-center">
        <p className="text-5xl font-semibold tabular-nums">
          {justes}
          <span className="text-2xl text-[var(--fg-muted)]"> / {total}</span>
        </p>
        <ProgressBar className="mt-4" value={pourcentage} label="Score" />
        <p className="mt-3 text-sm text-[var(--fg-muted)]">
          {pourcentage === 100
            ? 'Sans faute. Augmente le nombre de choix pour corser.'
            : pourcentage >= 70
              ? 'Bon niveau. Les erreurs sont déjà dans tes révisions.'
              : 'Les items ratés sont ajoutés à ta file de révision — c’est là que ça se joue.'}
        </p>
      </Card>

      {erreurs.length > 0 && (
        <Card className="mb-4">
          <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">À revoir</h2>
          <ul className="space-y-3">
            {erreurs.map((r, i) => {
              const bonne = r.question.propositions.find(
                (p) => p.id === r.question.bonneReponse
              );
              const donnee = r.question.propositions.find((p) => p.id === r.reponseDonnee);
              return (
                <li key={i} className="rounded-xl bg-[var(--bg-sunken)] p-3">
                  <p className="text-xs text-[var(--fg-muted)]">{r.question.consigne}</p>
                  <p
                    className={cx(
                      'mt-1',
                      r.question.enonceArabe ? 'arabic text-2xl' : 'text-base font-medium'
                    )}
                  >
                    {r.question.enonce}
                  </p>
                  <p className="mt-2 text-sm">
                    <span className="text-red-600 line-through dark:text-red-400">
                      {donnee?.texte}
                    </span>
                    <span className="mx-2 text-[var(--fg-muted)]">→</span>
                    <span className="text-[var(--accent)]">{bonne?.texte}</span>
                  </p>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <div className="flex flex-wrap gap-2">
        <Button variant="primary" onClick={onRecommencer}>
          Nouvelle série
        </Button>
        <Link to="/revision">
          <Button>Réviser mes erreurs</Button>
        </Link>
      </div>
    </>
  );
}
