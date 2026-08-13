import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Chargement } from '@/components/ui';

// Chaque module est chargé à la demande : l'application démarre vite même
// avec beaucoup de contenu.
const Accueil = lazy(() => import('@/modules/Accueil'));
const CoranIndex = lazy(() => import('@/modules/coran/Index'));
const CoranLecteur = lazy(() => import('@/modules/coran/Lecteur'));
const Hifdh = lazy(() => import('@/modules/hifdh/Hifdh'));
const HifdhSeance = lazy(() => import('@/modules/hifdh/Seance'));
const Alphabet = lazy(() => import('@/modules/arabe/Alphabet'));
const Qcm = lazy(() => import('@/modules/qcm/Qcm'));
const Arabe = lazy(() => import('@/modules/arabe/Arabe'));
const ArabeRacine = lazy(() => import('@/modules/arabe/Racine'));
const Astaghfir = lazy(() => import('@/modules/dhikr/Astaghfir'));
const Vertus = lazy(() => import('@/modules/coran/Vertus'));
const Tajwid = lazy(() => import('@/modules/tajwid/Tajwid'));
const Priere = lazy(() => import('@/modules/priere/Priere'));
const Prophetes = lazy(() => import('@/modules/prophetes/Prophetes'));
const Noms = lazy(() => import('@/modules/noms/Noms'));
const Routines = lazy(() => import('@/modules/routines/Routines'));
const RoutineEditeur = lazy(() => import('@/modules/routines/Editeur'));
const RoutineSeance = lazy(() => import('@/modules/routines/Seance'));
const Tafsir = lazy(() => import('@/modules/tafsir/Tafsir'));
const Revision = lazy(() => import('@/modules/revision/Revision'));
const Hadiths = lazy(() => import('@/modules/hadiths/Hadiths'));
const Douas = lazy(() => import('@/modules/douas/Douas'));
const Reglages = lazy(() => import('@/modules/Reglages'));

export default function App() {
  return (
    <Suspense fallback={<Chargement />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Accueil />} />

          <Route path="coran" element={<CoranIndex />} />
          <Route path="coran/vertus" element={<Vertus />} />
          <Route path="coran/:sourate" element={<CoranLecteur />} />

          <Route path="astaghfir" element={<Astaghfir />} />
          <Route path="tajwid" element={<Tajwid />} />
          <Route path="priere" element={<Priere />} />
          <Route path="prophetes" element={<Prophetes />} />

          <Route path="hifdh" element={<Hifdh />} />
          <Route path="hifdh/:sourate" element={<HifdhSeance />} />

          <Route path="alphabet" element={<Alphabet />} />
          <Route path="qcm" element={<Qcm />} />
          <Route path="arabe" element={<Arabe />} />
          <Route path="arabe/:racine" element={<ArabeRacine />} />

          <Route path="noms" element={<Noms />} />

          <Route path="routines" element={<Routines />} />
          <Route path="routines/:id" element={<RoutineSeance />} />
          <Route path="routines/:id/modifier" element={<RoutineEditeur />} />

          <Route path="tafsir/:sourate/:verset" element={<Tafsir />} />
          <Route path="revision" element={<Revision />} />
          <Route path="hadiths" element={<Hadiths />} />
          <Route path="douas" element={<Douas />} />
          <Route path="reglages" element={<Reglages />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
