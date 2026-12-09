import { useSite } from '../context';
import { Picture } from './Picture';
import { portfolio } from '../content/portfolio';

function Eyebrow({ n, children, id }: { n: string; children: React.ReactNode; id?: string }) {
  return (
    <p className="eyebrow" id={id}>
      <span className="eyebrow__n">{n}</span>
      <span className="eyebrow__line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

/* ───────────────────────── 01 · HERO ───────────────────────── */
export function Hero() {
  const { t } = useSite();
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__media">
        <Picture
          image="hero"
          mobile={{ image: 'heroMobile', media: '(max-width: 1100px) and (orientation: portrait)' }}
          alt={t.hero.imageAlt}
          sizes="100vw"
          priority
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__content container">
        <p className="hero__eyebrow" data-reveal>
          {t.hero.eyebrow}
        </p>
        <h1 id="hero-title" className="hero__title">
          {t.hero.title.map((line, i) => (
            <span key={line} className="hero__line" style={{ '--d': `${0.12 + i * 0.12}s` } as React.CSSProperties}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <div className="hero__bottom">
          <p className="hero__lead" data-reveal style={{ '--d': '.5s' } as React.CSSProperties}>
            {t.hero.lead}
          </p>
          <div className="hero__ctas" data-reveal style={{ '--d': '.62s' } as React.CSSProperties}>
            <a className="btn btn--light" href="#grupo">
              {t.hero.primary}
              <Arrow />
            </a>
            <a className="btn btn--ghost-light" href="#contactos">
              {t.hero.secondary}
            </a>
          </div>
        </div>
      </div>
      <div className="hero__meta container" aria-hidden="true">
        <span className="hero__caption">{t.hero.caption}</span>
        <span className="hero__scroll">
          <span>{t.hero.scroll}</span>
          <i />
        </span>
      </div>
    </section>
  );
}

/* ───────────────────────── 02 · O GRUPO ───────────────────────── */
export function Group() {
  const { t } = useSite();
  return (
    <section className="section group" id="grupo" aria-labelledby="grupo-title">
      <div className="container">
        <div className="group__head">
          <Eyebrow n="01">{t.group.eyebrow}</Eyebrow>
          <h2 id="grupo-title" className="display display--xl" data-reveal>
            {t.group.title}
          </h2>
        </div>

        <div className="group__grid">
          <figure className="group__figure" data-reveal>
            <Picture image="group" alt={t.group.imageAlt} sizes="(min-width: 960px) 34vw, 90vw" />
            <figcaption>{t.group.caption}</figcaption>
          </figure>

          <div className="group__text">
            <p className="lead" data-reveal>
              {t.group.body[0]}
            </p>
            <p data-reveal>{t.group.body[1]}</p>

            <ul className="principles">
              {t.group.principles.map((p, i) => (
                <li key={p.title} data-reveal style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 03 · ÁREAS ───────────────────────── */
export function Areas() {
  const { t } = useSite();
  return (
    <section className="section areas" id="atuacao" aria-labelledby="atuacao-title">
      <div className="container">
        <div className="areas__head">
          <Eyebrow n="02">{t.areas.eyebrow}</Eyebrow>
          <h2 id="atuacao-title" className="display display--xl" data-reveal>
            {t.areas.title}
          </h2>
          <p className="areas__intro" data-reveal>
            {t.areas.intro}
          </p>
        </div>

        <ol className="areas__list">
          {t.areas.items.map((item, i) => (
            <li key={item.n} className="area" data-reveal style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}>
              <span className="area__n" aria-hidden="true">
                {item.n}
              </span>
              <h3 className="area__title">{item.title}</h3>
              <p className="area__text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── 04 · PORTEFÓLIO ───────────────────────── */
export function Portfolio() {
  const { t, lang, base } = useSite();
  const total = String(portfolio.length).padStart(2, '0');
  return (
    <section className="section portfolio" id="portefolio" aria-labelledby="portefolio-title">
      <div className="container">
        <div className="portfolio__head">
          <Eyebrow n="03">{t.portfolio.eyebrow}</Eyebrow>
          <h2 id="portefolio-title" className="display display--xl" data-reveal>
            {t.portfolio.title}
          </h2>
          <p className="portfolio__intro" data-reveal>
            {t.portfolio.intro}
          </p>
        </div>

        <ul className="assets">
          {portfolio.map((item, i) => (
            <li key={item.id} className={`asset${i % 2 ? ' asset--flip' : ''}`}>
              <div className="asset__media" data-reveal>
                {item.image ? (
                  <Picture
                    image={item.image}
                    alt={item.imageAlt?.[lang] ?? item.name}
                    sizes="(min-width: 960px) 56vw, 92vw"
                  />
                ) : (
                  <div className="asset__panel" aria-hidden="true">
                    <span className="asset__panel-kicker">{item.sector[lang]}</span>
                    <span className="asset__panel-name">{item.name.replace(/^Hotel /, '')}</span>
                    <span className="asset__panel-meta">{item.location}</span>
                  </div>
                )}
              </div>
              <div className="asset__body" data-reveal style={{ '--d': '.1s' } as React.CSSProperties}>
                <p className="asset__index">
                  {String(i + 1).padStart(2, '0')}
                  <span> / {total}</span>
                </p>
                {item.logo && (
                  <picture className="asset__logo">
                    {!item.logo.svg && <source type="image/webp" srcSet={`${base}logos/${item.logo.file}.webp`} />}
                    <img
                      src={`${base}logos/${item.logo.file}.${item.logo.svg ? 'svg' : 'png'}`}
                      width={item.logo.width}
                      height={item.logo.height}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </picture>
                )}
                <p className="asset__sector">{item.sector[lang]}</p>
                <h3 className="asset__name">{item.name}</h3>
                <p className="asset__location">{item.location}</p>
                {item.registration && <p className="asset__reg">{item.registration[lang]}</p>}
                <p className="asset__desc">{item.description[lang]}</p>
                {item.url && (
                  <a className="link-arrow" href={item.url} target="_blank" rel="noopener noreferrer">
                    {t.portfolio.visit}
                    <span className="sr-only"> — {item.name} {t.portfolio.external}</span>
                    <ArrowOut />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── 05 · VISÃO ───────────────────────── */
export function Vision() {
  const { t } = useSite();
  return (
    <section className="vision" id="visao" aria-labelledby="visao-title">
      <div className="vision__media">
        <Picture image="vision" alt={t.vision.imageAlt} sizes="100vw" />
      </div>
      <div className="vision__shade" aria-hidden="true" />
      <div className="vision__content container">
        <Eyebrow n="04">{t.vision.eyebrow}</Eyebrow>
        <h2 id="visao-title" className="display display--xxl" data-reveal>
          {t.vision.title}
        </h2>
        <div className="vision__body">
          {t.vision.body.map((p, i) => (
            <p key={i} data-reveal style={{ '--d': `${0.1 + i * 0.1}s` } as React.CSSProperties}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg className="icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ArrowOut() {
  return (
    <svg className="icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export { Eyebrow };
