import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { profile, projects, type Project } from '../data';
import { useMedia } from '../lib/hooks';
import { Mockup } from './Mockups';
import { Arrow, SectionLabel, SplitReveal } from './ui';

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { margin: '0px -10% 0px -10%', amount: 0.35 });
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(500px circle at ${gx}% ${gy}%, rgba(255,255,255,.22), transparent 45%)`;

  const onMove = (e: MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 8);
    rx.set(-(py - 0.5) * 8);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={p.url}
      target={p.url ? '_blank' : undefined}
      rel={p.url ? 'noopener' : undefined}
      className={`project ${p.url ? '' : 'is-private'}`}
      data-cursor={p.url ? 'Ver código' : 'Privado'}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
    >
      <div className={`project-visual tone-${p.mock}`}>
        <Mockup kind={p.mock} on={inView} />
        <motion.span className="project-glare" style={{ background: glare }} />
        <span className="project-index mono">
          {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>
      <div className="project-meta">
        <div className="project-head">
          <h3>{p.title}</h3>
          <span className="project-arrow">
            {p.url ? (
              <Arrow />
            ) : (
              <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            )}
          </span>
        </div>
        <div className="project-sub mono">
          <span>
            {p.kind}
            {!p.url && ' · Repositório privado'}
          </span>
          <span>{p.year}</span>
        </div>
        <p>{p.description}</p>
        <div className="project-tags">
          {p.tags.map((t) => (
            <span key={t} className="mono">{t}</span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}

export function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const horizontal = useMedia('(min-width: 900px)');
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    if (!horizontal || !track.current) {
      setDistance(0);
      return;
    }
    const el = track.current;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [horizontal]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const smoothX = useSpring(x, { stiffness: 140, damping: 30, mass: 0.4 });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      ref={section}
      className={`work ${horizontal ? 'is-horizontal' : ''}`}
      id="projetos"
      style={horizontal ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="work-sticky">
        <div className="wrap work-head">
          <SectionLabel num="03" title="Projetos" sheet="Folha 03/05" />
          {horizontal && (
            <div className="work-progress">
              <motion.span style={{ scaleX: bar }} />
            </div>
          )}
        </div>

        <motion.div ref={track} className="work-track" style={horizontal ? { x: smoothX } : undefined}>
          <div className="work-intro">
            <h2 className="section-title">
              <SplitReveal text="Trabalhos" stagger={0.025} />
              <br />
              <em className="serif accent">
                <SplitReveal text="selecionados" delay={0.15} stagger={0.025} />
              </em>
            </h2>
            <p>
              Processos, sistemas e automações construídos para resolver problemas reais de operação,
              da fábrica ao escritório.
            </p>
            {horizontal && (
              <span className="mono work-hint">
                Role para navegar <Arrow dir="right" />
              </span>
            )}
          </div>

          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}

          <a
            className="work-outro"
            href={profile.github}
            target="_blank"
            rel="noopener"
            data-cursor="GitHub"
          >
            <span className="mono">Mais no</span>
            <strong>GitHub</strong>
            <span className="work-outro-arrow"><Arrow /></span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
