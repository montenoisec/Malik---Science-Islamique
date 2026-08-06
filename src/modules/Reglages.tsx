import { useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, exportProgress, importProgress } from '@/lib/db';
import { LETTRES, SIGNES } from '@/data/alphabet';
import { RACINES } from '@/data/racines-fr';
import { MOTS_OUTILS } from '@/data/outils-fr';
import { DOUAS, INTENTIONS } from '@/data/douas';
import { NOMS } from '@/data/noms-allah';
import { PROPHETES } from '@/data/prophetes';
import { FORMULES } from '@/data/dhikr';
import { REGLES } from '@/data/tajwid';
import { MISES_EN_GARDE, VERTUS } from '@/data/vertus-sourates';
import { DIVERGENCES } from '@/data/priere-ecoles';
import { Button, Card, PageTitle } from '@/components/ui';

export default function Reglages() {
  const [message, setMessage] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const compteurs = useLiveQuery(async () => {
    const [cartes, hifdh, marques, jours] = await Promise.all([
      db.cards.count(),
      db.hifdh.count(),
      db.bookmarks.count(),
      db.days.count(),
    ]);
    return { cartes, hifdh, marques, jours };
  }, []);

  async function sauvegarder() {
    try {
      const json = await exportProgress();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `malik-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setMessage('Sauvegarde téléchargée.');
      setErreur(null);
    } catch (e) {
      setErreur(`Échec de la sauvegarde : ${(e as Error).message}`);
    }
  }

  async function restaurer(fichier: File) {
    try {
      await importProgress(await fichier.text());
      setMessage('Progression restaurée.');
      setErreur(null);
    } catch (e) {
      setErreur(`Échec de la restauration : ${(e as Error).message}`);
      setMessage(null);
    }
  }

  return (
    <>
      <PageTitle titre="Réglages" sous="Tes données restent sur cet appareil." />

      {message && (
        <Card className="mb-4 border-[var(--accent)]/40">
          <p className="text-sm text-[var(--accent)]">{message}</p>
        </Card>
      )}
      {erreur && (
        <Card className="mb-4 border-red-500/40">
          <p className="text-sm text-red-600 dark:text-red-400">{erreur}</p>
        </Card>
      )}

      <Card className="mb-4">
        <h2 className="mb-1 font-medium">Sauvegarde</h2>
        <p className="mb-4 text-sm leading-relaxed text-[var(--fg-muted)]">
          Malik n’a pas de compte et n’envoie rien sur Internet : toute ta progression vit dans le
          navigateur de cet appareil. Si tu vides les données du navigateur ou changes de téléphone,
          elle disparaît. Exporte-la de temps en temps.
        </p>

        {compteurs && (
          <p className="mb-4 text-xs text-[var(--fg-muted)]">
            {compteurs.cartes} cartes · {compteurs.hifdh} sourates suivies · {compteurs.marques}{' '}
            marque-pages · {compteurs.jours} jours d’historique
          </p>
        )}

        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={sauvegarder}>
            Exporter ma progression
          </Button>
          <Button onClick={() => inputRef.current?.click()}>Restaurer une sauvegarde</Button>
          <input
            ref={inputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void restaurer(f);
              e.target.value = '';
            }}
          />
        </div>
        <p className="mt-3 text-xs text-[var(--fg-muted)]">
          La restauration remplace intégralement la progression actuelle.
        </p>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-3 font-medium">Contenu installé</h2>
        <ul className="space-y-2 text-sm">
          <Ligne label="Alphabet" valeur={`${LETTRES.length} lettres · ${SIGNES.length} signes`} />
          <Ligne label="Sourates" valeur="114 · 6 236 versets" />
          <Ligne label="Mots analysés" valeur="77 429, avec racine et lemme" />
          <Ligne label="Racines rédigées en français" valeur={`${RACINES.length} sur 1 651`} />
          <Ligne label="Mots-outils et noms propres" valeur={`${MOTS_OUTILS.length} sur 122`} />
          <Ligne label="Mot à mot disponible en français" valeur="77,2 % des mots" />
          <Ligne label="Noms d’Allah" valeur={`${NOMS.length} noms, rattachés à leur racine`} />
          <Ligne
            label="Douas"
            valeur={`${DOUAS.length} sourcées · ${INTENTIONS.length} intentions`}
          />
          <Ligne label="Hadiths" valeur="14 978 (Bukhari, Muslim, Nawawi, qudsi)" />
          <Ligne label="Prophètes" valeur={`${PROPHETES.length} nommés dans le Coran`} />
          <Ligne label="Formules de rappel" valeur={`${FORMULES.length}, avec leur source`} />
          <Ligne label="Règles de récitation" valeur={`${REGLES.length}, avec exemple audible`} />
          <Ligne label="Vertus des sourates" valeur={`${VERTUS.length} + ${MISES_EN_GARDE.length} mises en garde`} />
          <Ligne label="Nuances de la prière" valeur={`${DIVERGENCES.length} points, 4 écoles`} />
          <Ligne label="Traductions du Coran" valeur="Hamidullah, Rashid Maash" />
        </ul>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-3 font-medium">Sources</h2>
        <ul className="space-y-2 text-sm text-[var(--fg-muted)]">
          <li>
            <span className="text-[var(--fg)]">Texte coranique et traductions</span> — Quran.com
            (API v4)
          </li>
          <li>
            <span className="text-[var(--fg)]">Morphologie et racines</span> — Quranic Arabic Corpus
            (Kais Dukes)
          </li>
          <li>
            <span className="text-[var(--fg)]">Hadiths</span> — corpus fawazahmed0/hadith-api,
            d’après sunnah.com
          </li>
          <li>
            <span className="text-[var(--fg)]">Récitations</span> — everyayah.com
          </li>
          <li>
            <span className="text-[var(--fg)]">Fiches de racines, mots-outils et douas</span> —
            rédigées pour Malik
          </li>
        </ul>
      </Card>

      <Card>
        <h2 className="mb-2 font-medium">Une remarque sur l’usage</h2>
        <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
          Malik est un outil d’étude, pas une autorité religieuse. Les traductions et les fiches de
          racines aident à comprendre le texte ; elles ne remplacent ni le Coran en arabe, ni un
          enseignant. Pour toute question de pratique, réfère-toi à des personnes de science.
        </p>
      </Card>
    </>
  );
}

function Ligne({ label, valeur }: { label: string; valeur: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4">
      <span className="text-[var(--fg-muted)]">{label}</span>
      <span className="flex-1 border-b border-dotted border-[var(--border)]" />
      <span className="text-right">{valeur}</span>
    </li>
  );
}
