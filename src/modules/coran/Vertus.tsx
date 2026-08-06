import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BESOINS,
  CADRE,
  DEGRES,
  MISES_EN_GARDE,
  VERTUS,
  type Besoin,
  type Degre,
} from '@/data/vertus-sourates';
import { metaSourate } from '@/lib/quran';
import { Badge, Button, Card, PageTitle, cx } from '@/components/ui';

export default function Vertus() {
  const [besoin, setBesoin] = useState<Besoin | 'toutes'>('toutes');
  const [gardesOuvertes, setGardesOuvertes] = useState(false);

  const liste = useMemo(
    () => (besoin === 'toutes' ? VERTUS : VERTUS.filter((v) => v.besoins.includes(besoin))),
    [besoin]
  );

  return (
    <>
      <PageTitle
        titre="Vertus des sourates"
        sous="Quelle sourate lire, pour quoi — avec la source et le degré d’authenticité de chaque mention."
      />

      {/* Le cadre, avant toute liste */}
      <Card className="mb-5 border-[var(--accent)]/30 bg-[var(--accent-soft)]/20">
        <p className="text-sm leading-relaxed">{CADRE}</p>
      </Card>

      <div className="hide-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
        <Puce actif={besoin === 'toutes'} onClick={() => setBesoin('toutes')}>
          Tout ({VERTUS.length})
        </Puce>
        {BESOINS.map((b) => (
          <Puce key={b.cle} actif={besoin === b.cle} onClick={() => setBesoin(b.cle)}>
            <span aria-hidden className="mr-1">
              {b.icone}
            </span>
            {b.nom}
          </Puce>
        ))}
      </div>

      <ul className="mb-8 space-y-3">
        {liste.map((v) => {
          const meta = metaSourate(v.sourate);
          return (
            <Card as="li" key={v.id}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <h2 className="font-medium">{v.titre}</h2>
                <BadgeDegre degre={v.degre} />
              </div>

              <p className="text-xs text-[var(--fg-muted)]">
                Sourate {v.sourate} · {meta?.nameTranslit}
                {v.passage && ` · ${v.passage}`}
              </p>

              <p className="mt-3 leading-relaxed">{v.texte}</p>

              {v.note && (
                <p className="mt-3 rounded-xl bg-[var(--bg-sunken)] p-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {v.note}
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-3">
                <span className="text-xs text-[var(--fg-muted)]">{v.source}</span>
                <span className="flex-1" />
                <Link to={`/coran/${v.sourate}`}>
                  <Button size="sm" variant="ghost">
                    Lire →
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </ul>

      {/* Ce qui circule sans base */}
      <section>
        <button
          onClick={() => setGardesOuvertes((o) => !o)}
          className="mb-3 flex w-full items-center gap-2 text-left"
        >
          <h2 className="font-medium">Ce qui circule sans base authentique</h2>
          <span className="ml-auto text-sm text-[var(--fg-muted)]">
            {gardesOuvertes ? '−' : '+'}
          </span>
        </button>

        <p className="mb-3 text-sm leading-relaxed text-[var(--fg-muted)]">
          Ces attributions se rencontrent partout. Elles sont listées ici, et non passées sous
          silence : les croiser ailleurs sans savoir quoi en penser est le vrai risque.
        </p>

        {gardesOuvertes && (
          <ul className="space-y-3">
            {MISES_EN_GARDE.map((m, i) => (
              <Card as="li" key={i} className="border-amber-500/30">
                <div className="mb-2 flex flex-wrap items-baseline gap-2">
                  <p className="font-medium">« {m.affirmation} »</p>
                  <Badge tone="warn">{m.verdict}</Badge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{m.explication}</p>
              </Card>
            ))}
          </ul>
        )}

        {!gardesOuvertes && (
          <Button variant="ghost" onClick={() => setGardesOuvertes(true)}>
            Voir les {MISES_EN_GARDE.length} mises en garde
          </Button>
        )}
      </section>

      {/* Légende des degrés */}
      <Card className="mt-6">
        <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">Les degrés</h2>
        <ul className="space-y-2 text-sm">
          {(Object.keys(DEGRES) as Degre[]).map((d) => (
            <li key={d} className="flex gap-3">
              <span className="shrink-0">
                <BadgeDegre degre={d} />
              </span>
              <span className="text-[var(--fg-muted)]">{DEGRES[d].explication}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

function BadgeDegre({ degre }: { degre: Degre }) {
  return (
    <Badge tone={degre === 'authentique' ? 'accent' : degre === 'bon' ? 'neutral' : 'warn'}>
      {DEGRES[degre].nom}
    </Badge>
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
