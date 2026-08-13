import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  chargerSourate,
  metaSourate,
  RECITATEURS,
  TRADUCTIONS,
  urlAudio,
  type CleTraduction,
  type Mot,
  type Sourate,
  type Verset,
} from '@/lib/quran';
import { couverture, glose } from '@/lib/gloss';
import { phonetiqueMot } from '@/lib/phonetique';
import { bumpToday, db, getSetting, setSetting } from '@/lib/db';
import { Badge, Button, Chargement, Erreur, cx } from '@/components/ui';
import PanneauMot from './PanneauMot';

const BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

export default function Lecteur() {
  const { sourate } = useParams();
  const numero = Number(sourate);
  const meta = metaSourate(numero);

  const [data, setData] = useState<Sourate | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  const [motActif, setMotActif] = useState<Mot | null>(null);
  const [motAMot, setMotAMot] = useState(true);
  const [phonetiqueVisible, setPhonetiqueVisible] = useState(true);
  const [traduction, setTraduction] = useState<CleTraduction>('hamidullah');
  const [recitateur, setRecitateur] = useState(RECITATEURS[0].cle);

  const [searchParams, setSearchParams] = useSearchParams();
  const versetCible = Number(searchParams.get('v')) || null;

  // Préférences de lecture, conservées d'une session à l'autre.
  useEffect(() => {
    void getSetting<boolean>('lecture.motAMot', true).then(setMotAMot);
    void getSetting<boolean>('lecture.phonetique', true).then(setPhonetiqueVisible);
    void getSetting<CleTraduction>('lecture.traduction', 'hamidullah').then(setTraduction);
    void getSetting<string>('lecture.recitateur', RECITATEURS[0].cle).then(setRecitateur);
  }, []);

  useEffect(() => {
    if (!meta) {
      setErreur(`La sourate ${sourate} n'existe pas.`);
      return;
    }
    let vivant = true;
    setData(null);
    setErreur(null);

    chargerSourate(numero)
      .then((s) => vivant && setData(s))
      .catch((e: Error) => vivant && setErreur(e.message));

    return () => {
      vivant = false;
    };
  }, [numero, meta, sourate]);

  // Une visite compte comme lecture dans le journal quotidien.
  useEffect(() => {
    if (data) void bumpToday({ versesRead: 1 });
  }, [data]);

  if (erreur) {
    return (
      <div className="mx-auto max-w-4xl p-4 sm:p-6">
        <Erreur message={erreur} />
        <Link to="/coran" className="mt-4 inline-block text-sm text-[var(--accent)]">
          ← Retour à la liste des sourates
        </Link>
      </div>
    );
  }

  if (!meta || !data) return <Chargement quoi={`Chargement de la sourate ${sourate}`} />;

  return (
    <div className="pb-12">
      <EnTete
        meta={meta}
        motAMot={motAMot}
        onMotAMot={(v) => {
          setMotAMot(v);
          void setSetting('lecture.motAMot', v);
        }}
        phonetiqueVisible={phonetiqueVisible}
        onPhonetique={(v) => {
          setPhonetiqueVisible(v);
          void setSetting('lecture.phonetique', v);
        }}
        traduction={traduction}
        onTraduction={(v) => {
          setTraduction(v);
          void setSetting('lecture.traduction', v);
        }}
        recitateur={recitateur}
        onRecitateur={(v) => {
          setRecitateur(v);
          void setSetting('lecture.recitateur', v);
        }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {meta.bismillahPre && (
          <p className="arabic arabic-verse my-8 text-center opacity-80">{BISMILLAH}</p>
        )}

        <ol className="space-y-10">
          {data.verses.map((v) => (
            <BlocVerset
              key={v.n}
              sourate={numero}
              verset={v}
              motAMot={motAMot}
              phonetiqueVisible={phonetiqueVisible}
              traduction={traduction}
              recitateur={recitateur}
              cible={versetCible === v.n}
              onMot={setMotActif}
            />
          ))}
        </ol>

        <NavigationSourates numero={numero} />
      </div>

      {motActif && <PanneauMot mot={motActif} onFermer={() => setMotActif(null)} />}

      {versetCible && (
        <button
          onClick={() => setSearchParams({})}
          className="fixed bottom-24 right-4 z-20 rounded-full border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2 text-xs shadow-lg md:bottom-6"
        >
          Retirer la mise en évidence
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function EnTete({
  meta,
  motAMot,
  onMotAMot,
  phonetiqueVisible,
  onPhonetique,
  traduction,
  onTraduction,
  recitateur,
  onRecitateur,
}: {
  meta: NonNullable<ReturnType<typeof metaSourate>>;
  motAMot: boolean;
  onMotAMot: (v: boolean) => void;
  phonetiqueVisible: boolean;
  onPhonetique: (v: boolean) => void;
  traduction: CleTraduction;
  onTraduction: (v: CleTraduction) => void;
  recitateur: string;
  onRecitateur: (v: string) => void;
}) {
  const [ouvert, setOuvert] = useState(false);

  return (
    <div className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/coran"
          className="rounded-lg px-2 py-1 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]"
          aria-label="Retour à la liste des sourates"
        >
          ←
        </Link>

        <div className="min-w-0 flex-1">
          <h1 className="truncate font-semibold">
            {meta.number}. {meta.nameTranslit}
          </h1>
          <p className="truncate text-xs text-[var(--fg-muted)]">
            {meta.nameFr} · {meta.verses} versets
          </p>
        </div>

        <span className="arabic hidden text-xl sm:block">{meta.nameAr}</span>

        <Link to={`/hifdh/${meta.number}`}>
          <Button size="sm" variant="ghost" title="Mémoriser cette sourate">
            ✿ Hifdh
          </Button>
        </Link>

        <Button size="sm" variant="ghost" onClick={() => setOuvert((o) => !o)} aria-expanded={ouvert}>
          ⚙
        </Button>
      </div>

      {ouvert && (
        <div className="mx-auto max-w-4xl space-y-3 border-t border-[var(--border)] px-4 py-4 sm:px-6">
          <label className="flex items-center justify-between gap-4 text-sm">
            <span>
              Traduction mot à mot
              <span className="block text-xs text-[var(--fg-muted)]">
                Racine et sens français sous chaque mot arabe
              </span>
            </span>
            <input
              type="checkbox"
              checked={motAMot}
              onChange={(e) => onMotAMot(e.target.checked)}
              className="h-5 w-5 accent-[var(--accent)]"
            />
          </label>

          <label className="flex items-center justify-between gap-4 text-sm">
            <span>
              Phonétique
              <span className="block text-xs text-[var(--fg-muted)]">
                Comment se prononce chaque mot, en conventions françaises
              </span>
            </span>
            <input
              type="checkbox"
              checked={phonetiqueVisible}
              onChange={(e) => onPhonetique(e.target.checked)}
              className="h-5 w-5 accent-[var(--accent)]"
            />
          </label>

          <label className="flex items-center justify-between gap-4 text-sm">
            <span>Traduction du verset</span>
            <select
              value={traduction}
              onChange={(e) => onTraduction(e.target.value as CleTraduction)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] px-2 py-1.5 text-sm"
            >
              {TRADUCTIONS.map((t) => (
                <option key={t.cle} value={t.cle}>
                  {t.nom}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center justify-between gap-4 text-sm">
            <span>Récitateur</span>
            <select
              value={recitateur}
              onChange={(e) => onRecitateur(e.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] px-2 py-1.5 text-sm"
            >
              {RECITATEURS.map((r) => (
                <option key={r.cle} value={r.cle}>
                  {r.nom}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function BlocVerset({
  sourate,
  verset,
  motAMot,
  phonetiqueVisible,
  traduction,
  recitateur,
  cible,
  onMot,
}: {
  sourate: number;
  verset: Verset;
  motAMot: boolean;
  phonetiqueVisible: boolean;
  traduction: CleTraduction;
  recitateur: string;
  cible: boolean;
  onMot: (m: Mot) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const id = `${sourate}:${verset.n}`;

  const marque = useLiveQuery(() => db.bookmarks.get(id), [id]);
  const couv = useMemo(() => couverture(verset.words), [verset.words]);

  useEffect(() => {
    if (cible) ref.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [cible]);

  async function basculerMarque() {
    if (marque) await db.bookmarks.delete(id);
    else
      await db.bookmarks.add({
        id,
        surah: sourate,
        verse: verset.n,
        note: null,
        createdAt: Date.now(),
      });
  }

  return (
    <li
      ref={ref}
      id={`v${verset.n}`}
      className={cx(
        'scroll-mt-24 rounded-2xl transition-colors',
        cible && 'bg-[var(--accent-soft)]/40 p-4 ring-1 ring-[var(--accent)]/30'
      )}
    >
      {/* Barre du verset */}
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-full bg-[var(--bg-sunken)] px-2.5 py-0.5 text-xs font-medium tabular-nums text-[var(--fg-muted)]">
          {sourate}:{verset.n}
        </span>

        <LecteurAudio sourate={sourate} verset={verset.n} recitateur={recitateur} />

        <button
          onClick={basculerMarque}
          aria-label={marque ? 'Retirer le marque-page' : 'Ajouter un marque-page'}
          className={cx(
            'rounded-lg px-2 py-1 text-sm transition-colors hover:bg-[var(--bg-sunken)]',
            marque ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]'
          )}
        >
          {marque ? '★' : '☆'}
        </button>

        <Link
          to={`/tafsir/${sourate}/${verset.n}`}
          className="rounded-lg px-2 py-1 text-xs text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-sunken)] hover:text-[var(--accent)]"
          title="Étudier ce verset"
        >
          ✎ Étudier
        </Link>

        <span className="flex-1" />

        {motAMot && couv.pourcentage < 100 && (
          <Badge tone={couv.pourcentage >= 70 ? 'neutral' : 'warn'}>
            {couv.pourcentage}% en français
          </Badge>
        )}
      </div>

      {/* Texte arabe complet */}
      <p className="arabic arabic-verse">{verset.ar}</p>

      {/* Mot à mot */}
      {motAMot && (
        <div className="mt-5 flex flex-row-reverse flex-wrap gap-x-1 gap-y-3">
          {verset.words.map((m, i) => (
            <MotChip
              key={i}
              mot={m}
              phonetiqueVisible={phonetiqueVisible}
              onClick={() => onMot(m)}
            />
          ))}
        </div>
      )}

      {/* Traduction française */}
      <p className="mt-5 leading-relaxed text-[var(--fg-muted)]">
        {verset.fr[traduction] ?? verset.fr.hamidullah ?? '—'}
      </p>
    </li>
  );
}

// ---------------------------------------------------------------------------

function MotChip({
  mot,
  phonetiqueVisible,
  onClick,
}: {
  mot: Mot;
  phonetiqueVisible: boolean;
  onClick: () => void;
}) {
  const g = glose(mot);
  const enAnglais = g.source === 'en' || g.source === 'aucune';

  // Calculée depuis l'arabe vocalisé plutôt que reprise de Quran.com, dont la
  // translittération est anglaise (« sh » pour ش, « u » pour la damma).
  const son = useMemo(() => (phonetiqueVisible ? phonetiqueMot(mot.ar) : ''), [mot.ar, phonetiqueVisible]);

  return (
    <button
      onClick={onClick}
      className={cx(
        'group min-w-[4.5rem] rounded-xl px-2 py-1.5 text-center transition-colors',
        'hover:bg-[var(--accent-soft)]/60 focus-visible:outline-2 focus-visible:outline-[var(--accent)]'
      )}
      title={mot.root ? `Racine : ${mot.root}` : undefined}
    >
      <span className="arabic arabic-word block leading-tight">{mot.ar}</span>

      {son && (
        <span className="mt-0.5 block text-[11px] italic leading-tight text-[var(--accent)]">
          {son}
        </span>
      )}

      <span
        className={cx(
          'mt-0.5 block text-[11px] leading-tight',
          enAnglais ? 'italic text-[var(--fg-muted)]/70' : 'text-[var(--fg-muted)]'
        )}
      >
        {g.fr}
      </span>
      {mot.root && (
        <span className="arabic mt-0.5 block text-[10px] leading-tight text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
          {mot.root}
        </span>
      )}
    </button>
  );
}

// ---------------------------------------------------------------------------

function LecteurAudio({
  sourate,
  verset,
  recitateur,
}: {
  sourate: number;
  verset: number;
  recitateur: string;
}) {
  const [enLecture, setEnLecture] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const rec = RECITATEURS.find((r) => r.cle === recitateur) ?? RECITATEURS[0];

  const basculer = useCallback(() => {
    if (!audioRef.current) {
      const a = new Audio(urlAudio(sourate, verset, rec));
      a.addEventListener('ended', () => setEnLecture(false));
      a.addEventListener('error', () => setEnLecture(false));
      audioRef.current = a;
    }

    if (enLecture) {
      audioRef.current.pause();
      setEnLecture(false);
    } else {
      void audioRef.current.play().then(
        () => setEnLecture(true),
        () => setEnLecture(false)
      );
    }
  }, [enLecture, sourate, verset, rec]);

  // Le récitateur peut changer pendant la lecture : on repart de zéro.
  useEffect(() => {
    audioRef.current?.pause();
    audioRef.current = null;
    setEnLecture(false);
  }, [recitateur]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  return (
    <button
      onClick={basculer}
      aria-label={enLecture ? 'Mettre en pause' : 'Écouter le verset'}
      className="rounded-lg px-2 py-1 text-sm text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-sunken)] hover:text-[var(--accent)]"
    >
      {enLecture ? '❚❚' : '▶'}
    </button>
  );
}

// ---------------------------------------------------------------------------

function NavigationSourates({ numero }: { numero: number }) {
  const precedente = numero > 1 ? metaSourate(numero - 1) : undefined;
  const suivante = numero < 114 ? metaSourate(numero + 1) : undefined;

  return (
    <nav className="mt-12 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-6">
      {precedente ? (
        <Link to={`/coran/${precedente.number}`} className="text-sm hover:text-[var(--accent)]">
          ← {precedente.nameTranslit}
        </Link>
      ) : (
        <span />
      )}
      {suivante ? (
        <Link to={`/coran/${suivante.number}`} className="text-sm hover:text-[var(--accent)]">
          {suivante.nameTranslit} →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
