import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  db,
  enregistrerRoutine,
  supprimerRoutine,
  todayKey,
} from '@/lib/db';
import {
  dureeEstimee,
  MODELES,
  MOMENTS,
  type Routine,
} from '@/lib/routines';
import { Badge, Button, Card, PageTitle, ProgressBar, Vide, cx } from '@/components/ui';

export default function Routines() {
  const navigate = useNavigate();
  const [modelesOuverts, setModelesOuverts] = useState(false);

  const routines = useLiveQuery(() => db.routines.toArray(), []);
  const logs = useLiveQuery(
    () => db.routineLogs.where('date').equals(todayKey()).toArray(),
    []
  );

  const parRoutine = useMemo(
    () => new Map((logs ?? []).map((l) => [l.routineId, l])),
    [logs]
  );

  if (!routines) return null;

  const actives = routines.filter((r) => r.active);
  const inactives = routines.filter((r) => !r.active);

  async function installerModele(cle: string) {
    const m = MODELES.find((x) => x.cle === cle);
    if (!m) return;

    const routine: Routine = {
      id: `r${Date.now().toString(36)}`,
      nom: m.nom,
      moment: m.moment,
      etapes: m.construire(),
      active: true,
      creeLe: Date.now(),
    };
    await enregistrerRoutine(routine);
    setModelesOuverts(false);
    navigate(`/routines/${routine.id}/modifier`);
  }

  async function creerVide() {
    const routine: Routine = {
      id: `r${Date.now().toString(36)}`,
      nom: 'Nouvelle routine',
      moment: 'libre',
      etapes: [],
      active: true,
      creeLe: Date.now(),
    };
    await enregistrerRoutine(routine);
    navigate(`/routines/${routine.id}/modifier`);
  }

  return (
    <>
      <PageTitle
        titre="Mes routines"
        sous="Compose tes suites d’invocations et de lectures, puis déroule-les sans réfléchir."
        actions={
          routines.length > 0 ? (
            <Button size="sm" onClick={creerVide}>
              + Créer
            </Button>
          ) : undefined
        }
      />

      {routines.length === 0 && (
        <Card className="mb-6">
          <p className="font-medium">Commence par un modèle.</p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--fg-muted)]">
            Ils ne contiennent que des invocations dont la source est établie, et restent courts
            à dessein : une routine qu’on tient trois minutes vaut mieux qu’une routine de vingt
            minutes qu’on abandonne au bout d’une semaine. Tu pourras tout modifier ensuite.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => setModelesOuverts(true)}>
              Choisir un modèle
            </Button>
            <Button onClick={creerVide}>Partir de zéro</Button>
          </div>
        </Card>
      )}

      {/* Routines actives */}
      {actives.length > 0 && (
        <ul className="mb-6 space-y-3">
          {actives.map((r) => {
            const log = parRoutine.get(r.id);
            const faites = log?.faites.length ?? 0;
            const total = r.etapes.length;
            const terminee = !!log?.termineeLe;
            const moment = MOMENTS.find((m) => m.cle === r.moment);

            return (
              <Card
                as="li"
                key={r.id}
                className={cx(terminee && 'border-[var(--accent)]/50 bg-[var(--accent-soft)]/20')}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span aria-hidden className="text-[var(--accent)]">
                        {moment?.icone}
                      </span>
                      <h2 className="font-medium">{r.nom}</h2>
                      {terminee && <Badge tone="accent">fait aujourd’hui ✓</Badge>}
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                      {moment?.nom} · {total} étape{total > 1 ? 's' : ''} · environ{' '}
                      {dureeEstimee(r)} min
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <Link to={`/routines/${r.id}`}>
                      <Button size="sm" variant={terminee ? 'secondary' : 'primary'}>
                        {faites > 0 && !terminee ? 'Reprendre' : 'Commencer'}
                      </Button>
                    </Link>
                    <Link to={`/routines/${r.id}/modifier`}>
                      <Button size="sm" variant="ghost" title="Modifier">
                        ✎
                      </Button>
                    </Link>
                  </div>
                </div>

                {total > 0 && (
                  <div className="mt-3 flex items-center gap-3">
                    <ProgressBar
                      className="flex-1"
                      value={faites}
                      max={total}
                      label={`Progression de ${r.nom}`}
                    />
                    <span className="shrink-0 text-xs tabular-nums text-[var(--fg-muted)]">
                      {faites} / {total}
                    </span>
                  </div>
                )}
              </Card>
            );
          })}
        </ul>
      )}

      {/* Routines mises de côté */}
      {inactives.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-2 text-sm font-medium text-[var(--fg-muted)]">Mises de côté</h2>
          <ul className="space-y-2">
            {inactives.map((r) => (
              <li
                key={r.id}
                className="flex items-center gap-3 rounded-2xl border border-[var(--border)] p-3 text-sm"
              >
                <span className="min-w-0 flex-1 truncate text-[var(--fg-muted)]">{r.nom}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => enregistrerRoutine({ ...r, active: true })}
                >
                  Réactiver
                </Button>
                <Button size="sm" variant="danger" onClick={() => supprimerRoutine(r.id)}>
                  Supprimer
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Modèles */}
      {routines.length > 0 && !modelesOuverts && (
        <Button variant="ghost" onClick={() => setModelesOuverts(true)}>
          + Ajouter depuis un modèle
        </Button>
      )}

      {modelesOuverts && (
        <section>
          <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">Modèles</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {MODELES.map((m) => {
              const moment = MOMENTS.find((x) => x.cle === m.moment);
              return (
                <li key={m.cle}>
                  <button
                    onClick={() => installerModele(m.cle)}
                    className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 text-left transition-colors hover:border-[var(--accent)]"
                  >
                    <span className="flex items-center gap-2">
                      <span aria-hidden className="text-[var(--accent)]">
                        {moment?.icone}
                      </span>
                      <span className="font-medium">{m.nom}</span>
                    </span>
                    <span className="mt-1 block text-xs text-[var(--fg-muted)]">
                      {m.description}
                    </span>
                    <span className="mt-1 block text-xs text-[var(--fg-muted)]">
                      {m.construire().length} étapes
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <Button variant="ghost" className="mt-3" onClick={() => setModelesOuverts(false)}>
            Fermer
          </Button>
        </section>
      )}

      {routines.length === 0 && !modelesOuverts && (
        <Vide titre="Aucune routine pour l’instant.">
          <p>Les modèles ci-dessus sont un bon point de départ.</p>
        </Vide>
      )}
    </>
  );
}
