import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, enregistrerRoutine, supprimerRoutine } from '@/lib/db';
import {
  creerEtape,
  decrire,
  dureeEstimee,
  MOMENTS,
  type Etape,
  type MomentRoutine,
  type Routine,
  type TypeEtape,
} from '@/lib/routines';
import { CATEGORIES, DOUAS } from '@/data/douas';
import { NOMS } from '@/data/noms-allah';
import { SOURATES } from '@/lib/quran';
import { Button, Card, Chargement, PageTitle, cx } from '@/components/ui';

export default function Editeur() {
  const { id } = useParams();
  const navigate = useNavigate();

  const routine = useLiveQuery(() => (id ? db.routines.get(id) : undefined), [id]);
  const [brouillon, setBrouillon] = useState<Routine | null>(null);
  const [ajoutOuvert, setAjoutOuvert] = useState(false);

  // On travaille sur une copie : rien n'est écrit tant qu'on n'enregistre pas.
  useEffect(() => {
    if (routine && !brouillon) setBrouillon(structuredClone(routine));
  }, [routine, brouillon]);

  if (!brouillon) return <Chargement quoi="Chargement de la routine" />;

  const modifie = (patch: Partial<Routine>) => setBrouillon({ ...brouillon, ...patch });

  function deplacer(index: number, delta: number) {
    const cible = index + delta;
    if (cible < 0 || cible >= brouillon!.etapes.length) return;
    const etapes = [...brouillon!.etapes];
    [etapes[index], etapes[cible]] = [etapes[cible], etapes[index]];
    modifie({ etapes });
  }

  function retirer(etapeId: string) {
    modifie({ etapes: brouillon!.etapes.filter((e) => e.id !== etapeId) });
  }

  function changerRepetitions(etapeId: string, n: number) {
    modifie({
      etapes: brouillon!.etapes.map((e) =>
        e.id === etapeId ? { ...e, repetitions: Math.max(1, Math.min(1000, n)) } : e
      ),
    });
  }

  function ajouter(etape: Etape) {
    modifie({ etapes: [...brouillon!.etapes, etape] });
    setAjoutOuvert(false);
  }

  async function enregistrer() {
    await enregistrerRoutine(brouillon!);
    navigate('/routines');
  }

  return (
    <>
      <PageTitle
        titre="Modifier la routine"
        sous={`${brouillon.etapes.length} étape${brouillon.etapes.length > 1 ? 's' : ''} · environ ${dureeEstimee(brouillon)} min`}
      />

      {/* Réglages généraux */}
      <Card className="mb-4 space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Nom</span>
          <input
            value={brouillon.nom}
            onChange={(e) => modifie({ nom: e.target.value })}
            className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
          />
        </label>

        <div>
          <span className="text-sm font-medium">Moment</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {MOMENTS.map((m) => (
              <button
                key={m.cle}
                onClick={() => modifie({ moment: m.cle as MomentRoutine })}
                className={cx(
                  'rounded-full border px-3 py-1.5 text-xs transition-colors',
                  brouillon.moment === m.cle
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
                )}
              >
                <span aria-hidden className="mr-1">
                  {m.icone}
                </span>
                {m.nom}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center justify-between gap-4 text-sm">
          <span>
            Active
            <span className="block text-xs text-[var(--fg-muted)]">
              Une routine inactive reste enregistrée mais disparaît de l’accueil.
            </span>
          </span>
          <input
            type="checkbox"
            checked={brouillon.active}
            onChange={(e) => modifie({ active: e.target.checked })}
            className="h-5 w-5 accent-[var(--accent)]"
          />
        </label>
      </Card>

      {/* Étapes */}
      <h2 className="mb-2 text-sm font-medium text-[var(--fg-muted)]">Étapes</h2>

      {brouillon.etapes.length === 0 ? (
        <Card className="mb-4 text-center text-sm text-[var(--fg-muted)]">
          Aucune étape pour l’instant.
        </Card>
      ) : (
        <ol className="mb-4 space-y-2">
          {brouillon.etapes.map((etape, i) => {
            const d = decrire(etape);
            return (
              <li
                key={etape.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-3"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 w-5 shrink-0 text-center text-xs tabular-nums text-[var(--fg-muted)]">
                    {i + 1}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{d.titre}</p>
                    {d.ar && (
                      <p className="arabic mt-1 line-clamp-2 text-base leading-relaxed">{d.ar}</p>
                    )}
                    {d.fr && !d.ar && (
                      <p className="mt-0.5 text-xs text-[var(--fg-muted)]">{d.fr}</p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <div className="flex gap-1">
                      <button
                        onClick={() => deplacer(i, -1)}
                        disabled={i === 0}
                        aria-label="Monter"
                        className="rounded px-1.5 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)] disabled:opacity-30"
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => deplacer(i, 1)}
                        disabled={i === brouillon.etapes.length - 1}
                        aria-label="Descendre"
                        className="rounded px-1.5 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)] disabled:opacity-30"
                      >
                        ↓
                      </button>
                      <button
                        onClick={() => retirer(etape.id)}
                        aria-label="Retirer"
                        className="rounded px-1.5 text-sm text-red-500 hover:bg-red-500/10"
                      >
                        ×
                      </button>
                    </div>

                    {!d.action && (
                      <label className="flex items-center gap-1 text-xs text-[var(--fg-muted)]">
                        ×
                        <input
                          type="number"
                          min={1}
                          max={1000}
                          value={etape.repetitions}
                          onChange={(e) => changerRepetitions(etape.id, Number(e.target.value))}
                          className="w-16 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-right text-xs tabular-nums"
                        />
                      </label>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}

      {ajoutOuvert ? (
        <SelecteurEtape onAjouter={ajouter} onAnnuler={() => setAjoutOuvert(false)} />
      ) : (
        <Button className="mb-6 w-full" onClick={() => setAjoutOuvert(true)}>
          + Ajouter une étape
        </Button>
      )}

      <div className="flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
        <Button variant="primary" onClick={enregistrer}>
          Enregistrer
        </Button>
        <Button variant="ghost" onClick={() => navigate('/routines')}>
          Annuler
        </Button>
        <span className="flex-1" />
        <Button
          variant="danger"
          onClick={async () => {
            await supprimerRoutine(brouillon.id);
            navigate('/routines');
          }}
        >
          Supprimer la routine
        </Button>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------

type Source = 'doua' | 'nom' | 'sourate' | 'dhikr' | 'autre';

function SelecteurEtape({
  onAjouter,
  onAnnuler,
}: {
  onAjouter: (e: Etape) => void;
  onAnnuler: () => void;
}) {
  const [source, setSource] = useState<Source>('doua');
  const [requete, setRequete] = useState('');
  const [texteLibre, setTexteLibre] = useState('');

  const q = requete.trim().toLowerCase();

  return (
    <Card className="mb-6">
      <div className="mb-3 flex flex-wrap gap-2">
        {(
          [
            ['doua', 'Douas'],
            ['nom', 'Noms d’Allah'],
            ['sourate', 'Sourates'],
            ['dhikr', 'Dhikr libre'],
            ['autre', 'Autre'],
          ] as const
        ).map(([cle, label]) => (
          <button
            key={cle}
            onClick={() => setSource(cle)}
            className={cx(
              'rounded-full border px-3 py-1.5 text-xs transition-colors',
              source === cle
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {(source === 'doua' || source === 'nom' || source === 'sourate') && (
        <input
          type="search"
          value={requete}
          onChange={(e) => setRequete(e.target.value)}
          placeholder="Chercher…"
          className="mb-3 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        />
      )}

      <div className="max-h-72 overflow-y-auto">
        {source === 'doua' && (
          <ul className="space-y-1">
            {DOUAS.filter(
              (d) =>
                !q || d.quand.toLowerCase().includes(q) || d.fr.toLowerCase().includes(q)
            ).map((d) => (
              <li key={d.id}>
                <button
                  onClick={() => onAjouter(creerEtape('doua', d.id, d.repetitions ?? 1))}
                  className="w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-[var(--bg-sunken)]"
                >
                  <span className="block">{d.quand}</span>
                  <span className="block text-xs text-[var(--fg-muted)]">
                    {CATEGORIES.find((c) => c.cle === d.categorie)?.nom}
                    {d.repetitions ? ` · ×${d.repetitions}` : ''}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {source === 'nom' && (
          <ul className="space-y-1">
            {NOMS.filter(
              (n) =>
                !q || n.translit.toLowerCase().includes(q) || n.fr.toLowerCase().includes(q)
            ).map((n) => (
              <li key={n.n}>
                <button
                  onClick={() => onAjouter(creerEtape('nom', String(n.n)))}
                  className="flex w-full items-baseline gap-3 rounded-lg px-2 py-1.5 text-left text-sm hover:bg-[var(--bg-sunken)]"
                >
                  <span className="arabic text-lg">{n.ar}</span>
                  <span className="flex-1 truncate text-xs text-[var(--fg-muted)]">
                    {n.translit} — {n.fr}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {source === 'sourate' && (
          <ul className="space-y-1">
            {SOURATES.filter(
              (s) =>
                !q ||
                s.nameTranslit.toLowerCase().includes(q) ||
                s.nameFr.toLowerCase().includes(q) ||
                String(s.number) === q
            ).map((s) => (
              <li key={s.number}>
                <button
                  onClick={() => onAjouter(creerEtape('sourate', String(s.number)))}
                  className="w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-[var(--bg-sunken)]"
                >
                  {s.number}. {s.nameTranslit}
                  <span className="ml-2 text-xs text-[var(--fg-muted)]">
                    {s.verses} versets
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {source === 'dhikr' && (
          <div className="space-y-3">
            <label className="block">
              <span className="text-sm">Formule à répéter</span>
              <input
                value={texteLibre}
                onChange={(e) => setTexteLibre(e.target.value)}
                dir="auto"
                placeholder="سُبْحَانَ اللَّهِ"
                className="arabic mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-lg outline-none focus:border-[var(--accent)]"
              />
            </label>
            <Button
              variant="primary"
              disabled={!texteLibre.trim()}
              onClick={() => onAjouter(creerEtape('dhikr', '', 33, texteLibre.trim()))}
            >
              Ajouter (×33 par défaut)
            </Button>
          </div>
        )}

        {source === 'autre' && (
          <ul className="space-y-1">
            {(
              [
                ['revision', 'Faire ses révisions du jour'],
                ['lecture', 'Lire le Coran'],
              ] as const
            ).map(([type, label]) => (
              <li key={type}>
                <button
                  onClick={() => onAjouter(creerEtape(type as TypeEtape, ''))}
                  className="w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-[var(--bg-sunken)]"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Button variant="ghost" className="mt-3" onClick={onAnnuler}>
        Annuler
      </Button>
    </Card>
  );
}
