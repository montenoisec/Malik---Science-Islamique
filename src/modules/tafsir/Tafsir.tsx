import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  chargerVerset,
  metaSourate,
  TRADUCTIONS,
  type Mot,
  type Verset,
} from '@/lib/quran';
import { couverture, glose } from '@/lib/gloss';
import { Badge, Card, Chargement, Erreur, cx } from '@/components/ui';

/**
 * Étude d'un verset.
 *
 * Aucun tafsir français n'est disponible en accès ouvert : ni Quran.com, ni les
 * corpus publics n'en proposent (arabe, anglais, ourdou, bengali, russe et
 * kurde seulement). Plutôt que de faire passer une traduction automatique pour
 * un commentaire, cet écran réunit ce qui aide réellement à comprendre un
 * verset en français — les deux traductions confrontées, le mot à mot, les
 * racines — et donne accès aux tafsirs existants en indiquant leur langue.
 */

interface SourceTafsir {
  id: number;
  nom: string;
  auteur: string;
  langue: 'arabe' | 'anglais';
  note: string;
}

const TAFSIRS: SourceTafsir[] = [
  {
    id: 16,
    nom: 'Tafsir al-Muyassar',
    auteur: 'Collectif, Complexe du Roi Fahd',
    langue: 'arabe',
    note: "Arabe volontairement simple : c'est le tafsir conseillé quand on apprend la langue.",
  },
  {
    id: 91,
    nom: "Tafsir as-Sa'di",
    auteur: "Abd ar-Rahman as-Sa'di",
    langue: 'arabe',
    note: 'Concis et clair, très répandu dans les cursus contemporains.',
  },
  {
    id: 169,
    nom: 'Ibn Kathir (abrégé)',
    auteur: 'Ibn Kathir',
    langue: 'anglais',
    note: "Le tafsir classique par excellence, appuyé sur les hadiths et les causes de révélation.",
  },
];

export default function Tafsir() {
  const { sourate, verset } = useParams();
  const numSourate = Number(sourate);
  const numVerset = Number(verset);
  const meta = metaSourate(numSourate);

  const [data, setData] = useState<Verset | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [source, setSource] = useState(TAFSIRS[0]);

  useEffect(() => {
    let vivant = true;
    setData(null);
    chargerVerset(numSourate, numVerset)
      .then((v) => {
        if (!vivant) return;
        if (!v) setErreur(`Le verset ${sourate}:${verset} n'existe pas.`);
        else setData(v);
      })
      .catch((e: Error) => vivant && setErreur(e.message));
    return () => {
      vivant = false;
    };
  }, [numSourate, numVerset, sourate, verset]);

  const couv = useMemo(() => (data ? couverture(data.words) : null), [data]);

  if (erreur) return <Erreur message={erreur} />;
  if (!meta || !data) return <Chargement quoi="Chargement du verset" />;

  return (
    <>
      <Link
        to={`/coran/${numSourate}?v=${numVerset}`}
        className="mb-4 inline-block text-sm text-[var(--fg-muted)] hover:text-[var(--fg)]"
      >
        ← {meta.nameTranslit}
      </Link>

      <div className="mb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Badge>
            {numSourate}:{numVerset}
          </Badge>
          <span className="text-xs text-[var(--fg-muted)]">
            {meta.nameFr} · sourate {meta.revelation}
          </span>
        </div>
        <p className="arabic arabic-verse">{data.ar}</p>
      </div>

      {/* Les deux traductions françaises, confrontées */}
      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">
          Les deux traductions françaises
        </h2>
        <p className="mb-4 text-xs leading-relaxed text-[var(--fg-muted)]">
          Les comparer est le premier réflexe d’étude : là où elles divergent, c’est que l’arabe
          porte une nuance qu’aucune des deux ne rend seule.
        </p>
        <ul className="space-y-4">
          {TRADUCTIONS.map((t) => (
            <li key={t.cle}>
              <p className="text-xs font-medium text-[var(--accent)]">{t.nom}</p>
              <p className="mt-1 leading-relaxed">{data.fr[t.cle] ?? '—'}</p>
            </li>
          ))}
        </ul>
      </Card>

      {/* Mot à mot */}
      <Card className="mb-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-sm font-medium text-[var(--fg-muted)]">Mot à mot</h2>
          {couv && couv.pourcentage < 100 && (
            <Badge tone={couv.pourcentage >= 70 ? 'neutral' : 'warn'}>
              {couv.pourcentage} % en français
            </Badge>
          )}
        </div>
        <ul className="divide-y divide-[var(--border)]">
          {data.words.map((m, i) => (
            <LigneMot key={i} mot={m} />
          ))}
        </ul>
      </Card>

      {/* Tafsirs disponibles */}
      <Card>
        <h2 className="mb-2 text-sm font-medium text-[var(--fg-muted)]">Commentaires (tafsir)</h2>
        <p className="mb-4 text-xs leading-relaxed text-[var(--fg-muted)]">
          Aucun tafsir n’existe en français en accès ouvert. Ceux-ci sont donc en arabe ou en
          anglais — la langue est indiquée sur chaque onglet. Pour un tafsir français, il faut se
          tourner vers l’édition papier.
        </p>

        <div className="hide-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1">
          {TAFSIRS.map((t) => (
            <button
              key={t.id}
              onClick={() => setSource(t)}
              className={cx(
                'shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors',
                source.id === t.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
              )}
            >
              {t.nom}
              <span className="ml-1.5 opacity-60">({t.langue})</span>
            </button>
          ))}
        </div>

        <p className="mb-3 text-xs text-[var(--fg-muted)]">
          {source.auteur} — {source.note}
        </p>

        <ContenuTafsir source={source} sourate={numSourate} verset={numVerset} />
      </Card>
    </>
  );
}

// ---------------------------------------------------------------------------

function LigneMot({ mot }: { mot: Mot }) {
  const g = glose(mot);
  const enAnglais = g.source === 'en' || g.source === 'aucune';

  return (
    <li className="flex items-baseline gap-3 py-2.5">
      <span className="arabic w-32 shrink-0 text-right text-xl">{mot.ar}</span>

      <span className="min-w-0 flex-1">
        <span className={cx('block text-sm', enAnglais && 'italic text-[var(--fg-muted)]')}>
          {g.fr}
          {enAnglais && <span className="ml-2 text-[10px] not-italic">(anglais)</span>}
        </span>
        {mot.translit && (
          <span className="block text-xs italic text-[var(--fg-muted)]">{mot.translit}</span>
        )}
      </span>

      {mot.root && (
        <Link
          to={`/arabe/${encodeURIComponent(mot.root)}`}
          className="arabic shrink-0 rounded px-2 py-0.5 text-base text-[var(--accent)] hover:bg-[var(--bg-sunken)]"
          title={`Racine ${mot.root}`}
        >
          {mot.root}
        </Link>
      )}
    </li>
  );
}

// ---------------------------------------------------------------------------

function ContenuTafsir({
  source,
  sourate,
  verset,
}: {
  source: SourceTafsir;
  sourate: number;
  verset: number;
}) {
  const [texte, setTexte] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);

  useEffect(() => {
    let vivant = true;
    setTexte(null);
    setErreur(null);

    fetch(`https://api.quran.com/api/v4/tafsirs/${source.id}/by_ayah/${sourate}:${verset}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d) => {
        if (!vivant) return;
        const brut: string = d?.tafsir?.text ?? '';
        setTexte(nettoyerHtml(brut));
      })
      .catch(() => {
        if (vivant) {
          setErreur(
            'Commentaire indisponible — il faut une connexion pour le charger la première fois.'
          );
        }
      });

    return () => {
      vivant = false;
    };
  }, [source.id, sourate, verset]);

  if (erreur) return <p className="text-sm text-[var(--fg-muted)]">{erreur}</p>;
  if (texte === null) return <Chargement quoi="Chargement du commentaire" />;
  if (!texte) {
    return (
      <p className="text-sm text-[var(--fg-muted)]">
        Ce commentaire ne couvre pas ce verset séparément.
      </p>
    );
  }

  return (
    <div
      className={cx(
        'rounded-xl bg-[var(--bg-sunken)] p-4 leading-relaxed',
        source.langue === 'arabe' ? 'arabic text-lg' : 'text-sm'
      )}
    >
      {texte.split('\n').map((p, i) => (
        <p key={i} className={i > 0 ? 'mt-3' : undefined}>
          {p}
        </p>
      ))}
    </div>
  );
}

/** Les tafsirs de Quran.com arrivent en HTML — on n'en garde que le texte. */
function nettoyerHtml(html: string): string {
  return html
    .replace(/<\/(p|div|h\d)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n');
}
