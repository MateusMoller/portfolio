import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { profile } from '../data';
import { useLang } from '../lib/i18n';
import { useLocalTime } from '../lib/hooks';
import { scrollToTarget } from '../lib/scroll';
import { WhatsAppIcon } from './WhatsApp';
import { Arrow, Magnetic, Roll, SectionLabel, SplitReveal } from './ui';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useLocalTime();
  const { t } = useLang();
  const c = t.contact;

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
        <SectionLabel num="05" title={c.label} />

        <h2 className="contact-title">
          <SplitReveal text={c.title[0]} stagger={0.02} />
          <br />
          <SplitReveal text={c.title[1]} delay={0.25} stagger={0.03} />{' '}
          <em className="serif accent">
            <SplitReveal text={c.title[2]} delay={0.35} stagger={0.03} />
          </em>
        </h2>

        <div className="contact-row">
          <Magnetic strength={0.45}>
            <a href={`mailto:${profile.email}`} className="contact-circle">
              <span className="cc-fill" />
              <span className="cc-text">
                {c.send[0]}
                <br />
                {c.send[1]} <Arrow />
              </span>
            </a>
          </Magnetic>

          <div className="contact-info">
            <button className="contact-mail" onClick={copy}>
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
                    {copied ? c.copied : c.copy}
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>

            <a className="contact-wa" href={t.whatsapp} target="_blank" rel="noopener">
              <span className="contact-wa-icon">
                <WhatsAppIcon size={24} />
              </span>
              <span className="contact-wa-text">
                <small className="mono">{c.whatsapp}</small>
                {profile.phone}
              </span>
              <Arrow />
            </a>

            <div className="contact-links">
              <a href={profile.github} target="_blank" rel="noopener">
                <Roll>GitHub</Roll> <Arrow />
              </a>
              <a href={profile.cv} target="_blank" rel="noopener">
                <Roll>{c.cv}</Roll> <Arrow />
              </a>
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(0);
                }}
              >
                <Roll>{c.top}</Roll> <Arrow dir="up" />
              </a>
            </div>

            <p className="contact-local mono">
              <span className="live-dot" /> {t.location} · {time} (GMT-3)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
