import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  DIFFICILES,
  formes,
  LETTRES,
  LUNAIRES,
  NON_LIANTES,
  SIGNES,
  SOLAIRES,
  type Lettre,
} from '@/data/alphabet';
import { addCard, db, getSetting, removeCard, setSetting } from '@/lib/db';
import { masteryLevel } from '@/lib/srs';
import { commentInstaller, detecterVoix, prononcer, stopper, type Voix } from '@/lib/voix';
import { Badge, Button, Card, PageTitle, ProgressBar, cx } from '@/components/ui';

type Filtre = 'toutes' | 'difficiles' | 'non-liantes' | 'solaires' | 'lunaires';

const FILTRES: { cle: Filtre; label: string; aide: string }[] = [
  { cle: 'toutes', label: 'Les 28 lettres', aide: "L'alphabet dans l'ordre traditionnel." },
  {
    cle: 'difficiles',
    label: `Sons absents du français (${DIFFICILES.length})`,
    aide: "Ceux qui demandent un vrai travail d'oreille. Commence par là si tu bloques à la lecture.",
  },
  {
    cle: 'non-liantes',
    label: `Ne s'attachent pas (${NON_LIANTES.length})`,
    aide: "Ces six lettres ne se lient jamais à la suivante — c'est ce qui crée les coupures au milieu des mots.",
  },
  {
    cle: 'solaires',
    label: `Solaires (${SOLAIRES.length})`,
    aide: "Devant elles, le « l » de « al- » disparaît : ٱلشَّمْس se lit ash-shams, pas al-shams.",
  },
  {
    cle: 'lunaires',
    label: `Lunaires (${LUNAIRES.length})`,
    aide: "Devant elles, le « l » de « al- » reste audible : ٱلْقَمَر se lit al-qamar.",
  },
];

export default function Alphabet() {
  const [filtre, setFiltre] = useState<Filtre>('toutes');
  const [choisie, setChoisie] = useState<Lettre | null>(null);

  const [survolee, setSurvolee] = useState<{ lettre: Lettre; x: number; y: number } | null>(null);
  const [voix, setVoix] = useState<Voix>({ etat: 'inconnu', nom: null });
  const [sonAuSurvol, setSonAuSurvol] = useState(true);
  const minuteur = useRef<number | null>(null);

  const cartes = useLiveQuery(() => db.cards.where('kind').equals('lettre').toArray(), []);
  const parRef = useMemo(() => new Map((cartes ?? []).map((c) => [c.ref, c])), [cartes]);

  useEffect(() => {
    void detecterVoix().then(setVoix);
    void getSetting<boolean>('alphabet.sonAuSurvol', true).then(setSonAuSurvol);
    return () => stopper();
  }, []);

  /**
   * Survol d'une lettre.
   *
   * Le nom s'affiche immédiatement — c'est le retour dont on a besoin pour
   * mémoriser. La prononciation, elle, attend 250 ms : sans ce délai, traverser
   * le tableau déclencherait vingt-huit lectures à la suite.
   */
  const surSurvol = useCallback(
    (lettre: Lettre, cible: HTMLElement) => {
      const r = cible.getBoundingClientRect();
      setSurvolee({ lettre, x: r.left + r.width / 2, y: r.top });

      if (minuteur.current) window.clearTimeout(minuteur.current);
      if (!sonAuSurvol || voix.etat !== 'prete') return;

      minuteur.current = window.setTimeout(() => prononcer(lettre.nomAr), 250);
    },
    [sonAuSurvol, voix.etat]
  );

  const finSurvol = useCallback(() => {
    if (minuteur.current) window.clearTimeout(minuteur.current);
    setSurvolee(null);
  }, []);

  const liste = useMemo(() => {
    switch (filtre) {
      case 'difficiles':
        return DIFFICILES;
      case 'non-liantes':
        return NON_LIANTES;
      case 'solaires':
        return SOLAIRES;
      case 'lunaires':
        return LUNAIRES;
      default:
        return LETTRES;
    }
  }, [filtre]);

  const suivies = parRef.size;
  const aide = FILTRES.find((f) => f.cle === filtre)?.aide;

  async function ajouterLot(lettres: Lettre[]) {
    for (const l of lettres) {
      if (!parRef.has(l.ar)) await addCard('lettre', l.ar);
    }
  }

  return (
    <>
      <PageTitle
        titre="L’alphabet arabe"
        sous="28 lettres, écrites de droite à gauche. Leur forme change selon leur place dans le mot."
      />

      {/* Progression */}
      <Card className="mb-6">
        <div className="mb-2 flex items-baseline justify-between">
          <p className="text-sm">
            <span className="text-xl font-semibold tabular-nums">{suivies}</span>{' '}
            <span className="text-[var(--fg-muted)]">lettres sur 28 dans mes révisions</span>
          </p>
          <p className="text-sm tabular-nums text-[var(--accent)]">
            {Math.round((suivies / LETTRES.length) * 100)} %
          </p>
        </div>
        <ProgressBar value={suivies} max={LETTRES.length} label="Lettres suivies" />

        {suivies < LETTRES.length && (
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => ajouterLot(DIFFICILES)}>
              + les {DIFFICILES.length} sons difficiles
            </Button>
            <Button size="sm" onClick={() => ajouterLot(LETTRES)}>
              + les 28 lettres
            </Button>
          </div>
        )}
      </Card>

      {/* Prononciation au survol */}
      <Card className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium">Prononciation au survol</p>
            <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
              {voix.etat === 'prete'
                ? `Passe le curseur sur une ligne : le nom s’affiche et la lettre est prononcée (voix ${voix.nom}).`
                : 'Passe le curseur sur une ligne : le nom et le son s’affichent aussitôt.'}
            </p>
          </div>

          {voix.etat === 'prete' && (
            <label className="flex shrink-0 items-center gap-2 text-sm">
              <span>Son</span>
              <input
                type="checkbox"
                checked={sonAuSurvol}
                onChange={(e) => {
                  setSonAuSurvol(e.target.checked);
                  void setSetting('alphabet.sonAuSurvol', e.target.checked);
                  if (!e.target.checked) stopper();
                }}
                className="h-5 w-5 accent-[var(--accent)]"
              />
            </label>
          )}
        </div>

        {voix.etat === 'sans-voix-arabe' && (
          <div className="mt-3 rounded-xl bg-[var(--bg-sunken)] p-3">
            <p className="text-xs font-medium">Aucune voix arabe n’est installée sur cet appareil.</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
              Malik ne lira donc rien à voix haute : faire lire de l’arabe par une voix française
              t’apprendrait de mauvaises prononciations. {commentInstaller()}
            </p>
          </div>
        )}

        {voix.etat === 'non-supportee' && (
          <p className="mt-3 text-xs text-[var(--fg-muted)]">
            Ce navigateur ne gère pas la synthèse vocale. Le nom et le son s’affichent tout de
            même au survol.
          </p>
        )}
      </Card>

      {/* Filtres */}
      <div className="hide-scrollbar mb-3 flex gap-2 overflow-x-auto pb-1">
        {FILTRES.map((f) => (
          <button
            key={f.cle}
            onClick={() => setFiltre(f.cle)}
            className={cx(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors',
              filtre === f.cle
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {aide && <p className="mb-5 text-sm text-[var(--fg-muted)]">{aide}</p>}

      {/* Le tableau des formes */}
      <Card className="mb-6 overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-sm">
            <caption className="px-5 pt-5 text-left text-xs text-[var(--fg-muted)]">
              Les quatre formes se lisent de droite à gauche. Pour les six lettres qui ne
              s’attachent pas, les formes initiale et médiane sont volontairement identiques à
              l’isolée et à la finale : c’est ainsi qu’elles s’écrivent réellement.
            </caption>
            <thead>
              <tr className="border-b border-[var(--border)] text-xs text-[var(--fg-muted)]">
                <th scope="col" className="px-4 py-3 text-left font-medium">
                  Lettre
                </th>
                <th scope="col" className="px-3 py-3 text-left font-medium">
                  Nom
                </th>
                <th scope="col" className="px-3 py-3 text-left font-medium">
                  Son
                </th>
                <th scope="col" className="px-2 py-3 text-center font-medium">
                  Isolée
                </th>
                <th scope="col" className="px-2 py-3 text-center font-medium">
                  Initiale
                </th>
                <th scope="col" className="px-2 py-3 text-center font-medium">
                  Médiane
                </th>
                <th scope="col" className="px-2 py-3 text-center font-medium">
                  Finale
                </th>
                <th scope="col" className="px-3 py-3 text-right font-medium">
                  Réviser
                </th>
              </tr>
            </thead>
            <tbody>
              {liste.map((l) => {
                const f = formes(l.ar);
                const carte = parRef.get(l.ar);
                return (
                  <tr
                    key={l.ar}
                    onPointerEnter={(e) => surSurvol(l, e.currentTarget)}
                    onPointerLeave={finSurvol}
                    className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-sunken)]/60"
                  >
                    <th scope="row" className="px-4 py-2 text-left font-normal">
                      <button
                        onClick={() => setChoisie(l)}
                        onFocus={(e) => surSurvol(l, e.currentTarget)}
                        onBlur={finSurvol}
                        className="arabic text-3xl leading-none hover:text-[var(--accent)]"
                        aria-label={`Lettre ${l.nom}, ${l.translit}. Ouvrir le détail.`}
                      >
                        {l.ar}
                      </button>
                    </th>

                    <td className="px-3 py-2">
                      <button onClick={() => setChoisie(l)} className="text-left hover:underline">
                        <span className="block">{l.nom}</span>
                        <span className="block text-xs text-[var(--fg-muted)]">
                          {l.difficile ? 'son absent du français' : l.articulation.split(',')[0]}
                        </span>
                      </button>
                    </td>

                    <td className="px-3 py-2 font-mono text-xs">{l.translit}</td>

                    <td className="arabic px-2 py-2 text-center text-2xl">{f.isolee}</td>
                    <td className="arabic px-2 py-2 text-center text-2xl">{f.initiale}</td>
                    <td className="arabic px-2 py-2 text-center text-2xl">{f.mediane}</td>
                    <td className="arabic px-2 py-2 text-center text-2xl">{f.finale}</td>

                    <td className="px-3 py-2 text-right">
                      <button
                        onClick={() =>
                          carte ? removeCard('lettre', l.ar) : addCard('lettre', l.ar)
                        }
                        aria-label={
                          carte ? `Retirer ${l.nom} des révisions` : `Réviser la lettre ${l.nom}`
                        }
                        className={cx(
                          'rounded-lg px-2 py-1 transition-colors hover:bg-[var(--bg-sunken)]',
                          carte ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]'
                        )}
                      >
                        {carte ? '✓' : '+'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Voyelles et signes */}
      <section className="mb-6">
        <h2 className="mb-2 font-medium">Les voyelles brèves et les signes</h2>
        <p className="mb-4 text-sm leading-relaxed text-[var(--fg-muted)]">
          L’arabe n’écrit pas les voyelles courtes : ce sont des signes ajoutés au-dessus ou en
          dessous des lettres. Le Coran est entièrement vocalisé — un texte ordinaire ne l’est
          presque jamais.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {SIGNES.map((s) => (
            <li
              key={s.nom}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-3"
            >
              <div className="flex items-baseline gap-3">
                <span className="arabic w-12 shrink-0 text-center text-2xl">{s.exemple}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium">
                    {s.nom}{' '}
                    <span className="arabic text-[var(--fg-muted)]">{s.nomAr}</span>
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--fg-muted)]">{s.role}</span>
                </span>
              </div>
              {s.note && <p className="mt-2 text-xs text-[var(--fg-muted)]">{s.note}</p>}
            </li>
          ))}
        </ul>
      </section>

      {survolee && <Infobulle lettre={survolee.lettre} x={survolee.x} y={survolee.y} />}

      {choisie && (
        <PanneauLettre
          lettre={choisie}
          dansLeDeck={parRef.has(choisie.ar)}
          niveau={
            parRef.get(choisie.ar) ? masteryLevel(parRef.get(choisie.ar)!.srs) : null
          }
          peutParler={voix.etat === 'prete'}
          onFermer={() => setChoisie(null)}
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------

/**
 * Étiquette affichée au survol d'une ligne.
 *
 * Positionnée en `fixed` au-dessus de la ligne survolée : la placer dans le
 * flux du tableau la ferait rogner par le conteneur à défilement horizontal.
 */
function Infobulle({ lettre, x, y }: { lettre: Lettre; x: number; y: number }) {
  const LARGEUR = 260;
  // On garde l'étiquette dans la fenêtre, même sur les lignes de bord.
  const gauche = Math.min(Math.max(x - LARGEUR / 2, 8), window.innerWidth - LARGEUR - 8);
  const enBas = y < 120;

  return (
    <div
      role="tooltip"
      aria-hidden
      style={{
        left: gauche,
        top: enBas ? y + 56 : y - 12,
        width: LARGEUR,
        transform: enBas ? undefined : 'translateY(-100%)',
      }}
      className="pointer-events-none fixed z-30 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-3 shadow-xl"
    >
      <div className="flex items-baseline gap-3">
        <span className="arabic text-4xl leading-none">{lettre.ar}</span>
        <span className="min-w-0">
          <span className="block font-medium">
            {lettre.nom} <span className="arabic text-[var(--fg-muted)]">{lettre.nomAr}</span>
          </span>
          <span className="block font-mono text-xs text-[var(--fg-muted)]">{lettre.translit}</span>
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">{lettre.prononciation}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------

function PanneauLettre({
  lettre,
  dansLeDeck,
  niveau,
  peutParler,
  onFermer,
}: {
  lettre: Lettre;
  dansLeDeck: boolean;
  niveau: ReturnType<typeof masteryLevel> | null;
  peutParler: boolean;
  onFermer: () => void;
}) {
  const f = formes(lettre.ar);

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
      <button aria-label="Fermer" onClick={onFermer} className="absolute inset-0 bg-black/40" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Lettre ${lettre.nom}`}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[var(--border)] bg-[var(--bg-raised)] p-6 shadow-2xl sm:rounded-3xl"
      >
        <div className="text-center">
          <p className="arabic text-7xl leading-none">{lettre.ar}</p>
          <p className="mt-3 text-xl font-medium">
            {lettre.nom} <span className="arabic text-[var(--fg-muted)]">{lettre.nomAr}</span>
          </p>
          <p className="mt-1 font-mono text-sm text-[var(--fg-muted)]">{lettre.translit}</p>

          {peutParler && (
            <div className="mt-3 flex justify-center gap-2">
              <Button size="sm" onClick={() => prononcer(lettre.nomAr)}>
                ▶ Le nom
              </Button>
              <Button size="sm" onClick={() => prononcer(lettre.exemple.ar)}>
                ▶ L’exemple
              </Button>
            </div>
          )}

          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {lettre.difficile && <Badge tone="warn">son absent du français</Badge>}
            {!lettre.liante && <Badge>ne s’attache pas à la suivante</Badge>}
            <Badge tone={lettre.solaire ? 'accent' : 'neutral'}>
              {lettre.solaire ? 'solaire' : 'lunaire'}
            </Badge>
            {niveau && <Badge tone="accent">{niveau.replace('-', ' ')}</Badge>}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2 rounded-2xl bg-[var(--bg-sunken)] p-3 text-center">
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
              <p className="arabic mt-1 text-3xl leading-tight">{forme}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-3 text-sm">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              Prononciation
            </p>
            <p className="mt-1 leading-relaxed">{lettre.prononciation}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              D’où vient le son
            </p>
            <p className="mt-1 leading-relaxed text-[var(--fg-muted)]">{lettre.articulation}</p>
          </div>
        </div>

        {lettre.memo && (
          <div className="mt-4 rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/40 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
              Moyen mnémotechnique
            </p>
            <p className="mt-1.5 text-sm leading-relaxed">{lettre.memo}</p>
          </div>
        )}

        <div className="mt-4 rounded-2xl bg-[var(--bg-sunken)] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
            Un mot du Coran
          </p>
          <p className="arabic mt-1 text-3xl">{lettre.exemple.ar}</p>
          <p className="text-sm italic text-[var(--fg-muted)]">{lettre.exemple.translit}</p>
          <p className="mt-1 text-sm">{lettre.exemple.fr}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Button
            variant={dansLeDeck ? 'secondary' : 'primary'}
            onClick={() =>
              dansLeDeck ? removeCard('lettre', lettre.ar) : addCard('lettre', lettre.ar)
            }
          >
            {dansLeDeck ? '✓ Dans mes révisions' : '+ Réviser cette lettre'}
          </Button>
          <Button variant="ghost" onClick={onFermer}>
            Fermer
          </Button>
        </div>
      </div>
    </div>
  );
}
