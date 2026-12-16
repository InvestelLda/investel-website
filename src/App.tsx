import { useCallback, useEffect, useState } from 'react';
import { content, type Lang } from './content/i18n';
import { SiteContext } from './context';
import { Header } from './components/Header';
import { Hero, Group, Areas, Portfolio, Vision } from './components/Sections';
import { Recognition } from './components/Recognition';
import { Contact } from './components/Contact';
import { Footer, LegalDialog } from './components/Footer';
import { useReveal } from './useReveal';
import { CookieBanner } from './components/CookieBanner';
import { readConsent } from './consent';
import type { LegalDoc } from './content/legal';

export function App({ lang }: { lang: Lang }) {
  const [legal, setLegal] = useState<LegalDoc | null>(null);
  const [cookieOpen, setCookieOpen] = useState(false);
  const openLegal = useCallback((d: LegalDoc) => setLegal(d), []);
  const openCookieSettings = useCallback(() => setCookieOpen(true), []);

  // Banner de cookies: só no cliente, se ainda não houver escolha válida.
  useEffect(() => {
    if (!readConsent()) setCookieOpen(true);
  }, []);
  const t = content[lang];
  const base = lang === 'en' ? '../' : './';

  useReveal();

  // Permite abrir as políticas através de #privacidade / #cookies.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash;
      if (h === '#privacidade' || h === '#privacy') setLegal('privacy');
      if (h === '#cookies') setLegal('cookies');
      if (h === '#termos' || h === '#terms') setLegal('terms');
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  return (
    <SiteContext.Provider value={{ lang, t, base, openLegal, openCookieSettings }}>
      <a className="skip-link" href="#conteudo">
        {t.skip}
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Group />
        <Areas />
        <Portfolio />
        <Recognition />
        <Vision />
        <Contact />
      </main>
      <Footer />
      <CookieBanner open={cookieOpen} onClose={() => setCookieOpen(false)} />
      <LegalDialog doc={legal} onClose={() => setLegal(null)} />
    </SiteContext.Provider>
  );
}
