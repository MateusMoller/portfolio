import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { education, experience, profile, skills } from '../data';
import { Arrow, Magnetic, SectionLabel, SplitReveal, easeOut } from './ui';

type Item = { period: string; role: string; org: string; place: string; text?: string };

function Timeline({ items }: { items: Item[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <ol ref={ref} className="timeline">
      <span className="tl-track" aria-hidden="true" />
      <motion.span className="tl-fill" style={{ scaleY }} aria-hidden="true" />
      {items.map((it, i) => (
        <motion.li
          key={it.role + it.period}
          className="tl-item"
          initial="hide"
          whileInView="show"
          viewport={{ once: true, margin: '-12%' }}
          variants={{
            hide: { opacity: 0, y: 40 },
            show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut, delay: i * 0.05 } },
          }}
        >
          <motion.span
            className="tl-node"
            variants={{
              hide: { scale: 0 },
              show: { scale: 1, transition: { type: 'spring', stiffness: 300, damping: 18, delay: 0.35 } },
            }}
          />
          <span className="tl-period mono">{it.period}</span>
          <div className="tl-body">
            <h3>{it.role}</h3>
            <span className="tl-org">
              {it.org} <span className="mono">· {it.place}</span>
            </span>
            {it.text && <p>{it.text}</p>}
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <section className="section experience" id="trajetoria">
      <div className="wrap">
        <SectionLabel num="04" title="Trajetória" sheet="Folha 04/05" />
        <div className="exp-head">
          <h2 className="section-title">
            <SplitReveal text="Experiência &" stagger={0.022} />
            <br />
            <em className="serif accent">
              <SplitReveal text="formação" delay={0.15} stagger={0.025} />
            </em>
          </h2>
          <Magnetic strength={0.3}>
            <a href={profile.cv} target="_blank" rel="noopener" className="pill-btn" data-cursor="PDF">
              <span className="pill-fill" />
              <span className="pill-text">
                Baixar currículo <Arrow dir="down" />
              </span>
            </a>
          </Magnetic>
        </div>

        <h3 className="exp-sub mono">Experiência profissional</h3>
        <Timeline items={experience} />

        <div className="exp-bottom">
          <div>
            <h3 className="exp-sub mono">Formação</h3>
            <Timeline items={education} />
          </div>
          <div>
            <h3 className="exp-sub mono">Competências</h3>
            <motion.ul
              className="chips"
              initial="hide"
              whileInView="show"
              viewport={{ once: true, margin: '-10%' }}
              variants={{ hide: {}, show: { transition: { staggerChildren: 0.05 } } }}
            >
              {skills.map((s) => (
                <motion.li
                  key={s}
                  variants={{
                    hide: { opacity: 0, scale: 0.8, y: 10 },
                    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: easeOut } },
                  }}
                >
                  {s}
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}
