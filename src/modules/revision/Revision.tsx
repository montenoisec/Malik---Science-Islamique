import { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { dueCards, saveCardState, type Card as CarteDB, type CardKind } from '@/lib/db';
import { formatDue, mastery, review, type Grade } from '@/lib/srs';
import { formes, getLettre } from '@/data/alphabet';
import { getNom } from '@/data/noms-allah';
import { getRacine } from '@/data/racines-fr';
import { getDoua } from '@/data/douas';
import { chargerVerset, statRacine, type Verset } from '@/lib/quran';
import { Badge, Button, Card, Chargement, PageTitle, ProgressBar, Vide, cx } from '@/components/ui';

/**
 * Séance de révision.
 *
 * Une seule file pour tous les modules : racines arabes, versets mémorisés,
 * hadiths et douas passent par le même écran et le même algorithme.
 */
export default function Revision() {
  const [params] = useSearchParams();
  const kind = (params.get('type') as CardKind | null) ?? undefined;

  const [file, setFile] = useState<CarteDB[] | null>(null);
  const [index, setIndex] = useState(0);
  const [revelee, setRevelee] = useState(false);
  const [faites, setFaites] = useState(0);

  useEffect(() => {
    dueCards(kind).then((c) => {
      setFile(c);
      setIndex(0);
      setFaites(0);
      setRevelee(false);
    });
  }, [kind]);

  const carte = file?.[index];

  const noter = useCallback(
    async (note: Grade) => {
      if (!carte) return;
      await saveCardState(carte.id, review(carte.srs, note));
      setFaites((n) => n + 1);
      setRevelee(false);
      setIndex((i) => i + 1);
    },
    [carte]
  );

  // Raccourcis clavier : espace pour révéler, 1-4 pour noter.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!carte) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        setRevelee(true);
        return;
      }
      if (!revelee) return;
      const notes: Record<string, Grade> = {
        '1': 'oublie',
        '2': 'difficile',
        '3': 'correct',
        '4': 'facile',
      };
      const n = notes[e.key];
      if (n) {
        e.preventDefault();
        void noter(n);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [carte, revelee, noter]);

  if (!file) return <Chargement quoi="Préparation de la séance" />;

  if (file.length === 0) {
    return (
      <>
        <PageTitle titre="Révision" />
        <Vide titre="Rien à réviser pour l’instant.">
          <p>
            Ajoute des racines depuis le{' '}
            <Link to="/coran" className="text-[var(--accent)]">
              lecteur du Coran
            </Link>{' '}
            ou le{' '}
            <Link to="/arabe" className="text-[var(--accent)]">
              module Arabe
            </Link>
            .
          </p>
        </Vide>
      </>
    );
  }

  if (!carte) {
    return (
      <>
        <PageTitle titre="Séance terminée" />
        <Card className="text-center">
          <p className="text-3xl">✓</p>
          <p className="mt-3 font-medium">{faites} carte{faites > 1 ? 's' : ''} révisée{faites > 1 ? 's' : ''}.</p>
          <p className="mt-1 text-sm text-[var(--fg-muted)]">
            Reviens demain : c’est la régularité qui fait la mémoire, pas la durée.
          </p>
          <Link to="/" className="mt-5 inline-block">
            <Button variant="primary">Retour à l’accueil</Button>
          </Link>
        </Card>
      </>
    );
  }

  return (
    <>
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm text-[var(--fg-muted)]">
          <Link to="/" className="hover:text-[var(--fg)]">
            ← Quitter
          </Link>
          <span className="tabular-nums">
            {index + 1} / {file.length}
          </span>
        </div>
        <ProgressBar value={index} max={file.length} label="Progression de la séance" />
      </div>

      <CarteRevision carte={carte} revelee={revelee} onReveler={() => setRevelee(true)} />

      {revelee && (
        <div className="mt-6">
          <p className="mb-3 text-center text-xs text-[var(--fg-muted)]">
            Avec quelle facilité l’as-tu retrouvé ?
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <BoutonNote note="oublie" label="Oublié" touche="1" onClick={noter} carte={carte} />
            <BoutonNote note="difficile" label="Difficile" touche="2" onClick={noter} carte={carte} />
            <BoutonNote note="correct" label="Correct" touche="3" onClick={noter} carte={carte} />
            <BoutonNote note="facile" label="Facile" touche="4" onClick={noter} carte={carte} />
          </div>
        </div>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

function BoutonNote({
  note,
  label,
  touche,
  onClick,
  carte,
}: {
  note: Grade;
  label: string;
  touche: string;
  onClick: (n: Grade) => void;
  carte: CarteDB;
}) {
  const prochain = review(carte.srs, note);
  const tons: Record<Grade, string> = {
    oublie: 'border-red-500/40 hover:bg-red-500/10',
    difficile: 'border-amber-500/40 hover:bg-amber-500/10',
    correct: 'border-[var(--accent)]/40 hover:bg-[var(--accent-soft)]',
    facile: 'border-[var(--accent)]/60 hover:bg-[var(--accent-soft)]',
  };

  return (
    <button
      onClick={() => onClick(note)}
      className={cx(
        'rounded-xl border px-3 py-3 text-sm transition-colors',
        'bg-[var(--bg-raised)]',
        tons[note]
      )}
    >
      <span className="block font-medium">{label}</span>
      <span className="mt-0.5 block text-[11px] text-[var(--fg-muted)]">
        {formatDue(prochain.due)}
      </span>
      <span className="mt-1 hidden text-[10px] text-[var(--fg-muted)] sm:block">touche {touche}</span>
    </button>
  );
}

// ---------------------------------------------------------------------------

function CarteRevision({
  carte,
  revelee,
  onReveler,
}: {
  carte: CarteDB;
  revelee: boolean;
  onReveler: () => void;
}) {
  const contenu =
    carte.kind === 'lettre' ? (
      <CarteLettre ref_={carte.ref} revelee={revelee} />
    ) : carte.kind === 'racine' ? (
      <CarteRacine ref_={carte.ref} revelee={revelee} />
    ) : carte.kind === 'nom' ? (
      <CarteNom ref_={carte.ref} revelee={revelee} />
    ) : carte.kind === 'verset' ? (
      <CarteVerset ref_={carte.ref} revelee={revelee} />
    ) : carte.kind === 'doua' ? (
      <CarteDoua ref_={carte.ref} revelee={revelee} />
    ) : (
      <p className="text-center text-sm text-[var(--fg-muted)]">Type de carte inconnu.</p>
    );

  return (
    <Card className="min-h-[18rem]">
      <div className="mb-4 flex items-center justify-between">
        <Badge>{libelleType(carte.kind)}</Badge>
        {carte.srs.repetitions > 0 && (
          <span className="text-xs text-[var(--fg-muted)]">
            maîtrise {Math.round(mastery(carte.srs) * 100)} %
          </span>
        )}
      </div>

      {contenu}

      {!revelee && (
        <Button variant="primary" className="mt-6 w-full" onClick={onReveler}>
          Afficher la réponse <span className="ml-1 opacity-60">(espace)</span>
        </Button>
      )}
    </Card>
  );
}

function libelleType(k: CardKind): string {
  return {
    lettre: 'Lettre',
    racine: 'Racine arabe',
    nom: "Nom d'Allah",
    verset: 'Verset',
    hadith: 'Hadith',
    doua: 'Doua',
  }[k];
}

// ---------------------------------------------------------------------------

/** Carte d'un nom d'Allah : l'arabe d'abord, le sens ensuite. */
function CarteNom({ ref_, revelee }: { ref_: string; revelee: boolean }) {
  const nom = getNom(Number(ref_));
  if (!nom) {
    return <p className="text-center text-sm text-[var(--fg-muted)]">Nom introuvable.</p>;
  }

  return (
    <div className="text-center">
      <p className="arabic text-5xl leading-tight">{nom.ar}</p>

      {revelee && (
        <div className="mt-6 space-y-4">
          <div>
            <p className="text-sm italic text-[var(--fg-muted)]">{nom.translit}</p>
            <p className="mt-1 text-xl font-medium">{nom.fr}</p>
          </div>

          <p className="text-left text-sm leading-relaxed text-[var(--fg-muted)]">{nom.sens}</p>

          {nom.racine && (
            <p className="text-xs text-[var(--fg-muted)]">
              Racine <span className="arabic text-base text-[var(--fg)]">{nom.racine}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

/**
 * Carte d'une lettre : on montre la lettre isolée, et la réponse dévoile son
 * nom, son son, ses quatre formes et son exemple coranique.
 */
function CarteLettre({ ref_, revelee }: { ref_: string; revelee: boolean }) {
  const lettre = getLettre(ref_);
  if (!lettre) {
    return <p className="text-center text-sm text-[var(--fg-muted)]">Lettre introuvable.</p>;
  }

  const f = formes(lettre.ar);

  return (
    <div className="text-center">
      <p className="arabic text-7xl leading-none">{lettre.ar}</p>

      {revelee && (
        <div className="mt-6 space-y-4 text-left">
          <div className="text-center">
            <p className="text-xl font-medium">
              {lettre.nom} <span className="arabic text-[var(--fg-muted)]">{lettre.nomAr}</span>
            </p>
            <p className="mt-1 font-mono text-sm text-[var(--fg-muted)]">{lettre.translit}</p>
          </div>

          <div className="grid grid-cols-4 gap-2 rounded-xl bg-[var(--bg-sunken)] p-3 text-center">
            {(
              [
                ['Isolée', f.isolee],
                ['Initiale', f.initiale],
                ['Médiane', f.mediane],
                ['Finale', f.finale],
              ] as const
            ).map(([nom, forme]) => (
              <div key={nom}>
                <p className="text-[10px] uppercase tracking-wide text-[var(--fg-muted)]">{nom}</p>
                <p className="arabic mt-1 text-2xl leading-tight">{forme}</p>
              </div>
            ))}
          </div>

          <p className="text-sm leading-relaxed">{lettre.prononciation}</p>

          {lettre.memo && (
            <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/40 p-3 text-sm">
              {lettre.memo}
            </div>
          )}

          <p className="text-center text-sm text-[var(--fg-muted)]">
            <span className="arabic text-2xl text-[var(--fg)]">{lettre.exemple.ar}</span>
            {' — '}
            {lettre.exemple.fr}
          </p>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function CarteRacine({ ref_, revelee }: { ref_: string; revelee: boolean }) {
  const racine = getRacine(ref_);
  const stat = statRacine(ref_);

  if (!racine) {
    return (
      <div className="text-center">
        <p className="arabic text-4xl">{ref_}</p>
        <p className="mt-4 text-sm text-[var(--fg-muted)]">
          Cette racine n’a pas encore de fiche française.
        </p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <p className="arabic text-5xl leading-tight">{racine.root}</p>
      <p className="mt-2 text-sm italic text-[var(--fg-muted)]">{racine.translit}</p>
      {stat && (
        <p className="mt-1 text-xs text-[var(--fg-muted)]">{stat.count} occurrences dans le Coran</p>
      )}

      {revelee && (
        <div className="mt-6 space-y-4 text-left">
          <p className="text-center text-xl font-medium">{racine.sens}</p>
          <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{racine.champ}</p>

          <ul className="space-y-1.5">
            {racine.derives.map((d) => (
              <li key={d.ar} className="flex items-baseline justify-between gap-3 text-sm">
                <span className="arabic text-lg">{d.ar}</span>
                <span className="flex-1 border-b border-dotted border-[var(--border)]" />
                <span>{d.fr}</span>
              </li>
            ))}
          </ul>

          {racine.memo && (
            <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/40 p-3 text-sm">
              {racine.memo}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function CarteVerset({ ref_, revelee }: { ref_: string; revelee: boolean }) {
  const [verset, setVerset] = useState<Verset | null>(null);
  const [sourate, numero] = ref_.split(':').map(Number);

  useEffect(() => {
    chargerVerset(sourate, numero).then((v) => setVerset(v ?? null));
  }, [sourate, numero]);

  if (!verset) return <Chargement quoi="Chargement du verset" />;

  return (
    <div>
      <p className="mb-3 text-center text-xs text-[var(--fg-muted)]">
        Sourate {sourate}, verset {numero}
      </p>
      <p className="arabic arabic-verse text-center">{verset.ar}</p>

      {revelee && (
        <p className="mt-6 leading-relaxed text-[var(--fg-muted)]">
          {verset.fr.hamidullah ?? verset.fr.maash}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function CarteDoua({ ref_, revelee }: { ref_: string; revelee: boolean }) {
  const doua = getDoua(ref_);
  if (!doua) return <p className="text-center text-sm text-[var(--fg-muted)]">Doua introuvable.</p>;

  return (
    <div>
      <p className="mb-4 text-center text-sm text-[var(--fg-muted)]">{doua.quand}</p>
      <p className="arabic arabic-verse text-center">{doua.ar}</p>

      {revelee && (
        <div className="mt-6 space-y-3">
          <p className="text-sm italic text-[var(--fg-muted)]">{doua.translit}</p>
          <p className="leading-relaxed">{doua.fr}</p>
          <p className="text-xs text-[var(--fg-muted)]">{doua.source}</p>
        </div>
      )}
    </div>
  );
}
