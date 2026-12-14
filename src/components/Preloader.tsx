import { animate, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { easeInOut } from './ui';

const steps = ['mapeando processos', 'padronizando fluxos', 'automatizando rotinas', 'medindo resultados'];

export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 2.2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    });
    return () => controls.stop();
  }, [onDone]);

  const active = Math.min(steps.length - 1, Math.floor(count / 25));

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 1.1, ease: easeInOut }}
    >
      <div className="pre-top mono">
        <span>MÖ — Portfólio</span>
        <span>Taquara, RS</span>
      </div>

      <ul className="pre-steps mono">
        {steps.map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: i <= active ? 1 : 0.25, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="pre-check">{i < active || count === 100 ? '✓' : i === active ? '›' : '·'}</span>
            {s}
          </motion.li>
        ))}
      </ul>

      <div className="pre-bottom">
        <div className="pre-bar">
          <motion.span style={{ scaleX: count / 100 }} />
        </div>
        <span className="pre-count">
          {String(count).padStart(3, '0')}
          <small>%</small>
        </span>
      </div>
    </motion.div>
  );
}
