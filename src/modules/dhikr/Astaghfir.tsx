import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  AVERTISSEMENT,
  FAMILLES,
  formulesDe,
  FORMULES,
  type FamilleDhikr,
  type Formule,
} from '@/data/dhikr';
import { bumpToday, db, getSetting, setSetting, todayKey } from '@/lib/db';
import { Badge, Button, Card, PageTitle, ProgressBar, cx } from '@/components/ui';

/**
 * Compteur de rappel.
 *
 * Le total du jour est persisté par formule ; le compteur de la session en
 * cours ne l'est pas — on ne reprend pas un tasbîh entamé la veille.
 */
export default function Astaghfir() {
  const [famille, setFamille] = useState<FamilleDhikr>('istighfar');
  const [formule, setFormule] = useState<Formule>(FORMULES[0]);
  const [objectif, setObjectif] = useState<number>(FORMULES[0].objectifs[0]);
  const [compte, setCompte] = useState(0);
  const [vibrer, setVibrer] = useState(true);

  useEffect(() => {
    void getSetting<boolean>('dhikr.vibrer', true).then(setVibrer);
  }, []);

  const totaux = useLiveQuery(
    () => db.settings.get(`dhikr.totaux.${todayKey()}`),
    []
  );
  const totalDuJour = useMemo(
    () => (totaux?.value as Record<string, number> | undefined) ?? {},
    [totaux]
  );

  const totalFormule = totalDuJour[formule.id] ?? 0;
  const totalGlobal = Object.values(totalDuJour).reduce((a, b) => a + b, 0);
  const atteint = compte >= objectif;

  function choisirFormule(f: Formule) {
    setFormule(f);
    setObjectif(f.nombreSunna ?? f.objectifs[0]);
    setCompte(0);
  }

  /** Enregistre les répétitions accumulées dans le total du jour. */
  const enregistrer = useCallback(
    async (n: number) => {
      if (n <= 0) return;
      const cle = `dhikr.totaux.${todayKey()}`;
      const courant =
        ((await db.settings.get(cle))?.value as Record<string, number> | undefined) ?? {};
      await db.settings.put({
        key: cle,
        value: { ...courant, [formule.id]: (courant[formule.id] ?? 0) + n },
      });
      await bumpToday({ reviews: 0 });
    },
    [formule.id]
  );

  async function compter() {
    const suivant = compte + 1;
    setCompte(suivant);
    await enregistrer(1);

    if (!vibrer || !('vibrate' in navigator)) return;
    // Vibration brève à chaque dizaine, plus longue à l'objectif.
    if (suivant === objectif) navigator.vibrate([60, 40, 60]);
    else if (suivant % 10 === 0) navigator.vibrate(25);
  }

  return (
    <>
      <PageTitle
        titre="Astaghfir"
        sous="Compte tes rappels sans quitter l’écran des yeux."
        actions={
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              const v = !vibrer;
              setVibrer(v);
              void setSetting('dhikr.vibrer', v);
            }}
            title="Retour haptique"
          >
            {vibrer ? '≋ Vibration' : '× Vibration'}
          </Button>
        }
      />

      {/* Familles */}
      <div className="hide-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1">
        {FAMILLES.map((f) => (
          <button
            key={f.cle}
            onClick={() => {
              setFamille(f.cle);
              choisirFormule(formulesDe(f.cle)[0]);
            }}
            className={cx(
              'shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors',
              famille === f.cle
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
            )}
          >
            <span aria-hidden className="mr-1">
              {f.icone}
            </span>
            {f.nom}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-[var(--fg-muted)]">
        {FAMILLES.find((f) => f.cle === famille)?.texte}
      </p>

      {/* Choix de la formule */}
      <div className="mb-4 space-y-2">
        {formulesDe(famille).map((f) => (
          <button
            key={f.id}
            onClick={() => choisirFormule(f)}
            className={cx(
              'block w-full rounded-2xl border p-3 text-left transition-colors',
              formule.id === f.id
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]/25'
                : 'border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--accent)]'
            )}
          >
            <span className="arabic block text-lg leading-relaxed">{f.ar}</span>
            <span className="mt-1 block text-xs italic text-[var(--fg-muted)]">{f.translit}</span>
            {f.nombreSunna && (
              <span className="mt-1 inline-block">
                <Badge tone="accent">×{f.nombreSunna} selon la Sunna</Badge>
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Le compteur */}
      <Card className="mb-4">
        <p className="arabic arabic-verse text-center">{formule.ar}</p>
        <p className="mt-3 text-center text-sm italic text-[var(--fg-muted)]">
          {formule.translit}
        </p>
        <p className="mt-2 text-center text-sm">{formule.fr}</p>

        {/* Objectifs */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {formule.objectifs.map((o) => (
            <button
              key={o}
              onClick={() => setObjectif(o)}
              className={cx(
                'rounded-full border px-3 py-1 text-xs transition-colors',
                objectif === o
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
              )}
            >
              ×{o}
            </button>
          ))}
        </div>

        <ProgressBar
          className="mt-4"
          value={Math.min(compte, objectif)}
          max={objectif}
          label="Progression du tasbîh"
        />

        {/* Le gros bouton */}
        <button
          onClick={compter}
          aria-label={`Compter. ${compte} sur ${objectif}.`}
          className={cx(
            'mt-5 grid h-44 w-full place-items-center rounded-3xl text-6xl font-semibold tabular-nums transition-all active:scale-[0.98]',
            atteint
              ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'bg-[var(--accent)] text-[var(--accent-fg)]'
          )}
        >
          {compte}
          <span className="text-base font-normal opacity-70">
            {atteint ? 'objectif atteint ✓ — continue si tu veux' : `sur ${objectif}`}
          </span>
        </button>

        <div className="mt-3 flex items-center justify-between text-xs text-[var(--fg-muted)]">
          <span>
            Aujourd’hui : <span className="tabular-nums">{totalFormule}</span> pour cette formule
          </span>
          <button onClick={() => setCompte(0)} className="hover:text-[var(--fg)]">
            remettre le compteur à zéro
          </button>
        </div>
      </Card>

      {formule.note && (
        <Card className="mb-4">
          <p className="text-sm leading-relaxed">{formule.note}</p>
          <p className="mt-2 text-xs text-[var(--fg-muted)]">{formule.source}</p>
        </Card>
      )}

      {/* Bilan du jour */}
      {totalGlobal > 0 && (
        <Card className="mb-4">
          <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">
            Aujourd’hui — {totalGlobal} rappels
          </h2>
          <ul className="space-y-1.5">
            {Object.entries(totalDuJour)
              .sort((a, b) => b[1] - a[1])
              .map(([id, n]) => {
                const f = FORMULES.find((x) => x.id === id);
                if (!f) return null;
                return (
                  <li key={id} className="flex items-baseline gap-3 text-sm">
                    <span className="arabic text-base">{f.ar.slice(0, 30)}</span>
                    <span className="flex-1 border-b border-dotted border-[var(--border)]" />
                    <span className="tabular-nums">{n}</span>
                  </li>
                );
              })}
          </ul>
        </Card>
      )}

      <Card>
        <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{AVERTISSEMENT}</p>
      </Card>
    </>
  );
}
