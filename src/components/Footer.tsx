import { useEffect, useRef } from 'react';
import { useSite } from '../context';
import { site } from '../content/site';
import { legal, LEGAL_UPDATED, type LegalDoc } from '../content/legal';
import { Wordmark } from './Wordmark';
import { ArrowOut } from './Sections';
import { EuEmblem } from './EuEmblem';

const LRE_URL = 'https://www.livroreclamacoes.pt/';

export function Footer() {
  const { t, lang, base, openLegal, openCookieSettings } = useSite();
  const year = new Date().getFullYear();
  const other = lang === 'pt' ? 'en' : 'pt';

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Wordmark className="wordmark--lg" />
            <p className="footer__legalname">{site.legal.name}</p>
            <p className="footer__tagline">{t.footer.tagline}</p>
            <p className="footer__country">{t.footer.country}</p>
          </div>

          <nav className="footer__col" aria-label={t.nav.label}>
            <ul>
              {t.nav.items.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.id}`}>{i.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__heading">{t.footer.legalHeading}</h2>
            <ul>
              <li>
                <button type="button" className="inline-link" onClick={() => openLegal('privacy')}>
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button type="button" className="inline-link" onClick={() => openLegal('cookies')}>
                  {t.footer.cookies}
                </button>
              </li>
              <li>
                <button type="button" className="inline-link" onClick={() => openLegal('terms')}>
                  {t.footer.terms}
                </button>
              </li>
              <li>
                <button type="button" className="inline-link" onClick={openCookieSettings}>
                  {t.footer.manageCookies}
                </button>
              </li>
            </ul>
            <a className="lre" href={LRE_URL} target="_blank" rel="noopener noreferrer">
              <span className="lre__book" aria-hidden="true" />
              <span>{t.footer.complaints}</span>
              <ArrowOut />
            </a>
            <p className="footer__ral">
              {t.footer.disputes}:{' '}
              <a href={site.ral.url} target="_blank" rel="noopener noreferrer">
                {site.ral.name}
              </a>
            </p>
          </div>
        </div>

        {site.euFunding.enabled && (
          <div className="eu">
            <div className="eu__lockup">
              <EuEmblem height={44} label={lang === 'pt' ? 'Emblema da União Europeia' : 'Emblem of the European Union'} />
              <p className="eu__statement">
                {t.footer.euStatement}
                <span>NextGenerationEU</span>
              </p>
            </div>
            <div className="eu__body">
              <p className="eu__programme">{t.footer.euProgramme}</p>
              <p className="eu__text">{t.footer.euText}</p>
              {site.euFunding.projects.length > 0 && (
                <ul className="eu__projects">
                  {site.euFunding.projects.map((pr) => (
                    <li key={pr.name.pt}>
                      <strong>{pr.name[lang]}</strong>
                      {pr.summary && <> — {pr.summary[lang]}</>}
                    </li>
                  ))}
                </ul>
              )}
              <a className="eu__link" href={site.euFunding.transparencyUrl} target="_blank" rel="noopener noreferrer">
                {t.footer.euLink}
                <ArrowOut />
              </a>
            </div>
          </div>
        )}

        <div className="footer__company">
          <h2 className="footer__heading">{t.footer.legalInfo}</h2>
          <p>
            <strong>{site.legal.name}</strong> · {site.legal.type[lang]} · {t.footer.seat}: {site.legal.seat}. {t.footer.registryPrefix}{' '}
            {site.legal.registry[lang]} {t.footer.registryNumber} {site.legal.nipc}
            {site.legal.capital && (
              <>
                {' '}· {t.footer.capital}: {site.legal.capital}
              </>
            )}
            .
          </p>
        </div>

        <div className="footer__bottom">
          <p className="footer__legal">
            © {year} {site.legal.name}
            {site.legal.nipc && (
              <>
                <span className="dot" aria-hidden="true">·</span>
                {t.footer.nipc} {site.legal.nipc}
              </>
            )}
            <span className="dot" aria-hidden="true">·</span>
            {t.footer.rights}
          </p>
          <ul className="footer__links">
            <li className="footer__lang">
              <span aria-current="true">{lang.toUpperCase()}</span>
              <span aria-hidden="true">/</span>
              <a
                href={lang === 'pt' ? `${base}en/` : base}
                hrefLang={other === 'pt' ? 'pt-PT' : 'en'}
                lang={other === 'pt' ? 'pt-PT' : 'en'}
                aria-label={`${other.toUpperCase()} — ${t.nav.langSwitchTo}`}
              >
                {other.toUpperCase()}
              </a>
            </li>
            <li>
              <a href="#top">{t.footer.backToTop} ↑</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function LegalDialog({ doc, onClose }: { doc: LegalDoc | null; onClose: () => void }) {
  const { t, lang } = useSite();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (doc && !d.open) d.showModal();
    if (!doc && d.open) d.close();
    if (doc) d.scrollTop = 0;
  }, [doc]);

  const data = doc ? legal[lang][doc] : null;
  const a = site.contact.address;
  const fill = (s: string) =>
    s
      .replaceAll('{company}', site.legal.name)
      .replaceAll('{nipc}', site.legal.nipc ?? '—')
      .replaceAll('{address}', a ? `${a.street}, ${a.postalCode} ${a.locality}, ${a.country}` : '—')
      .replaceAll('{email}', site.contact.email ?? t.legal.emailFallback)
      .replaceAll('{type}', site.legal.type[lang].toLowerCase())
      .replaceAll('{registry}', site.legal.registry[lang])
      .replaceAll('{capital}', site.legal.capital ? (lang === 'pt' ? `, com o capital social de ${site.legal.capital}` : `, with a share capital of ${site.legal.capital}`) : '')
      .replaceAll('{ral}', site.ral.name)
      .replaceAll('{ralUrl}', site.ral.url.replace(/^https?:\/\//, ''));
  const updated = new Date(LEGAL_UPDATED).toLocaleDateString(lang === 'pt' ? 'pt-PT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <dialog
      ref={ref}
      className="legal"
      aria-labelledby="legal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {data && (
        <div className="legal__inner">
          <div className="legal__head">
            <div>
              <h2 id="legal-title">{data.title}</h2>
              <p className="legal__updated">
                {data.updatedLabel}: {updated}
              </p>
            </div>
            <button type="button" className="legal__close" onClick={onClose} aria-label={t.legal.close}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {data.intro && <p className="legal__intro">{fill(data.intro)}</p>}
          {data.sections.map((s) => (
            <section key={s.h}>
              <h3>{s.h}</h3>
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{fill(li)}</li>
                  ))}
                </ul>
              )}
              {s.table && (
                <div className="legal__table">
                  <table>
                    <thead>
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} scope="col">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((c, i) => (
                            <td key={i}>{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.p?.map((para) => (
                <p key={para}>{fill(para)}</p>
              ))}
            </section>
          ))}
        </div>
      )}
    </dialog>
  );
}
