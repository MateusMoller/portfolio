import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { profile } from '../data';
import { useLocalTime } from '../lib/hooks';
import { scrollToTarget } from '../lib/scroll';
import { WhatsAppIcon } from './WhatsApp';
import { Arrow, Magnetic, Roll, SectionLabel, SplitReveal } from './ui';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useLocalTime();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="contact" id="contato">
      <div className="wrap">
        <SectionLabel num="05" title="Contato" sheet="Folha 05/05" />

        <h2 className="contact-title">
          <SplitReveal text="Vamos construir" stagger={0.02} />
          <br />
          <SplitReveal text="algo" delay={0.25} stagger={0.03} />{' '}
          <em className="serif accent">
            <SplitReveal text="juntos?" delay={0.35} stagger={0.03} />
          </em>
        </h2>

        <div className="contact-row">
          <Magnetic strength={0.45}>
            <a href={`mailto:${profile.email}`} className="contact-circle" data-cursor="Escrever">
              <span className="cc-fill" />
              <span className="cc-text">
                Enviar
                <br />
                e-mail <Arrow />
              </span>
            </a>
          </Magnetic>

          <div className="contact-info">
            <button className="contact-mail" onClick={copy} data-cursor="Copiar">
              <span className="mail-text">{profile.email}</span>
              <span className="mail-copy mono">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'ok' : 'copy'}
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {copied ? '✓ Copiado' : 'Copiar'}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>

            <a className="contact-wa" href={profile.whatsapp} target="_blank" rel="noopener" data-cursor="Conversar">
              <span className="contact-wa-icon">
                <WhatsAppIcon size={24} />
              </span>
              <span className="contact-wa-text">
                <small className="mono">Mensagem direta no WhatsApp</small>
                {profile.phone}
              </span>
              <Arrow />
            </a>

            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noopener">
                <Roll>GitHub</Roll> <Arrow />
              </a>
              <a href={profile.cv} target="_blank" rel="noopener">
                <Roll>Currículo</Roll> <Arrow />
              </a>
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(0);
                }}
              >
                <Roll>Voltar ao topo</Roll> <Arrow dir="up" />
              </a>
            </div>

            <p className="contact-local mono">
              <span className="live-dot" /> {profile.location} · {time} (GMT-3)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
