import { useEffect, useRef, useState } from 'react';
import { useSite } from '../context';
import { Wordmark } from './Wordmark';

export function Header() {
  const { t, lang, base } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Cabeçalho que se torna sólido após o hero e recolhe ao descer.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const goingDown = y > lastY.current;
      setHidden(goingDown && y > window.innerHeight * 0.6);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu móvel: bloquear scroll, fechar com Esc, devolver foco.
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add('menu-open');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const otherLang = lang === 'pt' ? 'en' : 'pt';
  const otherHref = lang === 'pt' ? `${base}en/` : base;

  const langSwitch = (
    <div className="lang" role="group" aria-label={t.nav.langLabel}>
      <span aria-current="true" className="lang__item is-active" lang={lang === 'pt' ? 'pt-PT' : 'en'}>
        {lang.toUpperCase()}
      </span>
      <span className="lang__sep" aria-hidden="true">/</span>
      <a
        className="lang__item"
        href={otherHref}
        hrefLang={otherLang === 'pt' ? 'pt-PT' : 'en'}
        lang={otherLang === 'pt' ? 'pt-PT' : 'en'}
        aria-label={`${otherLang.toUpperCase()} — ${t.nav.langSwitchTo}`}
      >
        {otherLang.toUpperCase()}
      </a>
    </div>
  );

  return (
    <header
      className={`header${scrolled ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}${open ? ' is-open' : ''}`}
    >
      <div className="header__inner container">
        <a className="header__brand" href="#top" aria-label="INVESTEL — início" onClick={() => setOpen(false)}>
          <Wordmark />
        </a>

        <nav className="header__nav" aria-label={t.nav.label}>
          <ul>
            {t.nav.items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__aside">
          {langSwitch}
          <button
            ref={toggleRef}
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.open}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav aria-label={t.nav.label}>
          <ol>
            {t.nav.items.map((item, i) => (
              <li key={item.id} style={{ '--i': i } as React.CSSProperties}>
                <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                  <span className="mobile-menu__n">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <p className="mobile-menu__foot">{t.footer.tagline}</p>
      </div>
    </header>
  );
}
