import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CADRE_PROPHETES, PROPHETES, type Prophete } from '@/data/prophetes';
import { metaSourate, parseCleVerset } from '@/lib/quran';
import { Badge, Button, Card, PageTitle, cx } from '@/components/ui';

type Vue = 'resume' | 'detail';

export default function Prophetes() {
  const [vue, setVue] = useState<Vue>('resume');
  const [requete, setRequete] = useState('');
  const [ouvert, setOuvert] = useState<string | null>(null);

  const liste = useMemo(() => {
    const q = requete.trim().toLowerCase();
    if (!q) return PROPHETES;
    return PROPHETES.filter(
      (p) =>
        p.nom.toLowerCase().includes(q) ||
        p.nomFr?.toLowerCase().includes(q) ||
        p.resume.toLowerCase().includes(q) ||
        p.ar.includes(requete.trim())
    );
  }, [requete]);

  return (
    <>
      <PageTitle
        titre="Les prophètes"
        sous="Les vingt-cinq nommés dans le Coran, dans l’ordre traditionnel."
        actions={
          <div className="flex gap-1 rounded-xl bg-[var(--bg-sunken)] p-1">
            <Onglet actif={vue === 'resume'} onClick={() => setVue('resume')}>
              Résumés
            </Onglet>
            <Onglet actif={vue === 'detail'} onClick={() => setVue('detail')}>
              Récits
            </Onglet>
          </div>
        }
      />

      <Card className="mb-4">
        <p className="text-sm leading-relaxed">{CADRE_PROPHETES.nombre}</p>
        <p className="mt-3 border-t border-[var(--border)] pt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
          {CADRE_PROPHETES.israiliyyat}
        </p>
      </Card>

      <input
        type="search"
        value={requete}
        onChange={(e) => setRequete(e.target.value)}
        placeholder="Chercher : « Moïse », « Yûsuf », « patience »…"
        className="mb-5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
      />

      <ol className="space-y-3">
        {liste.map((p, i) => (
          <CarteProphete
            key={p.id}
            prophete={p}
            rang={PROPHETES.indexOf(p) + 1}
            premier={i === 0}
            vue={vue}
            ouvert={ouvert === p.id}
            onBasculer={() => setOuvert(ouvert === p.id ? null : p.id)}
          />
        ))}
      </ol>

      {liste.length === 0 && (
        <Card className="text-center text-sm text-[var(--fg-muted)]">
          Aucun prophète ne correspond à « {requete} ».
        </Card>
      )}

      <Card className="mt-6 border-[var(--accent)]/30 bg-[var(--accent-soft)]/20">
        <p className="text-sm leading-relaxed">{CADRE_PROPHETES.foi}</p>
      </Card>
    </>
  );
}

// ---------------------------------------------------------------------------

function CarteProphete({
  prophete,
  rang,
  vue,
  ouvert,
  premier,
}: {
  prophete: Prophete;
  rang: number;
  vue: Vue;
  ouvert: boolean;
  premier: boolean;
  onBasculer: () => void;
}) {
  // En vue « Récits », tout est déplié ; en vue « Résumés », on déplie au clic.
  const [deplie, setDeplie] = useState(false);
  const montrerRecit = vue === 'detail' || deplie || ouvert;

  return (
    <Card as="li" className={cx(premier && 'border-[var(--accent)]/30')}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="text-xs tabular-nums text-[var(--fg-muted)]">{rang}</span>
        <h2 className="text-lg font-medium">{prophete.nom}</h2>
        <span className="arabic text-xl">{prophete.ar}</span>
        {prophete.nomFr && (
          <span className="text-sm text-[var(--fg-muted)]">({prophete.nomFr})</span>
        )}
        {prophete.messager && <Badge tone="accent">messager</Badge>}
        {prophete.sourateEponyme && (
          <Link
            to={`/coran/${prophete.sourateEponyme}`}
            className="text-xs text-[var(--accent)] hover:underline"
          >
            sourate {prophete.sourateEponyme} →
          </Link>
        )}
      </div>

      <p className="mt-3 leading-relaxed">{prophete.resume}</p>

      {montrerRecit && (
        <>
          <div className="mt-4 space-y-3 border-l-2 border-[var(--border)] pl-4">
            {prophete.recit.map((p, i) => (
              <p key={i} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {prophete.precision && (
            <div className="mt-4 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3">
              <p className="text-xs font-medium uppercase tracking-wide text-amber-700 dark:text-amber-400">
                À préciser
              </p>
              <p className="mt-1 text-sm leading-relaxed">{prophete.precision}</p>
            </div>
          )}

          <div className="mt-4 rounded-2xl bg-[var(--bg-sunken)] p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              Ce que l’histoire enseigne
            </p>
            <p className="mt-1.5 leading-relaxed">{prophete.lecon}</p>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              Où le lire
            </p>
            <ul className="flex flex-wrap gap-2">
              {prophete.references.map((ref) => (
                <li key={ref}>
                  <LienReference reference={ref} />
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      {vue === 'resume' && !deplie && (
        <Button size="sm" variant="ghost" className="mt-3" onClick={() => setDeplie(true)}>
          Lire le récit →
        </Button>
      )}
    </Card>
  );
}

// ---------------------------------------------------------------------------

/** « 12:4-18 » → lien vers le lecteur, positionné sur le premier verset. */
function LienReference({ reference }: { reference: string }) {
  const [debut] = reference.split('-');
  const cle = parseCleVerset(debut);

  if (!cle) {
    return (
      <span className="rounded-lg bg-[var(--bg-sunken)] px-2 py-1 text-xs">{reference}</span>
    );
  }

  const meta = metaSourate(cle.sourate);

  return (
    <Link
      to={`/coran/${cle.sourate}?v=${cle.verset}`}
      className="block rounded-lg bg-[var(--bg-sunken)] px-2 py-1 text-xs transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
      title={meta?.nameTranslit}
    >
      {reference}
    </Link>
  );
}

function Onglet({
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
        'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
        actif
          ? 'bg-[var(--bg-raised)] text-[var(--fg)] shadow-sm'
          : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
      )}
    >
      {children}
    </button>
  );
}
