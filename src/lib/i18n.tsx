import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { content, type Content, type Lang } from '../data';

type Ctx = { lang: Lang; t: Content; toggleLang: () => void };

const LangContext = createContext<Ctx | null>(null);

/* Idioma salvo > idioma do navegador (quem não usa português abre em inglês) */
function initialLang(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    /* armazenamento indisponível */
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = t.docTitle;
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* armazenamento indisponível */
    }
  }, [lang, t]);

  const toggleLang = () => setLang((l) => (l === 'pt' ? 'en' : 'pt'));

  return <LangContext.Provider value={{ lang, t, toggleLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang precisa estar dentro de <LangProvider>');
  return ctx;
}
