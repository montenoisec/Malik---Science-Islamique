import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { getRacine, RACINES } from '@/data/racines-fr';
import { chargerSourate, metaSourate, statRacine, SOURATES } from '@/lib/quran';
import { addCard, cardId, db, removeCard } from '@/lib/db';
import { formatDue, masteryLevel } from '@/lib/srs';
import { Badge, Button, Card, Chargement, Vide } from '@/components/ui';

interface Occurrence {
  sourate: number;
  verset: number;
  mot: string;
}

export default function Racine() {
  const { racine: param } = useParams();
  const root = decodeURIComponent(param ?? '');

  const fiche = getRacine(root);
  const stat = statRacine(root);

  const carte = useLiveQuery(() => db.cards.get(cardId('racine', root)), [root]);

  const voisines = useMemo(() => {
    if (!stat) return [];
    // Racines de fréquence comparable — utile pour enchaîner l'apprentissage.
    return RACINES.map((r) => ({ r, s: statRacine(r.root) }))
      .filter((x) => x.s && x.r.root !== root)
      .sort(
        (a, b) => Math.abs((a.s?.rank ?? 0) - stat.rank) - Math.abs((b.s?.rank ?? 0) - stat.rank)
      )
      .slice(0, 6);
  }, [root, stat]);

  if (!root) return <Vide titre="Racine introuvable." />;

  return (
    <>
      <Link to="/arabe" className="mb-4 inline-block text-sm text-[var(--fg-muted)] hover:text-[var(--fg)]">
        ← Toutes les racines
      </Link>

      <div className="mb-6 text-center">
        <p className="arabic text-6xl leading-tight">{root}</p>
        {fiche && <p className="mt-2 text-sm italic text-[var(--fg-muted)]">{fiche.translit}</p>}
        {fiche && <p className="mt-3 text-2xl font-medium">{fiche.sens}</p>}
        {stat && (
          <p className="mt-2 text-sm text-[var(--fg-muted)]">
            {stat.count} occurrences · {stat.rank}ᵉ racine la plus fréquente du Coran
          </p>
        )}
      </div>

      {/* Suivi */}
      <Card className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            {carte ? (
              <>
                <Badge tone="accent">{libelle(masteryLevel(carte.srs))}</Badge>
                <span className="ml-2 text-[var(--fg-muted)]">
                  prochaine révision {formatDue(carte.srs.due)} · {carte.srs.reviews} révision
                  {carte.srs.reviews > 1 ? 's' : ''}
                </span>
              </>
            ) : (
              <span className="text-[var(--fg-muted)]">Pas encore dans tes révisions.</span>
            )}
          </div>
          <Button
            variant={carte ? 'secondary' : 'primary'}
            onClick={() => (carte ? removeCard('racine', root) : addCard('racine', root))}
          >
            {carte ? 'Retirer des révisions' : '+ Réviser cette racine'}
          </Button>
        </div>
      </Card>

      {fiche ? (
        <>
          <Card className="mb-4">
            <h2 className="mb-2 text-sm font-medium text-[var(--fg-muted)]">L’idée de la racine</h2>
            <p className="leading-relaxed">{fiche.champ}</p>
          </Card>

          {fiche.memo && (
            <Card className="mb-4 border-[var(--accent)]/30 bg-[var(--accent-soft)]/30">
              <h2 className="mb-2 text-sm font-medium text-[var(--accent)]">
                Moyen mnémotechnique
              </h2>
              <p className="leading-relaxed">{fiche.memo}</p>
            </Card>
          )}

          <Card className="mb-4">
            <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">La famille de mots</h2>
            <ul className="space-y-3">
              {fiche.derives.map((d) => (
                <li key={d.ar} className="flex items-baseline gap-4">
                  <span className="arabic w-28 shrink-0 text-right text-2xl">{d.ar}</span>
                  <span className="min-w-0">
                    <span className="block">{d.fr}</span>
                    <span className="block text-xs italic text-[var(--fg-muted)]">{d.translit}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </>
      ) : (
        <Card className="mb-4">
          <p className="text-sm text-[var(--fg-muted)]">
            Cette racine n’a pas encore de fiche française. Tu peux l’ajouter dans{' '}
            <code className="rounded bg-[var(--bg-sunken)] px-1">src/data/racines-fr.ts</code>.
          </p>
        </Card>
      )}

      <OccurrencesCoran root={root} />

      {voisines.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">
            Racines de fréquence voisine
          </h2>
          <ul className="flex flex-wrap gap-2">
            {voisines.map(({ r }) => (
              <li key={r.root}>
                <Link
                  to={`/arabe/${encodeURIComponent(r.root)}`}
                  className="flex items-baseline gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-3 py-2 text-sm transition-colors hover:border-[var(--accent)]"
                >
                  <span className="arabic text-lg">{r.root}</span>
                  <span className="text-xs text-[var(--fg-muted)]">{r.sens}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

/**
 * Cherche où la racine apparaît dans le Coran.
 *
 * Le balayage se fait sourate par sourate et s'arrête dès qu'on a assez
 * d'exemples : parcourir les 114 fichiers prendrait plusieurs secondes pour
 * un résultat que personne ne lira en entier.
 */
function OccurrencesCoran({ root }: { root: string }) {
  const [occurrences, setOccurrences] = useState<Occurrence[] | null>(null);
  const LIMITE = 12;

  useEffect(() => {
    let annule = false;
    setOccurrences(null);

    (async () => {
      const trouvees: Occurrence[] = [];

      for (const meta of SOURATES) {
        if (annule || trouvees.length >= LIMITE) break;

        const s = await chargerSourate(meta.number).catch(() => null);
        if (!s) continue;

        for (const v of s.verses) {
          for (const m of v.words) {
            if (m.root === root) {
              trouvees.push({ sourate: meta.number, verset: v.n, mot: m.ar });
              break; // une occurrence par verset suffit
            }
          }
          if (trouvees.length >= LIMITE) break;
        }
      }

      if (!annule) setOccurrences(trouvees);
    })();

    return () => {
      annule = true;
    };
  }, [root]);

  if (occurrences === null) return <Chargement quoi="Recherche des occurrences" />;
  if (occurrences.length === 0) return null;

  return (
    <Card>
      <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">
        Où la rencontrer dans le Coran
      </h2>
      <ul className="space-y-2">
        {occurrences.map((o) => {
          const meta = metaSourate(o.sourate);
          return (
            <li key={`${o.sourate}:${o.verset}`}>
              <Link
                to={`/coran/${o.sourate}?v=${o.verset}`}
                className="flex items-baseline gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-[var(--bg-sunken)]"
              >
                <span className="arabic text-lg">{o.mot}</span>
                <span className="flex-1 border-b border-dotted border-[var(--border)]" />
                <span className="text-xs text-[var(--fg-muted)]">
                  {meta?.nameTranslit} {o.sourate}:{o.verset}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-[var(--fg-muted)]">
        Premières occurrences dans l’ordre du Livre.
      </p>
    </Card>
  );
}

function libelle(n: ReturnType<typeof masteryLevel>): string {
  return { nouveau: 'nouveau', 'en-cours': 'en cours', consolide: 'consolidé', maitrise: 'maîtrisé' }[n];
}
