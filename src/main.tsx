import { hydrateRoot, createRoot } from 'react-dom/client';
import { App } from './App';
import type { Lang } from './content/i18n';
import './styles/fonts';
import './styles/global.css';

const lang: Lang = document.documentElement.lang.startsWith('en') ? 'en' : 'pt';
const root = document.getElementById('root')!;

if (root.hasChildNodes()) hydrateRoot(root, <App lang={lang} />);
else createRoot(root).render(<App lang={lang} />);
