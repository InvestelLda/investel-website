import { useEffect, useRef, useState } from 'react';
import { useSite } from '../context';
import { readConsent, saveConsent } from '../consent';

/**
 * Banner de consentimento. Aceitar e Rejeitar têm o mesmo destaque
 * (orientações CNPD/EDPB). Reabre-se pelo link "Gerir cookies".
 */
export function CookieBanner({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, openLegal } = useSite();
  const c = t.cookies;
  const [customize, setCustomize] = useState(false);
  const [prefs, setPrefs] = useState({ preferences: false, analytics: false });
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const current = readConsent();
    setPrefs({ preferences: !!current?.preferences, analytics: !!current?.analytics });
    // Ao reabrir manualmente, mostrar logo as categorias.
    setCustomize(!!current);
    panelRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const finish = (choice: { preferences: boolean; analytics: boolean }) => {
    saveConsent(choice);
    onClose();
  };

  return (
    <div className="cookie" role="region" aria-labelledby="cookie-title">
      <div className="cookie__panel" ref={panelRef} tabIndex={-1}>
        <h2 id="cookie-title" className="cookie__title">
          {c.title}
        </h2>
        <p className="cookie__text">
          {c.text}{' '}
          <button type="button" className="inline-link" onClick={() => openLegal('cookies')}>
            {c.policy}
          </button>
          .
        </p>

        {customize && (
          <fieldset className="cookie__cats">
            <legend className="sr-only">{c.customize}</legend>
            {c.categories.map((cat) => {
              const fixed = cat.id === 'necessary';
              const id = `ck-${cat.id}`;
              const checked = fixed ? true : prefs[cat.id as 'preferences' | 'analytics'];
              return (
                <div key={cat.id} className="cookie__cat">
                  <div>
                    <label htmlFor={id} className="cookie__cat-title">
                      {cat.title}
                    </label>
                    <p className="cookie__cat-text">{cat.text}</p>
                  </div>
                  {fixed ? (
                    <span className="cookie__always">{c.always}</span>
                  ) : (
                    <input
                      id={id}
                      type="checkbox"
                      role="switch"
                      className="switch"
                      checked={checked}
                      onChange={(e) => setPrefs((p) => ({ ...p, [cat.id]: e.target.checked }))}
                    />
                  )}
                </div>
              );
            })}
          </fieldset>
        )}

        <div className="cookie__actions">
          <button type="button" className="btn btn--dark" onClick={() => finish({ preferences: false, analytics: false })}>
            {c.reject}
          </button>
          {customize ? (
            <button type="button" className="btn btn--outline" onClick={() => finish(prefs)}>
              {c.save}
            </button>
          ) : (
            <button type="button" className="btn btn--outline" onClick={() => setCustomize(true)}>
              {c.customize}
            </button>
          )}
          <button type="button" className="btn btn--dark" onClick={() => finish({ preferences: true, analytics: true })}>
            {c.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
