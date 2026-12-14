import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { rotatingWords } from '../data';
import { scrollToTarget } from '../lib/scroll';
import { Avatar } from './Avatar';
import { Arrow, Magnetic, SplitReveal, easeOut } from './ui';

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

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yTitle = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const avatarTilt = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const avatarY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);


  return (
    <section ref={ref} className="hero" id="inicio">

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

      </motion.div>
    </section>
  );
}
