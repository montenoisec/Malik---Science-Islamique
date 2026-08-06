import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { RACINES } from '@/data/racines-fr';
import { PARTICULES } from '@/data/outils-fr';
import { RACINES_STATS } from '@/lib/quran';
import { addCard, db, removeCard } from '@/lib/db';
import { masteryLevel } from '@/lib/srs';
import { Badge, Button, Card, PageTitle, ProgressBar, cx } from '@/components/ui';

type Onglet = 'racines' | 'outils';

export default function Arabe() {
  const [onglet, setOnglet] = useState<Onglet>('racines');
  const [requete, setRequete] = useState('');

  const cartes = useLiveQuery(() => db.cards.where('kind').equals('racine').toArray(), []);
  const parRef = useMemo(() => new Map((cartes ?? []).map((c) => [c.ref, c])), [cartes]);

  // Les racines rédigées, classées par fréquence dans le Coran.
  const racines = useMemo(() => {
    const rangs = new Map(RACINES_STATS.map((r) => [r.root, r]));
    return RACINES.map((r) => ({ ...r, stat: rangs.get(r.root) })).sort(
      (a, b) => (a.stat?.rank ?? 9999) - (b.stat?.rank ?? 9999)
    );
  }, []);

  const filtrees = useMemo(() => {
    const q = requete.trim().toLowerCase();
    if (!q) return racines;
    return racines.filter(
      (r) =>
        r.root.includes(q) ||
        r.translit.toLowerCase().includes(q) ||
        r.sens.toLowerCase().includes(q) ||
        r.derives.some((d) => d.fr.toLowerCase().includes(q))
    );
  }, [racines, requete]);

  const suivies = parRef.size;
  const couverture =
    suivies > 0 ? RACINES_STATS.slice(0, suivies).at(-1)?.coverage ?? 0 : 0;

  async function ajouterLot(n: number) {
    const aAjouter = racines.slice(0, n).filter((r) => !parRef.has(r.root));
    for (const r of aAjouter) await addCard('racine', r.root);
  }

  return (
    <>
      <PageTitle
        titre="L’arabe par les racines"
        sous="L’arabe s’organise en familles de mots. Apprends la racine, tu débloques toute la famille."
      />

      {/* Progression */}
      <Card className="mb-6">
        <div className="mb-2 flex items-baseline justify-between">
          <p className="text-sm">
            <span className="text-xl font-semibold tabular-nums">{suivies}</span>{' '}
            <span className="text-[var(--fg-muted)]">racines dans mes révisions</span>
          </p>
          <p className="text-sm tabular-nums text-[var(--accent)]">{couverture.toFixed(1)} % du Coran</p>
        </div>
        <ProgressBar value={couverture} label="Couverture du Coran" />

        {suivies < RACINES.length && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => ajouterLot(25)}>
              + les 25 plus fréquentes
            </Button>
            <Button size="sm" onClick={() => ajouterLot(50)}>
              + les 50 premières
            </Button>
            <Button size="sm" onClick={() => ajouterLot(RACINES.length)}>
              + toutes ({RACINES.length})
            </Button>
          </div>
        )}
      </Card>

      {/* Onglets */}
      <div className="mb-4 flex gap-2">
        <Tab actif={onglet === 'racines'} onClick={() => setOnglet('racines')}>
          Racines ({RACINES.length})
        </Tab>
        <Tab actif={onglet === 'outils'} onClick={() => setOnglet('outils')}>
          Mots-outils ({PARTICULES.length})
        </Tab>
      </div>

      {onglet === 'racines' ? (
        <>
          <input
            type="search"
            value={requete}
            onChange={(e) => setRequete(e.target.value)}
            placeholder="Chercher une racine, un sens, un mot dérivé…"
            className="mb-4 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
          />

          <ul className="space-y-2">
            {filtrees.map((r) => {
              const carte = parRef.get(r.root);
              return (
                <li
                  key={r.root}
                  className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-3"
                >
                  <Link
                    to={`/arabe/${encodeURIComponent(r.root)}`}
                    className="flex min-w-0 flex-1 items-center gap-3"
                  >
                    <span className="arabic w-16 shrink-0 text-center text-2xl">{r.root}</span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-2">
                        <span className="font-medium">{r.sens}</span>
                        {r.stat && (
                          <span className="text-[11px] text-[var(--fg-muted)]">
                            {r.stat.count}× · rang {r.stat.rank}
                          </span>
                        )}
                        {carte && (
                          <Badge tone={masteryLevel(carte.srs) === 'maitrise' ? 'accent' : 'neutral'}>
                            {libelleNiveau(masteryLevel(carte.srs))}
                          </Badge>
                        )}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-[var(--fg-muted)]">
                        {r.derives.map((d) => d.fr).join(' · ')}
                      </span>
                    </span>
                  </Link>

                  <button
                    onClick={() =>
                      carte ? removeCard('racine', r.root) : addCard('racine', r.root)
                    }
                    aria-label={carte ? 'Retirer des révisions' : 'Ajouter aux révisions'}
                    className={cx(
                      'shrink-0 rounded-lg px-2.5 py-1.5 text-sm transition-colors',
                      carte
                        ? 'text-[var(--accent)] hover:bg-[var(--bg-sunken)]'
                        : 'text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
                    )}
                  >
                    {carte ? '✓' : '+'}
                  </button>
                </li>
              );
            })}
          </ul>

          {filtrees.length === 0 && (
            <Card className="text-center text-sm text-[var(--fg-muted)]">
              Aucune racine ne correspond à « {requete} ».
            </Card>
          )}

          <Card className="mt-6 text-sm text-[var(--fg-muted)]">
            <p>
              <span className="font-medium text-[var(--fg)]">{RACINES.length} racines rédigées</span>{' '}
              sur les 1 651 que compte le Coran. Les autres s’affichent avec leur glose anglaise en
              attendant d’être traduites — le fichier{' '}
              <code className="rounded bg-[var(--bg-sunken)] px-1">src/data/racines-fr.ts</code> est
              fait pour grandir.
            </p>
          </Card>
        </>
      ) : (
        <>
          <p className="mb-4 text-sm text-[var(--fg-muted)]">
            Ces mots n’ont pas de racine : ce sont les articulations de la langue. Ils représentent à
            eux seuls 35 % des mots du Coran, et ils tiennent en une page.
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {PARTICULES.map((p) => (
              <li
                key={p.lemma}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="arabic text-xl">{p.lemma}</span>
                  <span className="text-xs italic text-[var(--fg-muted)]">{p.translit}</span>
                  <span className="ml-auto text-sm font-medium">{p.fr}</span>
                </div>
                {p.note && <p className="mt-1.5 text-xs text-[var(--fg-muted)]">{p.note}</p>}
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function Tab({
  actif,
  onClick,
  children,
}: {
  actif: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'rounded-full border px-4 py-1.5 text-sm transition-colors',
        actif
          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
          : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
      )}
    >
      {children}
    </button>
  );
}

function libelleNiveau(n: ReturnType<typeof masteryLevel>): string {
  return { nouveau: 'nouveau', 'en-cours': 'en cours', consolide: 'consolidé', maitrise: 'maîtrisé' }[n];
}
