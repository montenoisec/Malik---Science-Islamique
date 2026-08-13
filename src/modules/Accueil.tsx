import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { currentStreak, db, todayKey } from '@/lib/db';
import { masteryLevel } from '@/lib/srs';
import { RACINES } from '@/data/racines-fr';
import { DOUAS } from '@/data/douas';
import { NOMS } from '@/data/noms-allah';
import { MOMENTS } from '@/lib/routines';
import { metaSourate, RACINES_STATS } from '@/lib/quran';
import { Button, Card, PageTitle, ProgressBar, cx } from '@/components/ui';

export default function Accueil() {
  const stats = useLiveQuery(async () => {
    const now = Date.now();
    const [cartes, hifdh, jour, serie, marques] = await Promise.all([
      db.cards.toArray(),
      db.hifdh.toArray(),
      db.days.get(todayKey()),
      currentStreak(),
      db.bookmarks.count(),
    ]);

    const aReviser = cartes.filter((c) => c.srs.due <= now);
    const maitrisees = cartes.filter((c) => masteryLevel(c.srs) === 'maitrise');
    const versetsMemorises = hifdh.reduce((n, h) => n + h.memorized.length, 0);

    // Routines actives, avec leur avancement du jour.
    const toutesRoutines = await db.routines.filter((r) => r.active).toArray();
    const logsDuJour = await db.routineLogs.where('date').equals(todayKey()).toArray();
    const logParRoutine = new Map(logsDuJour.map((l) => [l.routineId, l]));

    const routines = toutesRoutines.map((r) => {
      const log = logParRoutine.get(r.id);
      return {
        id: r.id,
        nom: r.nom,
        icone: MOMENTS.find((m) => m.cle === r.moment)?.icone ?? '◈',
        faites: log?.faites.length ?? 0,
        total: r.etapes.length,
        terminee: !!log?.termineeLe,
      };
    });

    return {
      routines,
      aReviser: aReviser.length,
      total: cartes.length,
      maitrisees: maitrisees.length,
      racinesEtudiees: cartes.filter((c) => c.kind === 'racine').length,
      versetsMemorises,
      sourcesEnCours: hifdh.filter((h) => h.memorized.length > 0),
      revisionsAujourdhui: jour?.reviews ?? 0,
      serie,
      marques,
    };
  }, []);

  if (!stats) return null;

  const couvertureRacines =
    stats.racinesEtudiees > 0
      ? RACINES_STATS.slice(0, stats.racinesEtudiees).at(-1)?.coverage ?? 0
      : 0;

  return (
    <>
      <PageTitle
        titre="Assalâmu ‘alaykum"
        sous={
          stats.serie > 0
            ? `${stats.serie} jour${stats.serie > 1 ? 's' : ''} d’affilée. Continue.`
            : 'Une petite session vaut mieux qu’une longue promise.'
        }
      />

      {/* Révisions du jour — l'action principale */}
      <Card className={cx('mb-6', stats.aReviser > 0 && 'border-[var(--accent)]/40')}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[var(--fg-muted)]">Révisions du jour</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">{stats.aReviser}</p>
            {stats.revisionsAujourdhui > 0 && (
              <p className="mt-1 text-xs text-[var(--fg-muted)]">
                {stats.revisionsAujourdhui} déjà faite{stats.revisionsAujourdhui > 1 ? 's' : ''} aujourd’hui
              </p>
            )}
          </div>

          {stats.aReviser > 0 ? (
            <Link to="/revision">
              <Button variant="primary" size="lg">
                Commencer
              </Button>
            </Link>
          ) : stats.total > 0 ? (
            <p className="text-sm text-[var(--fg-muted)]">Tout est à jour ✓</p>
          ) : (
            <Link to="/arabe">
              <Button variant="primary" size="lg">
                Choisir mes premières racines
              </Button>
            </Link>
          )}
        </div>
      </Card>

      {/* Chiffres clés */}
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Chiffre valeur={stats.racinesEtudiees} label="racines suivies" sur={`sur ${RACINES.length} rédigées`} />
        <Chiffre valeur={stats.maitrisees} label="cartes maîtrisées" sur={`sur ${stats.total}`} />
        <Chiffre valeur={stats.versetsMemorises} label="versets mémorisés" sur="sur 6 236" />
        <Chiffre valeur={stats.serie} label="jours d’affilée" sur={stats.marques > 0 ? `${stats.marques} marque-pages` : undefined} />
      </div>

      {/* Couverture du vocabulaire */}
      {stats.racinesEtudiees > 0 && (
        <Card className="mb-6">
          <div className="mb-2 flex items-baseline justify-between">
            <p className="font-medium">Couverture du Coran</p>
            <p className="text-sm tabular-nums text-[var(--accent)]">{couvertureRacines.toFixed(1)} %</p>
          </div>
          <ProgressBar value={couvertureRacines} label="Part des mots du Coran couverte" />
          <p className="mt-2 text-xs text-[var(--fg-muted)]">
            Part des mots de sens du Coran que tes {stats.racinesEtudiees} racines permettent de
            comprendre.
          </p>
        </Card>
      )}

      {/* Routines du jour */}
      {stats.routines.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">Routines du jour</h2>
          <ul className="space-y-2">
            {stats.routines.map((r) => (
              <li key={r.id}>
                <Link
                  to={`/routines/${r.id}`}
                  className={cx(
                    'block rounded-2xl border p-4 transition-colors',
                    r.terminee
                      ? 'border-[var(--accent)]/50 bg-[var(--accent-soft)]/20'
                      : 'border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--accent)]'
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex items-center gap-2 font-medium">
                      <span aria-hidden className="text-[var(--accent)]">
                        {r.icone}
                      </span>
                      {r.nom}
                    </span>
                    <span className="text-xs tabular-nums text-[var(--fg-muted)]">
                      {r.terminee ? 'fait ✓' : `${r.faites} / ${r.total}`}
                    </span>
                  </div>
                  {!r.terminee && (
                    <ProgressBar
                      className="mt-2"
                      value={r.faites}
                      max={r.total}
                      label={`Progression de ${r.nom}`}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Hifdh en cours */}
      {stats.sourcesEnCours.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">Mémorisation en cours</h2>
          <ul className="space-y-2">
            {stats.sourcesEnCours.slice(0, 4).map((h) => {
              const meta = metaSourate(h.surah);
              if (!meta) return null;
              return (
                <li key={h.surah}>
                  <Link
                    to={`/hifdh/${h.surah}`}
                    className="block rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-medium">{meta.nameTranslit}</span>
                      <span className="text-xs tabular-nums text-[var(--fg-muted)]">
                        {h.memorized.length} / {meta.verses}
                      </span>
                    </div>
                    <ProgressBar
                      className="mt-2"
                      value={h.memorized.length}
                      max={meta.verses}
                      label={`Progression sur ${meta.nameTranslit}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Accès aux modules */}
      <section>
        <h2 className="mb-3 text-sm font-medium text-[var(--fg-muted)]">Explorer</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Module
            to="/coran"
            titre="Le Coran"
            icone="❁"
            texte="114 sourates, chaque mot avec sa racine et son sens français."
          />
          <Module
            to="/routines"
            titre="Mes routines"
            icone="↻"
            texte="Composer ses adhkâr du matin, du soir, après la prière."
          />
          <Module
            to="/qcm"
            titre="QCM"
            icone="◎"
            texte="Lettres et racines, dans les deux sens, avec la phonétique."
          />
          <Module
            to="/astaghfir"
            titre="Astaghfir"
            icone="◇"
            texte="Compteur de rappel : istighfâr, tasbîh, tahlîl."
          />
          <Module
            to="/tajwid"
            titre="Apprendre à réciter"
            icone="♪"
            texte="Les règles du tajwid, entendues avant d’être nommées."
          />
          <Module
            to="/prophetes"
            titre="Les prophètes"
            icone="☘"
            texte="Les 25 nommés dans le Coran, résumé et récit."
          />
          <Module
            to="/priere"
            titre="La prière selon les écoles"
            icone="⌖"
            texte="Pourquoi ton voisin ne prie pas exactement comme toi."
          />
          <Module
            to="/coran/vertus"
            titre="Vertus des sourates"
            icone="✦"
            texte="Quoi lire pour quoi — avec le degré d’authenticité."
          />
          <Module
            to="/alphabet"
            titre="L’alphabet"
            icone="أ"
            texte="Les 28 lettres, leurs 4 formes, les voyelles et les signes."
          />
          <Module
            to="/noms"
            titre="Les 99 noms d’Allah"
            icone="۩"
            texte={`${NOMS.length} noms, chacun rattaché à sa racine.`}
          />
          <Module
            to="/arabe"
            titre="Arabe par les racines"
            icone="ع"
            texte={`${RACINES.length} racines rédigées sur 1 651 — apprises par fréquence.`}
          />
          <Module
            to="/hifdh"
            titre="Mémorisation"
            icone="✿"
            texte="Masquage progressif et répétition espacée."
          />
          <Module
            to="/douas"
            titre="Douas essentielles"
            icone="☾"
            texte={`${DOUAS.length} invocations du quotidien, avec leurs sources.`}
          />
          <Module
            to="/hadiths"
            titre="Hadiths"
            icone="✧"
            texte="Bukhari, Muslim, les 40 de Nawawi, les qudsi."
          />
          <Module to="/reglages" titre="Réglages" icone="⚙" texte="Sauvegarde, thème, données." />
        </div>
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------

function Chiffre({ valeur, label, sur }: { valeur: number; label: string; sur?: string }) {
  return (
    <Card className="p-4">
      <p className="text-2xl font-semibold tabular-nums">{valeur}</p>
      <p className="mt-0.5 text-xs text-[var(--fg-muted)]">{label}</p>
      {sur && <p className="mt-0.5 text-[10px] text-[var(--fg-muted)]/70">{sur}</p>}
    </Card>
  );
}

function Module({
  to,
  titre,
  icone,
  texte,
}: {
  to: string;
  titre: string;
  icone: string;
  texte: string;
}) {
  return (
    <Link
      to={to}
      className="flex gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 transition-colors hover:border-[var(--accent)]"
    >
      <span aria-hidden className="text-xl text-[var(--accent)]">
        {icone}
      </span>
      <span>
        <span className="block font-medium">{titre}</span>
        <span className="mt-0.5 block text-xs text-[var(--fg-muted)]">{texte}</span>
      </span>
    </Link>
  );
}
