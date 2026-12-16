import { useSite } from '../context';
import { distinctions, recognitionCopy } from '../content/recognition';
import '../styles/recognition.css';

/** Data AAAA-MM-DD → 20/01/2027 (PT) ou 20 Jan 2027 (EN), sem depender do fuso horário. */
function formatDate(iso: string, lang: 'pt' | 'en') {
  const [y, m, d] = iso.split('-');
  if (lang === 'pt') return `${d}/${m}/${y}`;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${Number(d)} ${months[Number(m) - 1]} ${y}`;
}

/* ───────────────────────── RECONHECIMENTO E DISTINÇÕES ───────────────────────── */
export function Recognition() {
  const { lang, base } = useSite();
  const r = recognitionCopy[lang];
  return (
    <section className="section recognition" id="reconhecimento" aria-labelledby="reconhecimento-title">
      <div className="container">
        <div className="recognition__head">
          <p className="eyebrow">
            <span className="eyebrow__n">04</span>
            <span className="eyebrow__line" aria-hidden="true" />
            <span>{r.eyebrow}</span>
          </p>
          <h2 id="reconhecimento-title" className="display display--xl" data-reveal>
            {r.title}
          </h2>
          <p className="recognition__intro" data-reveal style={{ '--d': '.08s' } as React.CSSProperties}>
            {r.intro}
          </p>
        </div>

        {r.groups.map((group) => {
          const items = distinctions.filter((d) => d.group === group.id);
          if (items.length === 0) return null;
          return (
            <div key={group.id} className="recognition__group">
              <div className="recognition__group-head" data-reveal>
                <h3 className="recognition__group-title">{group.title}</h3>
                <p className="recognition__group-text">{group.text}</p>
              </div>
              <ul className="badges">
                {items.map((d, i) => (
                  <li key={d.id} className="badge-card" data-reveal style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}>
                    <div className="badge-card__seal">
                      <picture>
                        <source type="image/webp" srcSet={`${base}logos/${d.logo.file}.webp`} />
                        <img
                          src={`${base}logos/${d.logo.file}.png`}
                          width={d.logo.width}
                          height={d.logo.height}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </picture>
                    </div>
                    <div className="badge-card__body">
                      {d.holder && <p className="badge-card__holder">{d.holder}</p>}
                      <h4 className="badge-card__name">{d.name[lang]}</h4>
                      {d.detail && <p className="badge-card__detail">{d.detail[lang]}</p>}
                      {d.years.length > 0 && (
                        <ul className="badge-card__years" aria-label={r.yearsLabel}>
                          {d.years.map((y) => (
                            <li key={y}>{y}</li>
                          ))}
                        </ul>
                      )}
                      {d.validUntil && (
                        <p className="badge-card__valid">
                          {r.validUntil} {formatDate(d.validUntil, lang)}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
