import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { useEffect, useRef, type ReactNode, type MouseEvent } from 'react';

export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.76, 0, 0.24, 1] as const;

/* Letras sobem de dentro de uma máscara */
export function SplitReveal({
  text,
  delay = 0,
  stagger = 0.035,
  className = '',
  play = true,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
  play?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const show = inView && play;
  const words = text.split(' ');
  let index = 0;

  return (
    <span ref={ref} className={`split ${className}`} aria-label={text} role="text">
      {words.map((word, w) => (
        <span className="split-word" key={w} aria-hidden="true">
          {Array.from(word).map((ch) => {
            const i = index++;
            return (
              <span className="split-mask" key={i}>
                <motion.span
                  className="split-char"
                  initial={{ y: '115%' }}
                  animate={{ y: show ? '0%' : '115%' }}
                  transition={{ duration: 1, ease: easeOut, delay: delay + i * stagger }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {w < words.length - 1 && <span className="split-space"> </span>}
        </span>
      ))}
    </span>
  );
}

/* Linha de texto que sobe inteira */
export function LineReveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  return (
    <span ref={ref} className={`line-mask ${className}`}>
      <motion.span
        className="line-inner"
        initial={{ y: '110%' }}
        animate={{ y: inView ? '0%' : '110%' }}
        transition={{ duration: 1, ease: easeOut, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Elemento que "gruda" no cursor */
export function Magnetic({
  children,
  strength = 0.35,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.4 });

  const onMove = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/* Texto que "rola" no hover */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  );
}

/* Rótulo de seção no estilo folha técnica */
export function SectionLabel({ num, title, sheet }: { num: string; title: string; sheet?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return (
    <div ref={ref} className="section-label mono">
      <span className="sl-num">{num}</span>
      <motion.span
        className="sl-line"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 1.2, ease: easeInOut }}
      />
      <span>{title}</span>
      {sheet && <span className="sl-sheet">{sheet}</span>}
    </div>
  );
}

/* Contador que anima ao entrar na tela */
export function Counter({ value, pad = 2 }: { value: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: easeOut,
      onUpdate: (v) => {
        node.textContent = String(Math.round(v)).padStart(pad, '0');
      },
    });
    return () => controls.stop();
  }, [inView, value, pad]);
  return (
    <span ref={ref}>{'0'.repeat(pad)}</span>
  );
}

export function Arrow({ dir = 'ne' }: { dir?: 'ne' | 'down' | 'right' | 'up' }) {
  const rot = { ne: 0, right: 45, down: 135, up: -45 }[dir];
  return (
    <svg className="arrow" viewBox="0 0 24 24" style={{ transform: `rotate(${rot}deg)` }} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}
