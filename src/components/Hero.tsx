import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { flowSteps, rotatingWords } from '../data';
import { scrollToTarget } from '../lib/scroll';
import { Avatar } from './Avatar';
import { Arrow, Magnetic, SplitReveal, easeInOut, easeOut } from './ui';

function Rotator({ play }: { play: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!play) return;
    const id = setInterval(() => setI((n) => (n + 1) % rotatingWords.length), 2400);
    return () => clearInterval(id);
  }, [play]);

  return (
    <motion.span className="rotator" layout transition={{ duration: 0.5, ease: easeOut }}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.em
          key={rotatingWords[i]}
          className="serif"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          {rotatingWords[i]}
        </motion.em>
      </AnimatePresence>
    </motion.span>
  );
}

function ProcessFlow({ play, loop }: { play: boolean; loop: boolean }) {
  return (
    <div className={`flow ${play && loop ? 'is-playing' : ''}`} aria-hidden="true">
      <motion.span
        className="flow-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: play ? 1 : 0 }}
        transition={{ duration: 1.6, ease: easeInOut, delay: 0.9 }}
      />
      <span className="flow-token" />
      {flowSteps.map((s, i) => (
        <motion.div
          key={s}
          className="flow-node"
          style={{ ['--i' as string]: i }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: play ? 1 : 0, y: play ? 0 : 14 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 1 + i * 0.14 }}
        >
          <span className="flow-dot" />
          <span className="mono flow-num">0{i + 1}</span>
          <span className="mono flow-name">{s}</span>
        </motion.div>
      ))}
    </div>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yTitle = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const avatarTilt = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const avatarY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const mx = useMotionValue(-999);
  const my = useMotionValue(-999);
  const nx = useTransform(mx, (v) => -v);
  const ny = useTransform(my, (v) => -v);
  const spotGrid = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  const onMove = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const g = spotGrid.current;
    if (g && g.dataset.w !== String(r.width)) {
      g.dataset.w = String(r.width);
      g.style.width = `${r.width}px`;
      g.style.height = `${r.height}px`;
    }
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section ref={ref} className="hero" id="inicio" onMouseMove={onMove}>
      <div className="hero-grid" aria-hidden="true" />
      {/* Luz que segue o mouse: só move camadas (transform), sem redesenhar a capa */}
      <motion.div className="hero-spot" aria-hidden="true" style={{ x: mx, y: my }}>
        <motion.div ref={spotGrid} className="hero-grid hero-grid--hot hero-spot-grid" style={{ x: nx, y: ny }} />
      </motion.div>

      <motion.div className="hero-inner wrap" style={{ opacity: fade }}>
        <motion.div
          className="hero-meta mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span className="status">
            <span className="live-dot" /> Disponível para novos desafios
          </span>
          <span>Analista de Processos — Eng. de Produção</span>
          <span>Portfólio © 2026</span>
        </motion.div>

        <motion.h1 className="hero-title" style={{ y: yTitle }} aria-label="Mateus Möller">
          <span className="hero-row">
            <SplitReveal text="Mateus" play={ready} delay={0.15} />
            <motion.span
              className="hero-avatar"
              initial={{ y: '40%', scale: 0.4, rotate: -18, opacity: 0 }}
              animate={ready ? { y: '0%', scale: 1, rotate: 0, opacity: 1 } : undefined}
              transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.5 }}
            >
              <motion.span className="hero-avatar-tilt" style={{ rotate: avatarTilt, y: avatarY }}>
                <Avatar track />
              </motion.span>
            </motion.span>
          </span>
          <span className="hero-row hero-row--right">
            <motion.span
              className="hero-tag"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: ready ? 1 : 0, x: ready ? 0 : -20 }}
              transition={{ duration: 1, ease: easeOut, delay: 0.9 }}
            >
              <em className="serif">da fábrica</em>
              <span className="mono">→</span>
              <em className="serif">ao código</em>
            </motion.span>
            <SplitReveal text="Möller" play={ready} delay={0.3} />
          </span>
        </motion.h1>

        <div className="hero-bottom">
          <motion.p
            className="hero-lede"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 20 }}
            transition={{ duration: 1, ease: easeOut, delay: 0.8 }}
          >
            Eu transformo <Rotator play={ready} /> em fluxos simples, medidos e automatizados, com
            método de engenharia e software sob medida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: ready ? 1 : 0, scale: ready ? 1 : 0.6 }}
            transition={{ duration: 0.9, ease: easeOut, delay: 1 }}
          >
            <Magnetic strength={0.4}>
              <a
                href="#projetos"
                className="circle-btn"
                data-cursor="Ir"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget('#projetos');
                }}
              >
                <span className="circle-fill" />
                <span className="circle-text">
                  Ver projetos <Arrow dir="down" />
                </span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <ProcessFlow play={ready} loop={inView} />
      </motion.div>
    </section>
  );
}
