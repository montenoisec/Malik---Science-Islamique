import { useMemo, useState } from 'react';
import {
  CADRE_ECOLES,
  DIVERGENCES,
  ECOLES,
  RUBRIQUES,
  type Divergence,
  type Ecole,
  type Rubrique,
} from '@/data/priere-ecoles';
import { Badge, Card, PageTitle, cx } from '@/components/ui';

export default function Priere() {
  const [rubrique, setRubrique] = useState<Rubrique | 'toutes'>('toutes');
  /** Mettre une école en avant aide à lire le tableau quand on en suit une. */
  const [ecoleSuivie, setEcoleSuivie] = useState<Ecole | null>(null);

  const liste = useMemo(
    () => (rubrique === 'toutes' ? DIVERGENCES : DIVERGENCES.filter((d) => d.rubrique === rubrique)),
    [rubrique]
  );

  return (
    <>
      <PageTitle
        titre="La prière selon les écoles"
        sous="Comprendre pourquoi ton voisin ne prie pas exactement comme toi."
      />

      {/* Le cadre, avant tout le reste */}
      <Card className="mb-5 border-[var(--accent)]/30 bg-[var(--accent-soft)]/20">
        <h2 className="mb-2 font-medium">{CADRE_ECOLES.titre}</h2>
        {CADRE_ECOLES.paragraphes.map((p, i) => (
          <p key={i} className={cx('text-sm leading-relaxed', i > 0 && 'mt-2')}>
            {p}
          </p>
        ))}
      </Card>

      {/* Les quatre écoles */}
      <section className="mb-6">
        <h2 className="mb-2 text-sm font-medium text-[var(--fg-muted)]">
          Les quatre écoles sunnites
        </h2>
        <p className="mb-3 text-xs text-[var(--fg-muted)]">
          Touche une école pour la mettre en avant dans les comparaisons.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {ECOLES.map((e) => (
            <li key={e.cle}>
              <button
                onClick={() => setEcoleSuivie(ecoleSuivie === e.cle ? null : e.cle)}
                className={cx(
                  'w-full rounded-2xl border p-3 text-left transition-colors',
                  ecoleSuivie === e.cle
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]/30'
                    : 'border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--accent)]'
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="font-medium">{e.nom}</span>
                  {ecoleSuivie === e.cle && <Badge tone="accent">suivie</Badge>}
                </span>
                <span className="mt-0.5 block text-xs text-[var(--fg-muted)]">{e.fondateur}</span>
                <span className="mt-1 block text-xs text-[var(--fg-muted)]">{e.aire}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Filtres */}
      <div className="hide-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        <Puce actif={rubrique === 'toutes'} onClick={() => setRubrique('toutes')}>
          Tout ({DIVERGENCES.length})
        </Puce>
        {RUBRIQUES.map((r) => (
          <Puce key={r.cle} actif={rubrique === r.cle} onClick={() => setRubrique(r.cle)}>
            <span aria-hidden className="mr-1">
              {r.icone}
            </span>
            {r.nom}
          </Puce>
        ))}
      </div>

      <ul className="space-y-4">
        {liste.map((d) => (
          <CarteDivergence key={d.id} divergence={d} ecoleSuivie={ecoleSuivie} />
        ))}
      </ul>

      <Card className="mt-6">
        <h2 className="mb-2 text-sm font-medium">Et les autres traditions ?</h2>
        <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
          {CADRE_ECOLES.autresCourants}
        </p>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------------------

function CarteDivergence({
  divergence,
  ecoleSuivie,
}: {
  divergence: Divergence;
  ecoleSuivie: Ecole | null;
}) {
  const [origineOuverte, setOrigineOuverte] = useState(false);

  return (
    <Card as="li">
      <h2 className="font-medium">{divergence.question}</h2>

      <button
        onClick={() => setOrigineOuverte((o) => !o)}
        className="mt-1 text-xs text-[var(--accent)] hover:underline"
      >
        {origineOuverte ? "Masquer l'origine" : "D'où vient la divergence ?"}
      </button>

      {origineOuverte && (
        <p className="mt-2 rounded-xl bg-[var(--bg-sunken)] p-3 text-sm leading-relaxed text-[var(--fg-muted)]">
          {divergence.origine}
        </p>
      )}

      <ul className="mt-4 space-y-2">
        {ECOLES.map((e) => {
          const misEnAvant = ecoleSuivie === e.cle;
          return (
            <li
              key={e.cle}
              className={cx(
                'rounded-xl p-3 transition-colors',
                misEnAvant
                  ? 'bg-[var(--accent-soft)]/40 ring-1 ring-[var(--accent)]/30'
                  : 'bg-[var(--bg-sunken)]'
              )}
            >
              <p
                className={cx(
                  'text-xs font-medium uppercase tracking-wide',
                  misEnAvant ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]'
                )}
              >
                {e.nom}
              </p>
              <p className="mt-1 text-sm leading-relaxed">{divergence.positions[e.cle]}</p>
            </li>
          );
        })}
      </ul>

      {divergence.enPratique && (
        <div className="mt-4 border-t border-[var(--border)] pt-3">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
            Concrètement
          </p>
          <p className="mt-1 text-sm leading-relaxed">{divergence.enPratique}</p>
        </div>
      )}
    </Card>
  );
}

function Puce({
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
        'shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors',
        actif
          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
          : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
      )}
    >
      {children}
    </button>
  );
}
