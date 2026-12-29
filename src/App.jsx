import React, { lazy, Suspense, useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import PortfolioHome from '@/pages/HomePortfolio';

// Las páginas secundarias (y sus datos) se cargan al visitarlas, no en el home
const CertificatesPage = lazy(() => import('@/pages/CertificatesPage'));
const ExperiencesPage = lazy(() => import('@/pages/ExperiencesPage'));
const ViewExperience = lazy(() => import('@/pages/ViewExperience'));
const JourneyPage = lazy(() => import('@/pages/JourneyPage'));

// Solo en desarrollo: en el build de producción la rama se elimina y el panel
// no llega a dist/.
const ThemeAdminPanel = import.meta.env.DEV
  ? lazy(() => import('@/pages/ThemeAdminPanel'))
  : null;

// Al cambiar de ruta, volver arriba. React Router conserva el scroll anterior,
// así que sin esto cada página nueva se abre a media página.
// Excepción: /experiencias restaura su propia posición (experiences:scrollY)
// cuando se vuelve desde el detalle — si bajamos a 0 aquí pelearía con eso.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const prevPath = useRef(null);
  useEffect(() => {
    // Con hash (#contacto, ...) la Navbar posiciona la página en la sección —
    // subir a 0 aquí primero mostraría el hero un instante antes de bajar.
    if (hash) {
      prevPath.current = pathname;
      return;
    }
    // El restore solo aplica al volver a /experiencias DESDE un detalle.
    // Una key vieja (detalle → otra página → experiencias) ya no debe
    // secuestrar la visita: se consume aquí y se sube a 0.
    // GitHub Pages redirige /experiencias a /experiencias/
    if (pathname.replace(/\/$/, '') === '/experiencias') {
      const fromDetail = prevPath.current?.startsWith('/experiencia/');
      if (fromDetail && sessionStorage.getItem('experiences:scrollY')) {
        prevPath.current = pathname;
        return;
      }
      sessionStorage.removeItem('experiences:scrollY');
    }
    // 'instant' via CSS override: el html tiene scroll-behavior:smooth, que
    // haría este salto animado — la página nueva aparecería a medio recorrido.
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
    prevPath.current = pathname;
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();

  return (
    // reducedMotion="user" — respeta prefers-reduced-motion del SO:
    // desactiva transforms/parallax de framer-motion (los fades siguen).
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-primary text-foreground">

        <Navbar />
        <ScrollToTop />

        {/* mode="wait": la página saliente hace su exit antes de montar la nueva */}
        <AnimatePresence mode="wait">
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Suspense fallback={<div className="min-h-screen" />}>
              <Routes location={location}>

                <Route path="/" element={<PortfolioHome />} />

                <Route path="/certificados" element={<CertificatesPage />} />
                <Route path="/experiencias" element={<ExperiencesPage />} />
                <Route path="/experiencia/:id" element={<ViewExperience />} />
                <Route path="/recorrido" element={<JourneyPage />} />
                {ThemeAdminPanel && (
                  <Route path="/estilos" element={<ThemeAdminPanel />} />
                )}
                <Route path="*" element={<PortfolioHome />} />

              </Routes>
            </Suspense>
          </motion.main>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}