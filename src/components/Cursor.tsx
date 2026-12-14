import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useMedia } from '../lib/hooks';

export function Cursor() {
  const enabled = useMedia('(hover: hover) and (pointer: fine)');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 32, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 350, damping: 32, mass: 0.6 });

  const [state, setState] = useState<{ hover: boolean; label: string }>({ hover: false, label: '' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest('a, button, [data-cursor]');
      const label = el?.getAttribute('data-cursor') ?? '';
      setState((s) => (s.hover === !!el && s.label === label ? s : { hover: !!el, label }));
    };
    const leave = () => setVisible(false);

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = state.label ? 104 : state.hover ? 64 : 34;

  return (
    <>
      <motion.div
        className={`cursor-ring ${state.label ? 'has-label' : ''}`}
        style={{ x: rx, y: ry }}
        animate={{ width: size, height: size, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        <motion.span
          className="cursor-label mono"
          animate={{ opacity: state.label ? 1 : 0, scale: state.label ? 1 : 0.6 }}
        >
          {state.label}
        </motion.span>
      </motion.div>
      <motion.div
        className="cursor-dot"
        style={{ x, y }}
        animate={{ opacity: visible && !state.hover ? 1 : 0 }}
      />
    </>
  );
}
