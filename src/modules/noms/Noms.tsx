import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { HADITH_FONDATEUR, NOMS, nomsDeLaRacine, type NomAllah } from '@/data/noms-allah';
import { getRacine } from '@/data/racines-fr';
import { addCard, db, removeCard } from '@/lib/db';
import { masteryLevel } from '@/lib/srs';
import { Badge, Button, Card, PageTitle, ProgressBar, cx } from '@/components/ui';

/** Dix par dix : c'est le découpage classique pour les mémoriser. */
const TAILLE_LOT = 10;

export default function Noms() {
  const [requete, setRequete] = useState('');
  const [choisi, setChoisi] = useState<NomAllah | null>(null);

  const cartes = useLiveQuery(() => db.cards.where('kind').equals('nom').toArray(), []);
  const parRef = useMemo(() => new Map((cartes ?? []).map((c) => [c.ref, c])), [cartes]);

  const liste = useMemo(() => {
    const q = requete.trim().toLowerCase();
    if (!q) return NOMS;
    return NOMS.filter(
      (n) =>
        n.translit.toLowerCase().includes(q) ||
        n.fr.toLowerCase().includes(q) ||
        n.sens.toLowerCase().includes(q) ||
        n.ar.includes(requete.trim())
    );
  }, [requete]);

  const suivis = parRef.size;

  async function ajouterLot(debut: number) {
    for (const n of NOMS.slice(debut, debut + TAILLE_LOT)) {
      if (!parRef.has(String(n.n))) await addCard('nom', String(n.n));
    }
  }

  return (
    <>
      <PageTitle
        titre="Les 99 noms d’Allah"
        sous="Al-asmâ’ al-husnâ — chacun rattaché à sa racine, pour les comprendre et non seulement les réciter."
      />

      {/* Progression */}
      <Card className="mb-4">
        <div className="mb-2 flex items-baseline justify-between">
          <p className="text-sm">
            <span className="text-xl font-semibold tabular-nums">{suivis}</span>{' '}
            <span className="text-[var(--fg-muted)]">noms sur 99 dans mes révisions</span>
          </p>
          <p className="text-sm tabular-nums text-[var(--accent)]">
            {Math.round((suivis / NOMS.length) * 100)} %
          </p>
        </div>
        <ProgressBar value={suivis} max={NOMS.length} label="Noms suivis" />

        {suivis < NOMS.length && (
          <div className="mt-4 flex flex-wrap gap-2">
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((debut) => {
              const dejaTous = NOMS.slice(debut, debut + TAILLE_LOT).every((n) =>
                parRef.has(String(n.n))
              );
              return (
                <button
                  key={debut}
                  onClick={() => ajouterLot(debut)}
                  disabled={dejaTous}
                  className={cx(
                    'rounded-lg border px-2.5 py-1 text-xs transition-colors',
                    dejaTous
                      ? 'border-[var(--accent)]/40 text-[var(--accent)] opacity-60'
                      : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
                  )}
                >
                  {dejaTous ? '✓ ' : '+ '}
                  {debut + 1}–{Math.min(debut + TAILLE_LOT, NOMS.length)}
                </button>
              );
            })}
          </div>
        )}
      </Card>

      {/* Le hadith qui fonde la pratique */}
      <Card className="mb-6">
        <p className="text-sm leading-relaxed">« {HADITH_FONDATEUR.texte} »</p>
        <p className="mt-2 text-xs text-[var(--fg-muted)]">{HADITH_FONDATEUR.source}</p>
        <p className="mt-3 border-t border-[var(--border)] pt-3 text-xs leading-relaxed text-[var(--fg-muted)]">
          {HADITH_FONDATEUR.precision}
        </p>
      </Card>

      <input
        type="search"
        value={requete}
        onChange={(e) => setRequete(e.target.value)}
        placeholder="Chercher : « pardon », « Rahmân », « lumière »…"
        className="mb-4 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
      />

      <ul className="grid gap-2 sm:grid-cols-2">
        {liste.map((n) => {
          const carte = parRef.get(String(n.n));
          return (
            <li key={n.n}>
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-3">
                <button
                  onClick={() => setChoisi(n)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <span className="w-6 shrink-0 text-xs tabular-nums text-[var(--fg-muted)]">
                    {n.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="arabic block text-xl leading-tight">{n.ar}</span>
                    <span className="mt-0.5 block truncate text-xs text-[var(--fg-muted)]">
                      {n.translit} — {n.fr}
                    </span>
                  </span>
                </button>

                <button
                  onClick={() =>
                    carte ? removeCard('nom', String(n.n)) : addCard('nom', String(n.n))
                  }
                  aria-label={carte ? 'Retirer des révisions' : 'Ajouter aux révisions'}
                  className={cx(
                    'shrink-0 rounded-lg px-2 py-1 text-sm transition-colors hover:bg-[var(--bg-sunken)]',
                    carte ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]'
                  )}
                >
                  {carte ? '✓' : '+'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {liste.length === 0 && (
        <Card className="text-center text-sm text-[var(--fg-muted)]">
          Aucun nom ne correspond à « {requete} ».
        </Card>
      )}

      {choisi && (
        <PanneauNom
          nom={choisi}
          dansLeDeck={parRef.has(String(choisi.n))}
          niveau={
            parRef.get(String(choisi.n))
              ? masteryLevel(parRef.get(String(choisi.n))!.srs)
              : null
          }
          onFermer={() => setChoisi(null)}
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

function PanneauNom({
  nom,
  dansLeDeck,
  niveau,
  onFermer,
}: {
  nom: NomAllah;
  dansLeDeck: boolean;
  niveau: ReturnType<typeof masteryLevel> | null;
  onFermer: () => void;
}) {
  const fiche = nom.racine ? getRacine(nom.racine) : undefined;
  const freres = nom.racine ? nomsDeLaRacine(nom.racine).filter((x) => x.n !== nom.n) : [];

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
      <button aria-label="Fermer" onClick={onFermer} className="absolute inset-0 bg-black/40" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={nom.translit}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[var(--border)] bg-[var(--bg-raised)] p-6 shadow-2xl sm:rounded-3xl"
      >
        <div className="text-center">
          <p className="text-xs text-[var(--fg-muted)]">{nom.n}ᵉ nom</p>
          <p className="arabic mt-2 text-5xl leading-tight">{nom.ar}</p>
          <p className="mt-3 text-lg italic text-[var(--fg-muted)]">{nom.translit}</p>
          <p className="mt-1 text-xl font-medium">{nom.fr}</p>
          {niveau && (
            <div className="mt-3">
              <Badge tone="accent">{niveau.replace('-', ' ')}</Badge>
            </div>
          )}
        </div>

        <p className="mt-5 leading-relaxed">{nom.sens}</p>

        {/* Racine — le pont vers le module Arabe */}
        {nom.racine && (
          <div className="mt-5 rounded-2xl bg-[var(--bg-sunken)] p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              Racine
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="arabic text-2xl">{nom.racine}</span>
              {fiche && <span className="text-sm text-[var(--fg-muted)]">{fiche.sens}</span>}
            </div>

            {fiche ? (
              <>
                <p className="mt-2 text-sm leading-relaxed">{fiche.champ}</p>
                <Link to={`/arabe/${encodeURIComponent(nom.racine)}`}>
                  <Button size="sm" variant="ghost" className="mt-3">
                    Fiche de la racine →
                  </Button>
                </Link>
              </>
            ) : (
              <p className="mt-2 text-xs text-[var(--fg-muted)]">
                Cette racine n’a pas encore de fiche française.
              </p>
            )}
          </div>
        )}

        {/* Noms bâtis sur la même racine */}
        {freres.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              Même racine
            </p>
            <ul className="flex flex-wrap gap-2">
              {freres.map((f) => (
                <li
                  key={f.n}
                  className="rounded-xl border border-[var(--border)] px-3 py-1.5 text-sm"
                >
                  <span className="arabic mr-2 text-base">{f.ar}</span>
                  <span className="text-xs text-[var(--fg-muted)]">{f.fr}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            variant={dansLeDeck ? 'secondary' : 'primary'}
            onClick={() =>
              dansLeDeck ? removeCard('nom', String(nom.n)) : addCard('nom', String(nom.n))
            }
          >
            {dansLeDeck ? '✓ Dans mes révisions' : '+ Réviser ce nom'}
          </Button>
          <Button variant="ghost" onClick={onFermer}>
            Fermer
          </Button>
        </div>
      </div>
    </div>
  );
}
