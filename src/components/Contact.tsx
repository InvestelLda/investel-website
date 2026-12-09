import { useState } from 'react';
import { useSite } from '../context';
import { site } from '../content/site';
import { Eyebrow, Arrow, ArrowOut } from './Sections';
import { POLICY_VERSION } from '../content/legal';
import { Wordmark } from './Wordmark';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'mailto' | 'unconfigured';
type Field = 'name' | 'email' | 'message' | 'consent';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { t, lang, base, openLegal } = useSite();
  const f = t.contact.form;
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const v = (k: string) => String(data.get(k) ?? '').trim();

    // Honeypot anti-spam: campo invisível que só os robôs preenchem.
    if (v('website')) return;

    const next: Partial<Record<Field, string>> = {};
    if (!v('name')) next.name = f.required;
    if (!v('email')) next.email = f.required;
    else if (!EMAIL_RE.test(v('email'))) next.email = f.invalidEmail;
    if (!v('message')) next.message = f.required;
    if (!data.get('consent')) next.consent = f.consentRequired;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }

    const payload = {
      name: v('name'),
      email: v('email'),
      company: v('company'),
      subject: v('subject'),
      message: v('message'),
      language: lang,
      consent: true,
      consentAt: new Date().toISOString(),
      privacyPolicyVersion: POLICY_VERSION,
      _subject: `[investel.pt] ${v('subject')} — ${v('name')}`,
      ...(site.contactAccessKey ? { access_key: site.contactAccessKey } : {}),
    };

    if (site.contactEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(site.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('success');
        form.reset();
      } catch {
        setStatus('error');
      }
      return;
    }

    if (site.contact.email) {
      const body = `${payload.message}\n\n— ${payload.name}${payload.company ? `, ${payload.company}` : ''}\n${payload.email}`;
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('unconfigured');
  }

  const err = (k: Field) =>
    errors[k] ? (
      <span className="field__error" id={`${k}-error`}>
        {errors[k]}
      </span>
    ) : null;
  const describedBy = (k: Field) => (errors[k] ? `${k}-error` : undefined);

  const statusMsg: Partial<Record<Status, string>> = {
    success: f.success,
    error: f.error,
    mailto: f.mailtoFallback,
    unconfigured: f.notConfigured,
  };

  const { linkedin } = site.contact;
  const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`;

  return (
    <section className="section contact" id="contactos" aria-labelledby="contactos-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Eyebrow n="05">{t.contact.eyebrow}</Eyebrow>
          <h2 id="contactos-title" className="display display--xl" data-reveal>
            {t.contact.title}
          </h2>
          <p className="contact__lead" data-reveal>
            {t.contact.lead}
          </p>

          <dl className="contact__details" data-reveal>
            <div>
              <dt>{t.contact.entityLabel}</dt>
              <dd>
                {site.legal.name}
                {site.legal.nipc && <span className="contact__nipc">NIPC {site.legal.nipc}</span>}
              </dd>
            </div>
            {linkedin && (
              <div>
                <dt>{t.contact.linkedinLabel}</dt>
                <dd>
                  <a href={linkedin} target="_blank" rel="noopener noreferrer">
                    INVESTEL <ArrowOut />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        <form className="form" noValidate onSubmit={onSubmit} data-reveal style={{ '--d': '.1s' } as React.CSSProperties}>
          <div className="form__row form__row--2">
            <div className={`field${errors.name ? ' has-error' : ''}`}>
              <label htmlFor="f-name">{f.name}</label>
              <input id="f-name" name="name" type="text" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={describedBy('name')} />
              {err('name')}
            </div>
            <div className={`field${errors.email ? ' has-error' : ''}`}>
              <label htmlFor="f-email">{f.email}</label>
              <input id="f-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={describedBy('email')} />
              {err('email')}
            </div>
          </div>
          <div className="form__row form__row--2">
            <div className="field">
              <label htmlFor="f-company">
                {f.company} <span className="field__opt">({f.optional})</span>
              </label>
              <input id="f-company" name="company" type="text" autoComplete="organization" />
            </div>
            <div className="field field--select">
              <label htmlFor="f-subject">{f.subject}</label>
              <select id="f-subject" name="subject" defaultValue={f.subjects[0]}>
                {f.subjects.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
          <div className={`field${errors.message ? ' has-error' : ''}`}>
            <label htmlFor="f-message">{f.message}</label>
            <textarea id="f-message" name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby={describedBy('message')} />
            {err('message')}
          </div>

          <div className="hp" aria-hidden="true">
            <label htmlFor="f-website">Website</label>
            <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className={`check${errors.consent ? ' has-error' : ''}`}>
            <input id="f-consent" name="consent" type="checkbox" aria-invalid={!!errors.consent} aria-describedby={describedBy('consent')} />
            <label htmlFor="f-consent">
              {f.consent}{' '}
              <button type="button" className="inline-link" onClick={() => openLegal('privacy')}>
                {f.consentLink}
              </button>
              .
            </label>
            {err('consent')}
          </div>

          <div className="form__foot">
            <button className="btn btn--dark" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? f.sending : f.submit}
              <Arrow />
            </button>
            <p className={`form__status form__status--${status}`} role="status" aria-live="polite">
              {statusMsg[status] ?? ''}
            </p>
          </div>
        </form>

        <div className="directory" aria-labelledby="directory-title">
          <h3 id="directory-title" className="directory__title" data-reveal>
            {t.contact.directoryTitle}
          </h3>
          <ul className="directory__list">
            {site.directory.map((d, i) => (
              <li key={d.id} className="directory__item" data-reveal style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
                <div className="directory__logo">
                  {d.logo ? (
                    <picture>
                      {!d.logo.svg && <source type="image/webp" srcSet={`${base}logos/${d.logo.file}.webp`} />}
                      <img
                        src={`${base}logos/${d.logo.file}.${d.logo.svg ? 'svg' : 'png'}`}
                        width={d.logo.width}
                        height={d.logo.height}
                        alt={`${lang === 'pt' ? 'Logótipo' : 'Logo'} ${d.name}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  ) : (
                    <Wordmark />
                  )}
                </div>
                <p className="directory__role">{d.role[lang]}</p>
                <h4 className="directory__name">{d.name}</h4>
                <address className="directory__address">
                  {d.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                {d.registrations.length > 0 && (
                  <p className="directory__reg">
                    {d.registrations.map((r) => r[lang]).join(' · ')}
                  </p>
                )}
                <ul className="directory__lines">
                  {d.phone && (
                    <li>
                      <a href={tel(d.phone)}>{d.phone}</a>
                      <small>{t.contact.phoneNote}</small>
                    </li>
                  )}
                  {d.email && (
                    <li>
                      <a href={`mailto:${d.email}`}>{d.email}</a>
                    </li>
                  )}
                  {d.url && (
                    <li>
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className="directory__web">
                        {d.url.replace(/^https?:\/\/(www\.)?/, '')}
                        <span className="sr-only"> {t.portfolio.external}</span>
                        <ArrowOut />
                      </a>
                    </li>
                  )}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
