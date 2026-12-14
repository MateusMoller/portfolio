import { motion } from 'framer-motion';
import { easeInOut } from './ui';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bar" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <motion.i
            key={i}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: easeInOut, delay: i * 0.12 }}
          />
        ))}
      </div>
    </footer>
  );
}
