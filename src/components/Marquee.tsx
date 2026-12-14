import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { useRef } from 'react';
import { tools } from '../data';

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function Row({ items, speed, outline, active }: { items: string[]; speed: number; outline?: boolean; active: boolean }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (!active) return;
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    let move = dir.current * speed * (delta / 1000);
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const doubled = [...items, ...items];
  return (
    <div className={`marquee-row ${outline ? 'is-outline' : ''}`}>
      <motion.div className="marquee-track" style={{ x }}>
        {[0, 1].map((half) => (
          <div className="marquee-half" key={half} aria-hidden={half === 1}>
            {doubled.map((t, i) => (
              <span className="marquee-item" key={`${half}-${i}`}>
                {t}
                <span className="marquee-star">✳</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Marquee() {
  const half = Math.ceil(tools.length / 2);
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { margin: '120px 0px' });
  return (
    <section ref={ref} className="marquee" aria-label="Ferramentas que eu uso">
      <Row items={tools.slice(0, half)} speed={-2.2} active={active} />
      <Row items={tools.slice(half)} speed={2.2} outline active={active} />
    </section>
  );
}
