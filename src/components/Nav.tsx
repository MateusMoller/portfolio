import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState, type MouseEvent, useRef } from 'react';
import { profile } from '../data';
import { useLang } from '../lib/i18n';
import { useLocalTime, type Theme } from '../lib/hooks';
import { lockScroll, scrollToTarget } from '../lib/scroll';
import { Avatar } from './Avatar';
import { Magnetic, Roll, easeInOut, easeOut } from './ui';

export function Nav({ theme, onToggleTheme, ready }: { theme: Theme; onToggleTheme: () => void; ready: boolean }) {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useLocalTime();
  const { t, lang, toggleLang } = useLang();

  // Só muda de estado quando a direção da rolagem muda de verdade (evita re-renderizar a cada quadro)
  const anchor = useRef(0);
  useMotionValueEvent(scrollY, 'change', (v) => {
    const delta = v - anchor.current;
    if (Math.abs(delta) > 12) {
      const next = delta > 0 && v > 240;
      setHidden((h) => (h === next ? h : next));
      anchor.current = v;
    }
    const sc = v > 30;
    setScrolled((p) => (p === sc ? p : sc));
  });

  useEffect(() => {
    lockScroll(open);
  }, [open]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToTarget(`#${id}`), open ? 450 : 0);
  };

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: ready && (!hidden || open) ? 0 : -100 }}
        transition={{ duration: 0.7, ease: easeOut }}
      >
        <a href="#inicio" className="nav-logo" onClick={go('inicio')} aria-label={t.nav.home}>
          <span className="logo-mark">
            <Avatar crop="head" background={false} />
          </span>
          <span className="logo-name">
            <Roll>Mateus Möller</Roll>
          </span>
        </a>

        <nav className="nav-links" aria-label={t.nav.main}>
          {t.navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)}>
              <Roll>{l.label}</Roll>
            </a>
          ))}
        </nav>

        <button className="lang-btn mono" onClick={toggleLang} aria-label={t.nav.lang} title={t.nav.lang}>
          <span className={lang === 'pt' ? 'is-on' : ''}>PT</span>
          <span className="lang-sep">/</span>
          <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
        </button>

        <button className="theme-btn" onClick={onToggleTheme} aria-label={t.nav.theme}>
          <motion.span
            className="theme-knob"
            animate={{ x: theme === 'dark' ? 18 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </button>

        <Magnetic className="nav-cta-wrap" strength={0.25}>
          <a href="#contato" className="nav-cta" onClick={go('contato')}>
            <Roll>{t.nav.contact}</Roll>
          </a>
        </Magnetic>

        <button
          className={`menu-btn ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={t.nav.menu}
        >
          <span />
          <span />
        </button>

        <motion.span className="nav-progress" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu-overlay"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease: easeInOut }}
          >
            <nav>
              {[...t.navLinks, { id: 'contato', label: t.nav.contact }].map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: easeOut }}
                >
                  <span className="mono">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="menu-foot mono">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span>{t.location} · {time}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
