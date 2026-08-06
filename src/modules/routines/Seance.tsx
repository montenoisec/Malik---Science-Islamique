import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { basculerEtape, db, reinitialiserJour, serieRoutine, todayKey } from '@/lib/db';
import { decrire, MOMENTS, type Routine } from '@/lib/routines';
import { Badge, Button, Card, Chargement, ProgressBar, Vide, cx } from '@/components/ui';

export default function SeanceRoutine() {
  const { id } = useParams();
  const navigate = useNavigate();

  const routine = useLiveQuery(() => (id ? db.routines.get(id) : undefined), [id]);
  const log = useLiveQuery(
    () => (id ? db.routineLogs.get(`${id}|${todayKey()}`) : undefined),
    [id]
  );
  const [serie, setSerie] = useState(0);

  useEffect(() => {
    if (id) void serieRoutine(id).then(setSerie);
  }, [id, log]);

  const faites = useMemo(() => new Set(log?.faites ?? []), [log]);

  if (routine === undefined) return <Chargement quoi="Chargement de la routine" />;
  if (routine === null) {
    return <Vide titre="Cette routine n’existe plus." />;
  }

  const total = routine.etapes.length;
  const terminee = faites.size >= total && total > 0;
  const moment = MOMENTS.find((m) => m.cle === routine.moment);

  return (
    <>
      {/* En-tête */}
      <div className="mb-5 flex items-center gap-3">
        <Link
          to="/routines"
          className="rounded-lg px-2 py-1 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]"
        >
          ←
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-semibold">
            <span aria-hidden className="mr-2 text-[var(--accent)]">
              {moment?.icone}
            </span>
            {routine.nom}
          </h1>
          <p className="text-xs text-[var(--fg-muted)]">
            {faites.size} / {total} étapes
            {serie > 0 && ` · ${serie} jour${serie > 1 ? 's' : ''} d’affilée`}
          </p>
        </div>
        <Link to={`/routines/${routine.id}/modifier`}>
          <Button size="sm" variant="ghost" title="Modifier">
            ✎
          </Button>
        </Link>
      </div>

      <ProgressBar className="mb-6" value={faites.size} max={total} label="Progression" />

      {terminee && (
        <Card className="mb-6 border-[var(--accent)]/50 bg-[var(--accent-soft)]/25 text-center">
          <p className="text-2xl">✓</p>
          <p className="mt-2 font-medium">Routine terminée pour aujourd’hui.</p>
          {serie > 1 && (
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              {serie} jours d’affilée. C’est la régularité qui compte.
            </p>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button onClick={() => navigate('/routines')}>Retour aux routines</Button>
            <Button variant="ghost" onClick={() => reinitialiserJour(routine.id)}>
              Recommencer
            </Button>
          </div>
        </Card>
      )}

      {total === 0 ? (
        <Vide titre="Cette routine n’a aucune étape.">
          <Link to={`/routines/${routine.id}/modifier`} className="text-[var(--accent)]">
            En ajouter
          </Link>
        </Vide>
      ) : (
        <ol className="space-y-3">
          {routine.etapes.map((etape, i) => (
            <EtapeCarte
              key={etape.id}
              routine={routine}
              etape={etape}
              index={i}
              faite={faites.has(etape.id)}
              total={total}
            />
          ))}
        </ol>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

function EtapeCarte({
  routine,
  etape,
  index,
  faite,
  total,
}: {
  routine: Routine;
  etape: Routine['etapes'][number];
  index: number;
  faite: boolean;
  total: number;
}) {
  const d = decrire(etape);

  /**
   * Compteur de répétitions, local à la session.
   * Il n'est pas persisté : reprendre une routine le lendemain doit repartir
   * de zéro, et personne ne veut retrouver « 17/33 » d'hier soir.
   */
  const [compte, setCompte] = useState(0);
  const compteur = etape.repetitions > 1 && !d.action;

  useEffect(() => {
    if (faite) setCompte(etape.repetitions);
  }, [faite, etape.repetitions]);

  async function marquer() {
    await basculerEtape(routine.id, etape.id, total);
  }

  async function incrementer() {
    const suivant = compte + 1;
    setCompte(suivant);
    if (suivant >= etape.repetitions && !faite) await marquer();
  }

  return (
    <Card
      as="li"
      className={cx(
        'transition-colors',
        faite && 'border-[var(--accent)]/40 bg-[var(--accent-soft)]/15'
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={marquer}
          aria-label={faite ? 'Marquer comme non fait' : 'Marquer comme fait'}
          className={cx(
            'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs transition-colors',
            faite
              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
              : 'border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--accent)]'
          )}
        >
          {faite ? '✓' : index + 1}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className={cx('text-sm font-medium', faite && 'text-[var(--fg-muted)] line-through')}>
              {d.titre}
            </p>
            {etape.repetitions > 1 && <Badge tone="accent">×{etape.repetitions}</Badge>}
          </div>

          {d.ar && <p className="arabic arabic-verse mt-3">{d.ar}</p>}

          {d.translit && d.translit !== d.titre && (
            <p className="mt-2 text-sm italic leading-relaxed text-[var(--fg-muted)]">
              {d.translit}
            </p>
          )}

          {d.fr && <p className="mt-2 text-sm leading-relaxed">{d.fr}</p>}

          {d.source && <p className="mt-2 text-xs text-[var(--fg-muted)]">{d.source}</p>}

          {/* Compteur */}
          {compteur && !faite && (
            <div className="mt-4 flex items-center gap-3">
              <button
                onClick={incrementer}
                className="rounded-xl bg-[var(--accent)] px-6 py-3 text-lg font-semibold tabular-nums text-[var(--accent-fg)] transition-transform active:scale-95"
              >
                {compte} / {etape.repetitions}
              </button>
              <span className="text-xs text-[var(--fg-muted)]">Touche pour compter</span>
              {compte > 0 && (
                <button
                  onClick={() => setCompte(0)}
                  className="ml-auto text-xs text-[var(--fg-muted)] hover:text-[var(--fg)]"
                >
                  remettre à zéro
                </button>
              )}
            </div>
          )}

          {/* Étape qui renvoie ailleurs */}
          {d.action && d.lien && !faite && (
            <div className="mt-3 flex gap-2">
              <Link to={d.lien}>
                <Button size="sm">Ouvrir →</Button>
              </Link>
              <Button size="sm" variant="ghost" onClick={marquer}>
                Marquer comme fait
              </Button>
            </div>
          )}

          {/* Étape simple, sans répétition */}
          {!compteur && !d.action && !faite && (
            <Button size="sm" className="mt-3" onClick={marquer}>
              Fait
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
