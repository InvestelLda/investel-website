/**
 * Gestão de consentimento de cookies (RGPD / Lei 41/2004).
 *
 * A escolha fica guardada em localStorage ("investel-consent") durante 12 meses.
 * Qualquer script opcional futuro (ex.: estatística) deve ser carregado apenas
 * depois de verificar hasConsent('analytics') ou ao ouvir o evento
 * "investel:consent" disparado em window.
 */
import { POLICY_VERSION } from './content/legal';

export type ConsentCategory = 'necessary' | 'preferences' | 'analytics';
export interface ConsentState {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  date: string;
  version: string;
}

const KEY = 'investel-consent';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export function readConsent(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const c = JSON.parse(raw) as ConsentState;
    // Pede novo consentimento se expirou ou se a política mudou de versão.
    if (c.version !== POLICY_VERSION || Date.now() - Date.parse(c.date) > MAX_AGE_MS) return null;
    return c;
  } catch {
    return null;
  }
}

export function saveConsent(choice: { preferences: boolean; analytics: boolean }): ConsentState {
  const state: ConsentState = { necessary: true, ...choice, date: new Date().toISOString(), version: POLICY_VERSION };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* armazenamento indisponível (modo privado, etc.) — a escolha vale para esta visita */
  }
  window.dispatchEvent(new CustomEvent('investel:consent', { detail: state }));
  return state;
}

export function hasConsent(cat: ConsentCategory): boolean {
  if (cat === 'necessary') return true;
  return !!readConsent()?.[cat];
}
