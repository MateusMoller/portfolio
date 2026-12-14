import { motion } from 'framer-motion';
import { useLang } from '../lib/i18n';
import { Arrow, SectionLabel, SplitReveal, easeOut } from './ui';

const icons = [
  // Processos: fluxograma
  <svg viewBox="0 0 48 48" key="p"><rect x="4" y="6" width="14" height="10" rx="2" /><rect x="30" y="6" width="14" height="10" rx="2" /><path d="M24 26l8 6-8 6-8-6z" /><path d="M18 11h12M37 16v8H24v2M24 38v6" /></svg>,
  // Automação: engrenagem + código
  <svg viewBox="0 0 48 48" key="a"><circle cx="24" cy="24" r="7" /><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M10.6 37.4l4.2-4.2M33.2 14.8l4.2-4.2" /></svg>,
  // Dados: gráfico
  <svg viewBox="0 0 48 48" key="d"><path d="M6 42h36" /><rect x="10" y="26" width="6" height="12" /><rect x="21" y="16" width="6" height="22" /><rect x="32" y="8" width="6" height="30" /></svg>,
  // Engenharia: compasso / peça
  <svg viewBox="0 0 48 48" key="e"><circle cx="24" cy="24" r="16" /><circle cx="24" cy="24" r="5" /><path d="M24 4v8M24 36v8M4 24h8M36 24h8" /></svg>,
];

export function Services() {
  const { t } = useLang();
  return (
    <section className="section services" id="servicos">
      <div className="wrap">
        <SectionLabel num="02" title={t.services.label} />
        <h2 className="section-title">
          <SplitReveal text={t.services.title[0]} stagger={0.025} />{' '}
          <em className="serif accent">
            <SplitReveal text={t.services.title[1]} delay={0.2} stagger={0.025} />
          </em>
        </h2>

        <ul className="svc-list">
          {t.services.items.map((s, i) => (
            <motion.li
              key={i}
              className="svc"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.9, ease: easeOut, delay: i * 0.08 }}
            >
              <span className="svc-fill" aria-hidden="true" />
              <span className="svc-num mono">0{i + 1}</span>
              <h3 className="svc-title">{s.title}</h3>
              <p className="svc-text">{s.text}</p>
              <div className="svc-tags">
                {s.tags.map((tag) => (
                  <span key={tag} className="mono">{tag}</span>
                ))}
              </div>
              <span className="svc-icon" aria-hidden="true">{icons[i]}</span>
              <span className="svc-arrow" aria-hidden="true"><Arrow /></span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
