import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { Lang } from './content/i18n';

export { content } from './content/i18n';
export { site } from './content/site';
export { images } from './generated/images';

export function render(lang: Lang) {
  return renderToString(<App lang={lang} />);
}
