import { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  CATEGORIES,
  COMPTE_PAR_INTENTION,
  DOUAS,
  INTENTIONS,
  intentionsDe,
  type CategorieDoua,
  type Doua,
  type IntentionCle,
} from '@/data/douas';
import { addCard, db, removeCard } from '@/lib/db';
import { Badge, Button, Card, PageTitle, cx } from '@/components/ui';

/** Deux façons de chercher une doua : ce qu'on veut, ou le moment où l'on est. */
type Axe = 'intention' | 'moment';

export default function Douas() {
  const [axe, setAxe] = useState<Axe>('intention');
  const [intention, setIntention] = useState<IntentionCle | 'toutes'>('toutes');
  const [categorie, setCategorie] = useState<CategorieDoua | 'toutes'>('toutes');
  const [requete, setRequete] = useState('');
  const [translitVisible, setTranslitVisible] = useState(true);

  const cartes = useLiveQuery(() => db.cards.where('kind').equals('doua').toArray(), []);
  const suivies = useMemo(() => new Set((cartes ?? []).map((c) => c.ref)), [cartes]);

  const liste = useMemo(() => {
    let d = DOUAS;

    if (axe === 'intention' && intention !== 'toutes') {
      d = d.filter((x) => intentionsDe(x.id).includes(intention));
    } else if (axe === 'moment' && categorie !== 'toutes') {
      d = d.filter((x) => x.categorie === categorie);
    }

    const q = requete.trim().toLowerCase();
    if (q) {
      d = d.filter(
        (x) =>
          x.fr.toLowerCase().includes(q) ||
          x.quand.toLowerCase().includes(q) ||
          x.translit.toLowerCase().includes(q)
      );
    }
    return d;
  }, [axe, intention, categorie, requete]);

  const descriptionAxe =
    axe === 'intention'
      ? INTENTIONS.find((i) => i.cle === intention)?.description
      : CATEGORIES.find((c) => c.cle === categorie)?.description;

  return (
    <>
      <PageTitle
        titre="Douas essentielles"
        sous={`${DOUAS.length} invocations du quotidien, chacune avec sa source.`}
        actions={
          <Button size="sm" variant="ghost" onClick={() => setTranslitVisible((v) => !v)}>
            {translitVisible ? 'Masquer la phonétique' : 'Afficher la phonétique'}
          </Button>
        }
      />

      <input
        type="search"
        value={requete}
        onChange={(e) => setRequete(e.target.value)}
        placeholder="Chercher : « voyage », « colère », « repas »…"
        className="mb-4 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
      />

      {/* Choix de l'axe */}
      <div className="mb-3 flex gap-2">
        <Onglet actif={axe === 'intention'} onClick={() => setAxe('intention')}>
          Par intention
        </Onglet>
        <Onglet actif={axe === 'moment'} onClick={() => setAxe('moment')}>
          Par moment
        </Onglet>
      </div>

      <p className="mb-3 text-xs text-[var(--fg-muted)]">
        {axe === 'intention'
          ? 'Ce que tu cherches : « se préserver du châtiment de la tombe », « demander la guérison »…'
          : 'Le moment où tu es : au réveil, après la prière, en sortant de chez toi…'}
      </p>

      {axe === 'intention' ? (
        <div className="mb-5 flex flex-wrap gap-2">
          <Puce actif={intention === 'toutes'} onClick={() => setIntention('toutes')}>
            Toutes ({DOUAS.length})
          </Puce>
          {INTENTIONS.map((i) => (
            <Puce key={i.cle} actif={intention === i.cle} onClick={() => setIntention(i.cle)}>
              <span aria-hidden className="mr-1">
                {i.icone}
              </span>
              {i.nom}
              <span className="ml-1.5 opacity-60">{COMPTE_PAR_INTENTION.get(i.cle)}</span>
            </Puce>
          ))}
        </div>
      ) : (
        <div className="hide-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1">
          <Puce actif={categorie === 'toutes'} onClick={() => setCategorie('toutes')}>
            Toutes
          </Puce>
          {CATEGORIES.map((c) => (
            <Puce key={c.cle} actif={categorie === c.cle} onClick={() => setCategorie(c.cle)}>
              <span aria-hidden className="mr-1">
                {c.icone}
              </span>
              {c.nom}
            </Puce>
          ))}
        </div>
      )}

      {descriptionAxe && (
        <p className="mb-4 text-sm text-[var(--fg-muted)]">{descriptionAxe}</p>
      )}

      <ul className="space-y-3">
        {liste.map((d) => (
          <CarteDoua
            key={d.id}
            doua={d}
            suivie={suivies.has(d.id)}
            translitVisible={translitVisible}
          />
        ))}
      </ul>

      {liste.length === 0 && (
        <Card className="text-center text-sm text-[var(--fg-muted)]">
          Aucune doua ne correspond à « {requete} ».
        </Card>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

function CarteDoua({
  doua,
  suivie,
  translitVisible,
}: {
  doua: Doua;
  suivie: boolean;
  translitVisible: boolean;
}) {
  const [ouvert, setOuvert] = useState(false);
  const categorie = CATEGORIES.find((c) => c.cle === doua.categorie);

  return (
    <Card as="li">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge>
          <span aria-hidden className="mr-1">
            {categorie?.icone}
          </span>
          {doua.quand}
        </Badge>
        {doua.repetitions && <Badge tone="accent">×{doua.repetitions}</Badge>}
        <span className="flex-1" />
        <button
          onClick={() => (suivie ? removeCard('doua', doua.id) : addCard('doua', doua.id))}
          aria-label={suivie ? 'Retirer des révisions' : 'Mémoriser cette doua'}
          className={cx(
            'rounded-lg px-2.5 py-1 text-sm transition-colors hover:bg-[var(--bg-sunken)]',
            suivie ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]'
          )}
        >
          {suivie ? '✓ à réviser' : '+ mémoriser'}
        </button>
      </div>

      <p className="arabic arabic-verse">{doua.ar}</p>

      {translitVisible && (
        <p className="mt-3 text-sm italic leading-relaxed text-[var(--fg-muted)]">
          {doua.translit}
        </p>
      )}

      <p className="mt-3 leading-relaxed">{doua.fr}</p>

      {/* Ce à quoi sert cette invocation */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {intentionsDe(doua.id).map((cle) => {
          const i = INTENTIONS.find((x) => x.cle === cle);
          if (!i) return null;
          return (
            <span
              key={cle}
              className="rounded-full bg-[var(--bg-sunken)] px-2 py-0.5 text-[11px] text-[var(--fg-muted)]"
            >
              <span aria-hidden className="mr-1">
                {i.icone}
              </span>
              {i.nom}
            </span>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-3">
        <span className="text-xs text-[var(--fg-muted)]">{doua.source}</span>
        {doua.note && (
          <button
            onClick={() => setOuvert((o) => !o)}
            className="text-xs text-[var(--accent)] hover:underline"
          >
            {ouvert ? 'Masquer la note' : 'Note'}
          </button>
        )}
      </div>

      {ouvert && doua.note && (
        <p className="mt-3 rounded-xl bg-[var(--bg-sunken)] p-3 text-sm leading-relaxed">
          {doua.note}
        </p>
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
        'rounded-xl px-4 py-2 text-sm font-medium transition-colors',
        actif
          ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
          : 'text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
      )}
    >
      {children}
    </button>
  );
}
