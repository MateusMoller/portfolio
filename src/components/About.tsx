import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { facts, manifesto, profile } from '../data';
import { SectionLabel, easeOut } from './ui';

function Word({
  word,
  accent,
  progress,
  range,
}: {
  word: string;
  accent: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <motion.span className={`m-word ${accent ? 'serif accent' : ''}`} style={{ opacity, y }}>
      {word}
    </motion.span>
  );
}

function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = manifesto.split(' ');

  return (
    <p ref={ref} className="manifesto">
      {words.map((raw, i) => {
        const accent = raw.startsWith('*');
        const word = raw.replace(/\*/g, '');
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word key={i} word={word} accent={accent} progress={scrollYProgress} range={[start, end]} />
        );
      })}
    </p>
  );
}

export function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.45], [1.18, 1.04]);
  const backRotate = useTransform(scrollYProgress, [0, 1], [-7, 4]);
  const backX = useTransform(scrollYProgress, [0, 1], [-10, 18]);

  return (
    <section className="section about" id="sobre">
      <div className="wrap">
        <SectionLabel num="01" title="Sobre" sheet="Folha 01/05" />
        <Manifesto />

        <div className="about-grid">
          <div ref={photoRef} className="about-photo-wrap">
            <motion.span
              className="about-photo-back"
              style={{ rotate: backRotate, x: backX }}
              aria-hidden="true"
            />
            <motion.figure
              className="about-photo"
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 1.2, ease: easeOut }}
            >
              <motion.img
                src={profile.photo}
                alt="Mateus Möller"
                style={{ y: imgY, scale: imgScale }}
                loading="lazy"
              />
              <figcaption className="photo-chip">
                <span className="live-dot" />
                Mateus · {profile.location}
              </figcaption>
            </motion.figure>
          </div>

          <div className="about-text">
            <motion.p
              className="about-lead"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease: easeOut }}
            >
              Passei pelo chão de fábrica na Reginato Metais, primeiro no PCP e depois liderando a
              análise de processos produtivos. Hoje, na Grow Contabilidade, levo a mesma lógica para
              as rotinas de um escritório contábil.
            </motion.p>
            <motion.p
              className="about-sub"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.1 }}
            >
              Proativo, comunicativo e rápido para aprender. Comecei desenhando peças no Inventor e
              consertando máquinas; hoje escrevo os sistemas que organizam o trabalho.
            </motion.p>

            <dl className="facts">
              {facts.map((f, i) => (
                <motion.div
                  key={f.k}
                  className="fact"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-5%' }}
                  transition={{ duration: 0.7, ease: easeOut, delay: 0.15 + i * 0.08 }}
                >
                  <dt className="mono">{f.k}</dt>
                  <dd>{f.v}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
