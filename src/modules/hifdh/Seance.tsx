import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  chargerSourate,
  metaSourate,
  RECITATEURS,
  urlAudio,
  type Sourate,
} from '@/lib/quran';
import { addCard, db, markMemorized, removeCard } from '@/lib/db';
import { Badge, Button, Card, Chargement, Erreur, ProgressBar, cx } from '@/components/ui';

/**
 * Séance de mémorisation.
 *
 * Le principe : on masque une part croissante des mots du verset. À 0 %, on
 * lit ; à 100 %, on récite de mémoire. Cliquer sur un mot masqué le dévoile —
 * ce qui permet de se débloquer sans tout révéler.
 */
export default function Seance() {
  const { sourate } = useParams();
  const numero = Number(sourate);
  const meta = metaSourate(numero);

  const [data, setData] = useState<Sourate | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [masquage, setMasquage] = useState(40);
  const [devoiles, setDevoiles] = useState<Set<number>>(new Set());
  const [recitateur] = useState(RECITATEURS[0]);

  const entree = useLiveQuery(() => db.hifdh.get(numero), [numero]);
  const memorises = useMemo(() => new Set(entree?.memorized ?? []), [entree]);

  useEffect(() => {
    if (!meta) {
      setErreur(`La sourate ${sourate} n'existe pas.`);
      return;
    }
    let vivant = true;
    chargerSourate(numero)
      .then((s) => vivant && setData(s))
      .catch((e: Error) => vivant && setErreur(e.message));
    return () => {
      vivant = false;
    };
  }, [numero, meta, sourate]);

  const verset = data?.verses[index];

  // Chaque changement de verset repart d'un masquage propre.
  useEffect(() => {
    setDevoiles(new Set());
  }, [index, masquage]);

  if (erreur) return <Erreur message={erreur} />;
  if (!meta || !data || !verset) return <Chargement quoi="Chargement de la sourate" />;

  const estMemorise = memorises.has(verset.n);

  /**
   * Choix déterministe des mots masqués : à taux égal, le même verset masque
   * toujours les mêmes mots. Sans cela, chaque rendu React redistribuerait les
   * trous et rendrait l'exercice inutilisable.
   */
  const masques = choisirMasques(verset.words.length, masquage, verset.n);

  return (
    <div className="pb-8">
      {/* En-tête */}
      <div className="mb-5 flex items-center gap-3">
        <Link
          to="/hifdh"
          className="rounded-lg px-2 py-1 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]"
        >
          ←
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-semibold">{meta.nameTranslit}</h1>
          <p className="text-xs text-[var(--fg-muted)]">
            {memorises.size} / {meta.verses} versets mémorisés
          </p>
        </div>
        <Link to={`/coran/${numero}?v=${verset.n}`}>
          <Button size="sm" variant="ghost" title="Voir dans le lecteur">
            ❁ Lire
          </Button>
        </Link>
      </div>

      <ProgressBar className="mb-6" value={memorises.size} max={meta.verses} label="Progression" />

      {/* Réglage du masquage */}
      <Card className="mb-5">
        <label className="block">
          <span className="flex items-baseline justify-between text-sm">
            <span className="font-medium">Masquage</span>
            <span className="tabular-nums text-[var(--accent)]">{masquage} %</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={masquage}
            onChange={(e) => setMasquage(Number(e.target.value))}
            className="mt-2 w-full accent-[var(--accent)]"
          />
          <span className="mt-1 block text-xs text-[var(--fg-muted)]">
            {masquage === 0
              ? 'Lecture simple, rien n’est caché.'
              : masquage === 100
                ? 'Récitation intégrale de mémoire.'
                : 'Clique sur un mot caché pour le dévoiler.'}
          </span>
        </label>
      </Card>

      {/* Le verset */}
      <Card className="mb-5">
        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-full bg-[var(--bg-sunken)] px-2.5 py-0.5 text-xs tabular-nums text-[var(--fg-muted)]">
            {numero}:{verset.n}
          </span>
          {estMemorise && <Badge tone="accent">mémorisé ✓</Badge>}
          <span className="flex-1" />
          <BoutonAudio sourate={numero} verset={verset.n} recitateur={recitateur} />
        </div>

        <p className="arabic arabic-verse flex flex-row-reverse flex-wrap justify-end gap-x-3 gap-y-1">
          {verset.words.map((m, i) => {
            const cache = masques.has(i) && !devoiles.has(i);
            return (
              <button
                key={i}
                onClick={() =>
                  cache && setDevoiles((d) => new Set(d).add(i))
                }
                disabled={!cache}
                className={cx(
                  'rounded transition-all',
                  cache
                    ? 'bg-[var(--bg-sunken)] text-transparent select-none hover:bg-[var(--accent-soft)]'
                    : 'cursor-default'
                )}
                aria-label={cache ? 'Mot masqué — cliquer pour dévoiler' : m.ar}
              >
                {m.ar}
              </button>
            );
          })}
        </p>

        <p className="mt-5 border-t border-[var(--border)] pt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
          {verset.fr.hamidullah ?? verset.fr.maash}
        </p>
      </Card>

      {/* Actions */}
      <div className="mb-5 flex flex-wrap gap-2">
        <Button
          variant={estMemorise ? 'secondary' : 'primary'}
          onClick={async () => {
            await markMemorized(numero, verset.n, !estMemorise);
            const ref = `${numero}:${verset.n}`;
            if (estMemorise) await removeCard('verset', ref);
            else await addCard('verset', ref);
          }}
        >
          {estMemorise ? '✓ Marqué comme mémorisé' : 'Je le connais'}
        </Button>
        <Button variant="ghost" onClick={() => setDevoiles(new Set(verset.words.map((_, i) => i)))}>
          Tout dévoiler
        </Button>
      </div>

      {/* Navigation entre versets */}
      <div className="flex items-center justify-between gap-3">
        <Button disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          ← Précédent
        </Button>
        <span className="text-sm tabular-nums text-[var(--fg-muted)]">
          {index + 1} / {data.verses.length}
        </span>
        <Button
          disabled={index >= data.verses.length - 1}
          onClick={() => setIndex((i) => i + 1)}
        >
          Suivant →
        </Button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

/**
 * Sélectionne les indices à masquer.
 *
 * Le tirage est pseudo-aléatoire mais reproductible : une graine dérivée du
 * numéro de verset et du taux garantit la stabilité entre deux rendus.
 */
function choisirMasques(nbMots: number, taux: number, graine: number): Set<number> {
  const cible = Math.round((nbMots * taux) / 100);
  const masques = new Set<number>();
  if (cible === 0) return masques;
  if (cible >= nbMots) {
    for (let i = 0; i < nbMots; i++) masques.add(i);
    return masques;
  }

  // Générateur congruentiel linéaire — suffisant et déterministe.
  let etat = (graine * 9301 + taux * 49297) % 233280;
  const suivant = () => {
    etat = (etat * 9301 + 49297) % 233280;
    return etat / 233280;
  };

  while (masques.size < cible) {
    masques.add(Math.floor(suivant() * nbMots));
  }
  return masques;
}

// ---------------------------------------------------------------------------

function BoutonAudio({
  sourate,
  verset,
  recitateur,
}: {
  sourate: number;
  verset: number;
  recitateur: (typeof RECITATEURS)[number];
}) {
  const [enLecture, setEnLecture] = useState(false);
  const ref = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    ref.current?.pause();
    ref.current = null;
    setEnLecture(false);
  }, [sourate, verset]);

  useEffect(() => () => ref.current?.pause(), []);

  function basculer() {
    if (!ref.current) {
      const a = new Audio(urlAudio(sourate, verset, recitateur));
      a.addEventListener('ended', () => setEnLecture(false));
      a.addEventListener('error', () => setEnLecture(false));
      ref.current = a;
    }
    if (enLecture) {
      ref.current.pause();
      setEnLecture(false);
    } else {
      void ref.current.play().then(
        () => setEnLecture(true),
        () => setEnLecture(false)
      );
    }
  }

  return (
    <button
      onClick={basculer}
      aria-label={enLecture ? 'Pause' : 'Écouter'}
      className="rounded-lg px-2 py-1 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--accent)]"
    >
      {enLecture ? '❚❚' : '▶'}
    </button>
  );
}
