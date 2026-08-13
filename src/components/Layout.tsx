import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, getSetting, setSetting } from '@/lib/db';
import { cx } from './ui';

interface Entree {
  to: string;
  label: string;
  icone: string;
  /** Le tableau de bord ne doit correspondre qu'à la racine exacte. */
  exact?: boolean;
}

/**
 * La barre du bas ne montre que les cinq premières entrées : au-delà, les
 * cibles deviennent trop étroites au pouce. Le reste passe par « Plus ».
 */
const NAV: Entree[] = [
  { to: '/', label: 'Accueil', icone: '◈', exact: true },
  { to: '/routines', label: 'Routines', icone: '↻' },
  { to: '/coran', label: 'Coran', icone: '❁' },
  { to: '/astaghfir', label: 'Astaghfir', icone: '◇' },
  { to: '/douas', label: 'Douas', icone: '☾' },
];

const NAV_SECONDAIRE: Entree[] = [
  { to: '/qcm', label: 'QCM', icone: '◎' },
  { to: '/hifdh', label: 'Hifdh', icone: '✿' },
  { to: '/tajwid', label: 'Réciter', icone: '♪' },
  { to: '/alphabet', label: 'Alphabet', icone: 'أ' },
  { to: '/arabe', label: 'Arabe', icone: 'ع' },
  { to: '/noms', label: '99 noms', icone: '۩' },
  { to: '/prophetes', label: 'Prophètes', icone: '☘' },
  { to: '/priere', label: 'La prière', icone: '⌖' },
  { to: '/coran/vertus', label: 'Vertus', icone: '✦' },
  { to: '/hadiths', label: 'Hadiths', icone: '✧' },
];

type Theme = 'auto' | 'light' | 'dark';

export default function Layout() {
  const [theme, setTheme] = useState<Theme>('auto');
  const [plusOuvert, setPlusOuvert] = useState(false);
  const location = useLocation();

  // Fermer la feuille « Plus » dès qu'on change de page.
  useEffect(() => setPlusOuvert(false), [location.pathname]);

  // Nombre de révisions en attente — affiché comme pastille sur « Accueil ».
  const aReviser = useLiveQuery(async () => {
    const now = Date.now();
    return db.cards.filter((c) => c.srs.due <= now).count();
  }, []);

  useEffect(() => {
    getSetting<Theme>('theme', 'auto').then(setTheme);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
  }, [theme]);

  function cycleTheme() {
    const suivant: Theme = theme === 'auto' ? 'light' : theme === 'light' ? 'dark' : 'auto';
    setTheme(suivant);
    void setSetting('theme', suivant);
  }

  // Le lecteur de Coran a sa propre mise en page, sans marges latérales.
  const pleinePage = location.pathname.startsWith('/coran/');

  return (
    <div className="flex min-h-full flex-col md:flex-row">
      {/* Navigation latérale — écrans larges */}
      <nav className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-[var(--border)] p-4 md:flex">
        <Marque />
        <ul className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto">
          {NAV.map((e) => (
            <li key={e.to}>
              <LienNav entree={e} badge={e.exact ? aReviser : undefined} />
            </li>
          ))}

          <li className="my-2 border-t border-[var(--border)]" />

          {NAV_SECONDAIRE.map((e) => (
            <li key={e.to}>
              <LienNav entree={e} />
            </li>
          ))}
        </ul>
        <BoutonTheme theme={theme} onClick={cycleTheme} />
      </nav>

      {/* En-tête compact — écrans étroits */}
      <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3 md:hidden">
        <Marque />
        <BoutonTheme theme={theme} onClick={cycleTheme} compact />
      </header>

      <main className={cx('flex-1 pb-24 md:pb-0', !pleinePage && 'mx-auto w-full max-w-4xl p-4 sm:p-6')}>
        <Outlet />
      </main>

      {/* Barre d'onglets — écrans étroits */}
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--border)] bg-[var(--bg-raised)] pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="flex">
          {NAV.map((e) => (
            <li key={e.to} className="flex-1">
              <NavLink
                to={e.to}
                end={e.exact}
                className={({ isActive }) =>
                  cx(
                    'relative flex flex-col items-center gap-0.5 py-2 text-[11px] transition-colors',
                    isActive ? 'text-[var(--accent)]' : 'text-[var(--fg-muted)]'
                  )
                }
              >
                <span aria-hidden className="text-lg leading-none">
                  {e.icone}
                </span>
                {e.label}
                {e.exact && !!aReviser && aReviser > 0 && (
                  <span className="absolute right-[22%] top-1 h-2 w-2 rounded-full bg-[var(--accent)]" />
                )}
              </NavLink>
            </li>
          ))}

          <li className="flex-1">
            <button
              onClick={() => setPlusOuvert(true)}
              aria-expanded={plusOuvert}
              className="flex w-full flex-col items-center gap-0.5 py-2 text-[11px] text-[var(--fg-muted)]"
            >
              <span aria-hidden className="text-lg leading-none">
                ⋯
              </span>
              Plus
            </button>
          </li>
        </ul>
      </nav>

      {/* Le reste des modules, sur écran étroit */}
      {plusOuvert && (
        <div className="fixed inset-0 z-30 flex items-end md:hidden">
          <button
            aria-label="Fermer"
            onClick={() => setPlusOuvert(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="relative max-h-[75vh] w-full overflow-y-auto rounded-t-3xl border-t border-[var(--border)] bg-[var(--bg-raised)] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
            <p className="mb-4 text-sm font-medium text-[var(--fg-muted)]">Tous les modules</p>
            <ul className="grid grid-cols-3 gap-2">
              {NAV_SECONDAIRE.map((e) => (
                <li key={e.to}>
                  <NavLink
                    to={e.to}
                    onClick={() => setPlusOuvert(false)}
                    className={({ isActive }) =>
                      cx(
                        'flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center text-xs transition-colors',
                        isActive
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border)] text-[var(--fg-muted)]'
                      )
                    }
                  >
                    <span aria-hidden className="text-xl leading-none">
                      {e.icone}
                    </span>
                    {e.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setPlusOuvert(false)}
              className="mt-4 w-full rounded-xl py-2 text-sm text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function LienNav({ entree, badge }: { entree: Entree; badge?: number }) {
  return (
    <NavLink
      to={entree.to}
      end={entree.exact}
      className={({ isActive }) =>
        cx(
          'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors',
          isActive
            ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
            : 'text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)] hover:text-[var(--fg)]'
        )
      }
    >
      <span aria-hidden className="w-5 text-center text-base">
        {entree.icone}
      </span>
      {entree.label}
      {!!badge && badge > 0 && (
        <span className="ml-auto rounded-full bg-[var(--accent)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-fg)]">
          {badge}
        </span>
      )}
    </NavLink>
  );
}

function Marque() {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-xl font-semibold tracking-tight">Malik</span>
      <span className="arabic text-sm text-[var(--fg-muted)]">مالك</span>
    </div>
  );
}

function BoutonTheme({
  theme,
  onClick,
  compact,
}: {
  theme: Theme;
  onClick: () => void;
  compact?: boolean;
}) {
  const libelle = { auto: 'Automatique', light: 'Clair', dark: 'Sombre' }[theme];
  const icone = { auto: '◐', light: '☀', dark: '☾' }[theme];

  return (
    <button
      onClick={onClick}
      title={`Thème : ${libelle}`}
      aria-label={`Thème : ${libelle}. Cliquer pour changer.`}
      className={cx(
        'rounded-xl text-sm text-[var(--fg-muted)] transition-colors hover:bg-[var(--bg-sunken)] hover:text-[var(--fg)]',
        compact ? 'px-2 py-1 text-lg' : 'flex items-center gap-3 px-3 py-2'
      )}
    >
      <span aria-hidden className={compact ? '' : 'w-5 text-center text-base'}>
        {icone}
      </span>
      {!compact && libelle}
    </button>
  );
}
