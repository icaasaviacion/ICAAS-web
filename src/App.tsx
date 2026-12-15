/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import AvisoTemporal from './components/AvisoTemporal';

// Wrapper for lazy imports to handle chunk loading errors (stale cache) by reloading the page
function withChunkReload(importFn: () => Promise<any>) {
  return lazy(async () => {
    try {
      return await importFn();
    } catch (error) {
      console.error('Error loading chunk, reloading page...', error);
      window.location.reload();
      return { default: () => <LoadingFallback /> }; // Return fallback while reloading
    }
  });
}

// Code splitting / Dynamic Imports for high-performance and fast cellular load on mobile
const Home = withChunkReload(() => import('./pages/Home'));
const CareerLanding = withChunkReload(() => import('./pages/CareerLanding'));
const Cursos = withChunkReload(() => import('./pages/Cursos'));
const Nosotros = withChunkReload(() => import('./pages/Nosotros'));
const Contacto = withChunkReload(() => import('./pages/Contacto'));
const Blog = withChunkReload(() => import('./pages/Blog'));
const AvisoPrivacidad = withChunkReload(() => import('./pages/AvisoPrivacidad'));

import { initGA, trackPageView, getMeasurementId } from './lib/analytics';

const GA_MEASUREMENT_ID = getMeasurementId();

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    if (GA_MEASUREMENT_ID) {
      initGA(GA_MEASUREMENT_ID);
    }
  }, []);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    // Espera a que la página actualice su título (useSEO) antes de registrar la vista
    const t = window.setTimeout(() => trackPageView(GA_MEASUREMENT_ID, location.pathname + location.search), 300);
    return () => window.clearTimeout(t);
  }, [location.pathname, location.search]);

  return null;
}

// Elegant minimal loading bar/state matching Swiss modern aesthetic
function LoadingFallback() {
  return (
    <div className="min-h-screen bg-neutral flex flex-col items-center justify-center gap-4 select-none">
      <div className="relative w-8 h-8 flex items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-primary/20 animate-ping opacity-60"></span>
        <div className="w-5 h-5 rounded-full border-2 border-t-transparent border-primary animate-spin relative z-10" />
      </div>
      <p className="text-[9px] uppercase tracking-[0.25em] font-bold text-gray-500">ICAAS Adiestramiento</p>
    </div>
  );
}

export default function App() {
  return (
    // Si el celular tiene activado «reducir movimiento», las animaciones se omiten
    <MotionConfig reducedMotion="user">
    <Router>
      <AnalyticsTracker />
      <div className="flex flex-col min-h-screen">
        <AvisoTemporal />
        <Navbar id="nav-main" />
        <main className="flex-grow">
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route path="/" element={<Home id="page-home" />} />
              <Route path="/sobrecargo" element={<CareerLanding careerKey="sobrecargo" />} />
              <Route path="/oficial" element={<CareerLanding careerKey="oficial" />} />
              <Route path="/cursos" element={<Cursos id="page-cursos" />} />
              <Route path="/cursos/:courseSlug" element={<Cursos id="page-cursos" />} />
              <Route path="/nosotros" element={<Nosotros id="page-nosotros" />} />
              <Route path="/contacto" element={<Contacto id="page-contacto" />} />
              <Route path="/blog" element={<Blog id="page-blog" isStandalone={true} />} />
              <Route path="/blog/:slug" element={<Blog id="page-blog-post" isStandalone={true} />} />
              <Route path="/aviso-de-privacidad" element={<AvisoPrivacidad id="page-aviso-privacidad" />} />
              <Route path="*" element={<Home id="page-home" />} />
            </Routes>
          </Suspense>
        </main>
        <FloatingButtons />
        <Footer id="footer-main" />
      </div>
    </Router>
    </MotionConfig>
  );
}
