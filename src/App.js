import './App.scss';
import React, { Suspense, lazy, useEffect, useState } from 'react';

import Navbar from './components/navbar/Navbar';
import useMobile from './hooks/useMobile';

const SplashCursor = lazy(() => import('./components/cursor/SplashCursor'));
const Hero = lazy(() => import('./components/hero/Hero'));
const Parallax = lazy(() => import('./components/parallax/Parallax'));
const ParallaxProjet = lazy(() => import('./components/parallax2/ParallaxProjet'));
const Services = lazy(() => import('./components/services/Services'));
const Services2 = lazy(() => import('./components/services/Services2'));
const Portfolio = lazy(() => import('./components/portfolio/Portfolio'));
const Contact = lazy(() => import('./components/contact/Contact'));

// Lazy load Canvas & Three.js uniquement si desktop
const Canvas = lazy(() => import('@react-three/fiber').then(m => ({ default: m.Canvas })));

function App() {
  const isMobile = useMobile(768);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    if (isMobile || showCursor) return undefined;

    let idleCallbackId;
    let timeoutId;

    if (window.requestIdleCallback) {
      idleCallbackId = window.requestIdleCallback(() => setShowCursor(true), { timeout: 2000 });
    } else {
      timeoutId = window.setTimeout(() => setShowCursor(true), 1000);
    }

    return () => {
      if (idleCallbackId !== undefined) {
        window.cancelIdleCallback?.(idleCallbackId);
      }
      window.clearTimeout(timeoutId);
    };
  }, [isMobile, showCursor]);

  return (
    <div>
      {showCursor && !isMobile && (
        <Suspense fallback={null}>
          <SplashCursor />
        </Suspense>
      )}

      <section id="Home">
        <Navbar />
        <Suspense fallback={<div>Chargement de l’accueil...</div>}>
          <Hero />
        </Suspense>
      </section>

      {/* Section Services avec Canvas uniquement sur desktop */}
      {!isMobile && (
        <section>
          <Canvas shadows camera={{ position: [0, 0, 5], fov: 70 }}>
            <color attach="background" args={['#0c0c1d']} />
            <Suspense fallback={null}>
              <Parallax />
            </Suspense>
            <ambientLight intensity={0.4} />
          </Canvas>
        </section>
      )}

      <Suspense fallback={<div>Chargement des services...</div>}>
        <section id="Services" className="mobile-section"><Services /></section>
        <section className="mobile-section"><Services2 /></section>
      </Suspense>

      {/* Section Portfolio avec Canvas uniquement sur desktop */}
      {!isMobile && (
        <section>
          <Canvas shadows camera={{ position: [0, 0, 5], fov: 70 }}>
            <Suspense fallback={null}>
              <ParallaxProjet />
            </Suspense>
            <ambientLight intensity={0.4} />
          </Canvas>
        </section>
      )}

      <Suspense fallback={<div>Chargement des projets...</div>}>
        <Portfolio />
      </Suspense>

      <section id="Contact">
        <Suspense fallback={<div>Chargement du contact...</div>}>
          <Contact />
        </Suspense>
      </section>
    </div>
  );
}

export default App;
