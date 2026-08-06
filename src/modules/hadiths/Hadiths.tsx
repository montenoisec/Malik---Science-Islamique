import { useCallback, useEffect, useMemo, useState } from 'react';
import recueilsIndex from '../../../data/hadith-index.json';
import { Badge, Button, Card, Chargement, Erreur, PageTitle, cx } from '@/components/ui';

interface RecueilMeta {
  cle: string;
  nom: string;
  auteur: string;
  note: string;
  total: number;
}

interface Hadith {
  n: number;
  fr: string;
  ar: string | null;
  chapitre: string | null;
  livre: number | null;
  grades: { par: string; grade: string }[];
}

interface Recueil extends RecueilMeta {
  hadiths: Hadith[];
}

const RECUEILS = recueilsIndex as RecueilMeta[];
const PAR_PAGE = 20;

export default function Hadiths() {
  const [cle, setCle] = useState(RECUEILS[0]?.cle ?? 'nawawi');
  const [recueil, setRecueil] = useState<Recueil | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [requete, setRequete] = useState('');
  const [page, setPage] = useState(0);
  const [arabeVisible, setArabeVisible] = useState(true);

  useEffect(() => {
    let vivant = true;
    setRecueil(null);
    setErreur(null);
    setPage(0);

    fetch(`${import.meta.env.BASE_URL}data/hadith/${cle}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d: Recueil) => vivant && setRecueil(d))
      .catch((e: Error) => vivant && setErreur(`Impossible de charger le recueil : ${e.message}`));

    return () => {
      vivant = false;
    };
  }, [cle]);

  const resultats = useMemo(() => {
    if (!recueil) return [];
    const q = requete.trim().toLowerCase();
    if (!q) return recueil.hadiths;

    // Recherche par numéro exact, sinon plein texte.
    const num = Number(q);
    if (Number.isInteger(num) && num > 0) {
      const exact = recueil.hadiths.filter((h) => h.n === num);
      if (exact.length) return exact;
    }
    return recueil.hadiths.filter(
      (h) => h.fr.toLowerCase().includes(q) || h.chapitre?.toLowerCase().includes(q)
    );
  }, [recueil, requete]);

  useEffect(() => setPage(0), [requete]);

  const pages = Math.ceil(resultats.length / PAR_PAGE);
  const visibles = resultats.slice(page * PAR_PAGE, (page + 1) * PAR_PAGE);

  const meta = RECUEILS.find((r) => r.cle === cle);

  const changerPage = useCallback((delta: number) => {
    setPage((p) => p + delta);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <PageTitle
        titre="Hadiths"
        sous="Les deux Sahih et deux compilations classiques, en français et en arabe."
        actions={
          <Button size="sm" variant="ghost" onClick={() => setArabeVisible((v) => !v)}>
            {arabeVisible ? 'Masquer l’arabe' : 'Afficher l’arabe'}
          </Button>
        }
      />

      <div className="hide-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1">
        {RECUEILS.map((r) => (
          <button
            key={r.cle}
            onClick={() => setCle(r.cle)}
            className={cx(
              'shrink-0 rounded-full border px-4 py-1.5 text-sm transition-colors',
              cle === r.cle
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] text-[var(--fg-muted)] hover:bg-[var(--bg-sunken)]'
            )}
          >
            {r.nom}
          </button>
        ))}
      </div>

      {meta && (
        <Card className="mb-4">
          <p className="text-sm font-medium">{meta.nom}</p>
          <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
            {meta.auteur} · {meta.total.toLocaleString('fr-FR')} hadiths
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{meta.note}</p>
        </Card>
      )}

      <input
        type="search"
        value={requete}
        onChange={(e) => setRequete(e.target.value)}
        placeholder="Chercher un mot, une expression, ou un numéro de hadith…"
        className="mb-4 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
      />

      {erreur && <Erreur message={erreur} />}
      {!recueil && !erreur && <Chargement quoi="Chargement du recueil" />}

      {recueil && (
        <>
          <p className="mb-3 text-xs text-[var(--fg-muted)]">
            {resultats.length.toLocaleString('fr-FR')} résultat
            {resultats.length > 1 ? 's' : ''}
            {pages > 1 && ` · page ${page + 1} sur ${pages}`}
          </p>

          <ul className="space-y-3">
            {visibles.map((h) => (
              <Card as="li" key={h.n}>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <Badge>n° {h.n}</Badge>
                  {h.chapitre && (
                    <span className="text-xs text-[var(--fg-muted)]">{h.chapitre}</span>
                  )}
                  {h.grades.map((g, i) => (
                    <Badge key={i} tone="accent">
                      {g.grade}
                    </Badge>
                  ))}
                </div>

                {arabeVisible && h.ar && <p className="arabic mb-4 text-lg leading-loose">{h.ar}</p>}

                <p className="leading-relaxed">{h.fr}</p>

                <p className="mt-3 border-t border-[var(--border)] pt-2 text-xs text-[var(--fg-muted)]">
                  {recueil.nom}, n° {h.n}
                </p>
              </Card>
            ))}
          </ul>

          {pages > 1 && (
            <div className="mt-6 flex items-center justify-between gap-3">
              <Button disabled={page === 0} onClick={() => changerPage(-1)}>
                ← Précédent
              </Button>
              <span className="text-sm tabular-nums text-[var(--fg-muted)]">
                {page + 1} / {pages}
              </span>
              <Button disabled={page >= pages - 1} onClick={() => changerPage(1)}>
                Suivant →
              </Button>
            </div>
          )}

          {resultats.length === 0 && (
            <Card className="text-center text-sm text-[var(--fg-muted)]">
              Aucun hadith ne correspond à « {requete} » dans ce recueil.
            </Card>
          )}
        </>
      )}
    </>
  );
}
