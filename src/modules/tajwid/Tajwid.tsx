import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CADRE_TAJWID,
  NIVEAUX,
  reglesDuNiveau,
  type Exemple,
  type Regle,
} from '@/data/tajwid';
import { RECITATEURS, urlAudio } from '@/lib/quran';
import { Badge, Button, Card, PageTitle, cx } from '@/components/ui';

/** Récitation lente et articulée : c'est celle qui fait entendre les règles. */
const RECITATEUR =
  RECITATEURS.find((r) => r.cle === 'husary-muallim') ?? RECITATEURS[0];

export default function Tajwid() {
  const [ouverte, setOuverte] = useState<string | null>('voyelles');

  return (
    <>
      <PageTitle
        titre="Apprendre à réciter"
        sous="Chaque règle est ancrée dans une sourate courte que tu connais déjà. Écoute d’abord, nomme ensuite."
      />

      <Card className="mb-6 border-[var(--accent)]/30 bg-[var(--accent-soft)]/20">
        <p className="text-sm leading-relaxed">{CADRE_TAJWID}</p>
      </Card>

      {NIVEAUX.map((niveau) => (
        <section key={niveau.n} className="mb-8">
          <div className="mb-3">
            <h2 className="font-medium">
              <span className="mr-2 text-[var(--fg-muted)]">{niveau.n}.</span>
              {niveau.nom}
            </h2>
            <p className="mt-0.5 text-sm text-[var(--fg-muted)]">{niveau.texte}</p>
          </div>

          <ul className="space-y-2">
            {reglesDuNiveau(niveau.n).map((regle) => (
              <CarteRegle
                key={regle.id}
                regle={regle}
                ouverte={ouverte === regle.id}
                onBasculer={() => setOuverte(ouverte === regle.id ? null : regle.id)}
              />
            ))}
          </ul>
        </section>
      ))}

      <Card>
        <h2 className="mb-2 font-medium">Et ensuite ?</h2>
        <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
          Prends une sourate courte, écoute-la en boucle chez un même récitateur, puis récite en
          même temps que lui. C’est l’imitation qui installe le tajwid, pas la théorie. Le module{' '}
          <Link to="/hifdh" className="text-[var(--accent)]">
            Hifdh
          </Link>{' '}
          te permet de masquer progressivement le texte pendant que tu récites.
        </p>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------------------

function CarteRegle({
  regle,
  ouverte,
  onBasculer,
}: {
  regle: Regle;
  ouverte: boolean;
  onBasculer: () => void;
}) {
  return (
    <Card as="li" className={cx('p-0', ouverte && 'border-[var(--accent)]/40')}>
      <button onClick={onBasculer} className="flex w-full items-start gap-3 p-4 text-left">
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-2">
            <span className="font-medium">{regle.nom}</span>
            <span className="arabic text-sm text-[var(--fg-muted)]">{regle.nomAr}</span>
          </span>
          <span className="mt-1 block text-sm text-[var(--fg-muted)]">{regle.resume}</span>
        </span>
        <span className="shrink-0 text-[var(--fg-muted)]">{ouverte ? '−' : '+'}</span>
      </button>

      {ouverte && (
        <div className="border-t border-[var(--border)] p-4">
          <p className="leading-relaxed">{regle.explication}</p>

          {regle.lettres && (
            <div className="mt-4 rounded-2xl bg-[var(--bg-sunken)] p-3 text-center">
              <p className="text-xs uppercase tracking-wide text-[var(--fg-muted)]">
                Lettres concernées
              </p>
              <p className="arabic mt-1 text-2xl tracking-widest">{regle.lettres}</p>
            </div>
          )}

          {regle.repere && (
            <p className="mt-3 text-sm text-[var(--fg-muted)]">
              <span className="font-medium text-[var(--fg)]">Repère : </span>
              {regle.repere}
            </p>
          )}

          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              Écoute
            </p>
            <ul className="space-y-3">
              {regle.exemples.map((ex, i) => (
                <CarteExemple key={i} exemple={ex} />
              ))}
            </ul>
          </div>

          {regle.piege && (
            <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3">
              <p className="text-xs font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
                Piège du francophone
              </p>
              <p className="mt-1 text-sm leading-relaxed">{regle.piege}</p>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

// ---------------------------------------------------------------------------

function CarteExemple({ exemple }: { exemple: Exemple }) {
  const [enLecture, setEnLecture] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => audio.current?.pause(), []);

  function basculer() {
    if (!audio.current) {
      const a = new Audio(urlAudio(exemple.sourate, exemple.verset, RECITATEUR));
      a.addEventListener('ended', () => setEnLecture(false));
      a.addEventListener('error', () => setEnLecture(false));
      audio.current = a;
    }
    if (enLecture) {
      audio.current.pause();
      audio.current.currentTime = 0;
      setEnLecture(false);
    } else {
      void audio.current.play().then(
        () => setEnLecture(true),
        () => setEnLecture(false)
      );
    }
  }

  return (
    <li className="rounded-2xl bg-[var(--bg-sunken)] p-3">
      <div className="flex items-start gap-3">
        <button
          onClick={basculer}
          aria-label={enLecture ? 'Arrêter' : 'Écouter le verset'}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)] transition-transform active:scale-95"
        >
          {enLecture ? '❚❚' : '▶'}
        </button>

        <div className="min-w-0 flex-1">
          <p className="arabic text-xl leading-loose">{exemple.ar}</p>
          <p className="mt-1 text-xs italic text-[var(--fg-muted)]">{exemple.translit}</p>
          <p className="mt-2 text-sm leading-relaxed">{exemple.ecoute}</p>

          <div className="mt-2 flex items-center gap-2">
            <Badge>
              {exemple.sourate}:{exemple.verset}
            </Badge>
            <Link to={`/coran/${exemple.sourate}?v=${exemple.verset}`}>
              <Button size="sm" variant="ghost">
                Voir dans le Coran →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}
