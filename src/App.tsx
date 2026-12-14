import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Nav } from './components/Nav';
import { Preloader } from './components/Preloader';
import { Services } from './components/Services';
import { WhatsAppFloat } from './components/WhatsApp';
import { Work } from './components/Work';
import { useTheme } from './lib/hooks';
import { initSmoothScroll, lockScroll } from './lib/scroll';

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    return initSmoothScroll();
  }, []);

  useEffect(() => {
    lockScroll(loading);
  }, [loading]);

  const done = useCallback(() => setLoading(false), []);

  return (
    // As animações de entrada são curtas e ficam sempre ativas; com "reduzir movimento"
    // ligado no sistema, só a rolagem suave (Lenis) é desativada.
    <MotionConfig reducedMotion="never">
      <AnimatePresence>{loading && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <div className="guides" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>

      <Nav theme={theme} onToggleTheme={toggleTheme} ready={!loading} />
      <main>
        <Hero ready={!loading} />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat show={!loading} />
    </MotionConfig>
  );
}
