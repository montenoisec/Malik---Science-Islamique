import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { metaSourate, SOURATES } from '@/lib/quran';
import { Badge, Card, PageTitle, ProgressBar, cx } from '@/components/ui';

/** Sourates courtes traditionnellement mémorisées en premier (juz' 'Amma). */
const PARCOURS_DEBUTANT = [1, 114, 113, 112, 111, 110, 109, 108, 107, 106, 105, 104, 103, 102, 101];

export default function Hifdh() {
  const [voir, setVoir] = useState<'parcours' | 'toutes'>('parcours');

  const entrees = useLiveQuery(() => db.hifdh.toArray(), []);
  const parSourate = useMemo(
    () => new Map((entrees ?? []).map((h) => [h.surah, h])),
    [entrees]
  );

  const totalMemorise = (entrees ?? []).reduce((n, h) => n + h.memorized.length, 0);
  const sourcesCompletes = (entrees ?? []).filter((h) => {
    const meta = metaSourate(h.surah);
    return meta && h.memorized.length >= meta.verses;
  }).length;

  const liste =
    voir === 'parcours'
      ? PARCOURS_DEBUTANT.map((n) => metaSourate(n)).filter(Boolean)
      : SOURATES;

  return (
    <>
      <PageTitle
        titre="Hifdh"
        sous="Mémorisation par masquage progressif : le texte s’efface au fur et à mesure que tu le retiens."
      />

      <div className="mb-6 grid grid-cols-3 gap-3">
        <Card className="p-4">
          <p className="text-2xl font-semibold tabular-nums">{totalMemorise}</p>
          <p className="mt-0.5 text-xs text-[var(--fg-muted)]">versets mémorisés</p>
        </Card>
        <Card className="p-4">
          <p className="text-2xl font-semibold tabular-nums">{sourcesCompletes}</p>
          <p className="mt-0.5 text-xs text-[var(--fg-muted)]">sourates complètes</p>
        </Card>
        <Card className="p-4">
          <p className="text-2xl font-semibold tabular-nums">
            {((totalMemorise / 6236) * 100).toFixed(1)}
            <span className="text-sm"> %</span>
          </p>
          <p className="mt-0.5 text-xs text-[var(--fg-muted)]">du Coran</p>
        </Card>
      </div>

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setVoir('parcours')}
          className={cx(
            'rounded-full border px-4 py-1.5 text-sm transition-colors',
            voir === 'parcours'
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
          )}
        >
          Parcours conseillé
        </button>
        <button
          onClick={() => setVoir('toutes')}
          className={cx(
            'rounded-full border px-4 py-1.5 text-sm transition-colors',
            voir === 'toutes'
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
          )}
        >
          Les 114 sourates
        </button>
      </div>

      {voir === 'parcours' && (
        <p className="mb-4 text-sm text-[var(--fg-muted)]">
          L’ordre classique : la Fâtiha, puis les dernières sourates en remontant. Elles sont
          courtes, tu les entends déjà en prière, et elles reviennent tous les jours.
        </p>
      )}

      <ul className="space-y-2">
        {liste.map((meta) => {
          if (!meta) return null;
          const h = parSourate.get(meta.number);
          const fait = h?.memorized.length ?? 0;
          const complet = fait >= meta.verses;

          return (
            <li key={meta.number}>
              <Link
                to={`/hifdh/${meta.number}`}
                className={cx(
                  'block rounded-2xl border p-4 transition-colors',
                  complet
                    ? 'border-[var(--accent)]/50 bg-[var(--accent-soft)]/25'
                    : 'border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--accent)]'
                )}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="flex items-baseline gap-2">
                    <span className="text-xs tabular-nums text-[var(--fg-muted)]">
                      {meta.number}
                    </span>
                    <span className="font-medium">{meta.nameTranslit}</span>
                    {complet && <Badge tone="accent">complète ✓</Badge>}
                  </span>
                  <span className="arabic text-lg">{meta.nameAr}</span>
                </div>

                <div className="mt-2 flex items-center gap-3">
                  <ProgressBar
                    className="flex-1"
                    value={fait}
                    max={meta.verses}
                    label={`Progression sur ${meta.nameTranslit}`}
                  />
                  <span className="shrink-0 text-xs tabular-nums text-[var(--fg-muted)]">
                    {fait} / {meta.verses}
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
