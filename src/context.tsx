import { createContext, useContext } from 'react';
import { content, type Dict, type Lang } from './content/i18n';
import type { LegalDoc } from './content/legal';

interface Ctx {
  lang: Lang;
  t: Dict;
  /** Prefixo relativo até à raiz do site ('./' em PT, '../' em EN). */
  base: string;
  openLegal: (doc: LegalDoc) => void;
  openCookieSettings: () => void;
}

export const SiteContext = createContext<Ctx>({
  lang: 'pt',
  t: content.pt,
  base: './',
  openLegal: () => {},
  openCookieSettings: () => {},
});

export const useSite = () => useContext(SiteContext);
export const useBase = () => useContext(SiteContext).base;
