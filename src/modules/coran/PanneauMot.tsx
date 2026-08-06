import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { glose } from '@/lib/gloss';
import { statRacine, type Mot } from '@/lib/quran';
import { addCard, cardId, db, removeCard } from '@/lib/db';
import { Badge, Button, cx } from '@/components/ui';

/**
 * Fiche détaillée d'un mot, ouverte au clic.
 *
 * C'est le point de passage entre la lecture et l'apprentissage : depuis ce
 * panneau, on ajoute la racine à sa file de révision.
 */
export default function PanneauMot({ mot, onFermer }: { mot: Mot; onFermer: () => void }) {
  const g = glose(mot);
  const [dansLeDeck, setDansLeDeck] = useState(false);

  const racine = g.racine;
  const stat = mot.root ? statRacine(mot.root) : undefined;

  useEffect(() => {
    if (!mot.root) return;
    let vivant = true;
    db.cards.get(cardId('racine', mot.root)).then((c) => {
      if (vivant) setDansLeDeck(!!c);
    });
    return () => {
      vivant = false;
    };
  }, [mot.root]);

  // Fermeture au clavier — le panneau capte le focus.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onFermer();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onFermer]);

  async function basculerDeck() {
    if (!mot.root) return;
    if (dansLeDeck) {
      await removeCard('racine', mot.root);
      setDansLeDeck(false);
    } else {
      await addCard('racine', mot.root);
      setDansLeDeck(true);
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
      <button
        aria-label="Fermer"
        onClick={onFermer}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Détail du mot ${mot.ar}`}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[var(--border)] bg-[var(--bg-raised)] p-6 shadow-2xl sm:rounded-3xl"
      >
        {/* Le mot lui-même */}
        <div className="text-center">
          <p className="arabic arabic-verse leading-tight">{mot.ar}</p>
          {mot.translit && (
            <p className="mt-1 text-sm italic text-[var(--fg-muted)]">{mot.translit}</p>
          )}
          <p className="mt-3 text-lg font-medium">{g.fr}</p>

          {g.prefixes.length > 0 && (
            <p className="mt-1 text-sm text-[var(--fg-muted)]">
              précédé de{' '}
              {g.prefixes.map((p, i) => (
                <span key={i}>
                  {i > 0 && ' + '}
                  <span className="arabic">{p.lemma}</span> « {p.fr} »
                </span>
              ))}
            </p>
          )}
        </div>

        {/* Cas d'un mot-outil ou d'un nom propre */}
        {g.outil && (
          <div className="mt-5 rounded-2xl bg-[var(--bg-sunken)] p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
              Mot-outil
            </p>
            <p className="mt-1 arabic text-xl">{g.outil.lemma}</p>
            <p className="text-sm italic text-[var(--fg-muted)]">{g.outil.translit}</p>
            {g.outil.note && <p className="mt-2 text-sm">{g.outil.note}</p>}
          </div>
        )}

        {/* Cas d'un mot construit sur une racine */}
        {racine && (
          <>
            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-[var(--bg-sunken)] p-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
                  Racine
                </p>
                <p className="arabic text-2xl">{racine.root}</p>
                <p className="text-sm italic text-[var(--fg-muted)]">{racine.translit}</p>
              </div>
              {stat && (
                <div className="text-right text-xs text-[var(--fg-muted)]">
                  <p>
                    <span className="text-base font-semibold text-[var(--fg)]">{stat.count}</span>{' '}
                    occurrences
                  </p>
                  <p className="mt-0.5">{stat.rank}ᵉ racine la plus fréquente</p>
                </div>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed">{racine.champ}</p>

            {racine.memo && (
              <div className="mt-4 rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/40 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-[var(--accent)]">
                  Moyen mnémotechnique
                </p>
                <p className="mt-1.5 text-sm leading-relaxed">{racine.memo}</p>
              </div>
            )}

            <div className="mt-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
                Mots de la même famille
              </p>
              <ul className="space-y-1.5">
                {racine.derives.map((d) => (
                  <li key={d.ar} className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="arabic text-lg">{d.ar}</span>
                    <span className="flex-1 border-b border-dotted border-[var(--border)]" />
                    <span className="text-right">
                      {d.fr}
                      <span className="ml-2 text-xs italic text-[var(--fg-muted)]">
                        {d.translit}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Button variant={dansLeDeck ? 'secondary' : 'primary'} onClick={basculerDeck}>
                {dansLeDeck ? '✓ Dans mes révisions' : '+ Réviser cette racine'}
              </Button>
              <Link to={`/arabe/${encodeURIComponent(racine.root)}`}>
                <Button variant="ghost">Fiche complète →</Button>
              </Link>
            </div>
          </>
        )}

        {/* Racine connue mais pas encore traduite en français */}
        {!racine && !g.outil && mot.root && (
          <div className="mt-5 space-y-3">
            <div className="rounded-2xl bg-[var(--bg-sunken)] p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--fg-muted)]">
                Racine
              </p>
              <p className="arabic text-2xl">{mot.root}</p>
              {stat && (
                <p className="mt-1 text-xs text-[var(--fg-muted)]">
                  {stat.count} occurrences · {stat.rank}ᵉ racine la plus fréquente
                </p>
              )}
            </div>
            <p className="text-sm text-[var(--fg-muted)]">
              Cette racine n'a pas encore de fiche française. Le sens affiché{' '}
              <Badge tone="warn">anglais</Badge> vient du corpus de Quran.com.
            </p>
            <p className="text-xs text-[var(--fg-muted)]">
              Pour l'ajouter : <code className="rounded bg-[var(--bg-sunken)] px-1">
                src/data/racines-fr.ts
              </code>
            </p>
          </div>
        )}

        {/* Analyse grammaticale */}
        {(mot.lemma || mot.pos) && (
          <div
            className={cx(
              'mt-5 flex flex-wrap gap-x-6 gap-y-1 border-t border-[var(--border)] pt-4',
              'text-xs text-[var(--fg-muted)]'
            )}
          >
            {mot.lemma && (
              <span>
                Lemme <span className="arabic text-sm text-[var(--fg)]">{mot.lemma}</span>
              </span>
            )}
            {mot.pos && <span>Nature : {nomNature(mot.pos)}</span>}
          </div>
        )}

        <Button variant="ghost" onClick={onFermer} className="mt-5 w-full">
          Fermer
        </Button>
      </div>
    </div>
  );
}

/** Étiquettes morphologiques du corpus, traduites. */
function nomNature(pos: string): string {
  const noms: Record<string, string> = {
    N: 'nom',
    V: 'verbe',
    P: 'particule',
    PN: 'nom propre',
    ADJ: 'adjectif',
    PRON: 'pronom',
    ADV: 'adverbe',
  };
  return noms[pos] ?? pos;
}
