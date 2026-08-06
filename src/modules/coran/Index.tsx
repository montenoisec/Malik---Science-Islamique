import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { chercherSourate, SOURATES } from '@/lib/quran';
import { db } from '@/lib/db';
import { Badge, Card, PageTitle, cx } from '@/components/ui';

type Filtre = 'toutes' | 'mecquoises' | 'medinoises' | 'courtes';

const FILTRES: { cle: Filtre; label: string }[] = [
  { cle: 'toutes', label: 'Toutes' },
  { cle: 'courtes', label: 'Courtes (≤ 20 v.)' },
  { cle: 'mecquoises', label: 'Mecquoises' },
  { cle: 'medinoises', label: 'Médinoises' },
];

export default function CoranIndex() {
  const [requete, setRequete] = useState('');
  const [filtre, setFiltre] = useState<Filtre>('toutes');

  // Sourates déjà entamées en mémorisation : on les remonte visuellement.
  const hifdh = useLiveQuery(() => db.hifdh.toArray(), []);
  const progression = useMemo(
    () => new Map((hifdh ?? []).map((h) => [h.surah, h.memorized.length])),
    [hifdh]
  );

  const resultats = useMemo(() => {
    let liste = chercherSourate(requete).map((r) => r.meta);

    if (filtre === 'courtes') liste = liste.filter((s) => s.verses <= 20);
    else if (filtre === 'mecquoises') liste = liste.filter((s) => s.revelation === 'mecquoise');
    else if (filtre === 'medinoises') liste = liste.filter((s) => s.revelation === 'médinoise');

    return liste;
  }, [requete, filtre]);

  return (
    <>
      <PageTitle
        titre="Le Coran"
        sous="114 sourates — chaque mot arabe accompagné de sa racine et de son sens français."
      />

      <div className="mb-4 space-y-3">
        <input
          type="search"
          value={requete}
          onChange={(e) => setRequete(e.target.value)}
          placeholder="Chercher une sourate : nom, numéro, ou arabe…"
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
        />

        <div className="hide-scrollbar flex gap-2 overflow-x-auto">
          {FILTRES.map((f) => (
            <button
              key={f.cle}
              onClick={() => setFiltre(f.cle)}
              className={cx(
                'shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors',
                filtre === f.cle
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {resultats.length === 0 ? (
        <Card className="text-center text-sm text-[var(--fg-muted)]">
          Aucune sourate ne correspond à « {requete} ».
        </Card>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {resultats.map((s) => {
            const mem = progression.get(s.number) ?? 0;
            return (
              <li key={s.number}>
                <Link
                  to={`/coran/${s.number}`}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-3 transition-colors hover:border-[var(--accent)]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[var(--bg-sunken)] text-sm font-medium tabular-nums">
                    {s.number}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2">
                      <span className="truncate font-medium">{s.nameTranslit}</span>
                      {mem > 0 && (
                        <Badge tone="accent">
                          {mem}/{s.verses}
                        </Badge>
                      )}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-[var(--fg-muted)]">
                      {s.nameFr} · {s.verses} versets · {s.revelation}
                    </span>
                  </span>

                  <span className="arabic shrink-0 text-lg">{s.nameAr}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-6 text-center text-xs text-[var(--fg-muted)]">
        {SOURATES.reduce((n, s) => n + s.verses, 0)} versets · 77 429 mots analysés
      </p>
    </>
  );
}
