/**
 * Pré-render estático: gera dist/index.html (PT) e dist/en/index.html (EN)
 * com o HTML completo de cada idioma, metadados SEO, hreflang, JSON-LD,
 * sitemap.xml e robots.txt. Depois de correr, dist/ é um site 100% estático.
 */
import { readFile, writeFile, mkdir, rm, copyFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');

const ssr = await import(pathToFileURL(path.join(ROOT, 'dist-ssr/entry-server.js')).href);
const { render, content, site, images } = ssr;
const template = await readFile(path.join(DIST, 'index.html'), 'utf8');

const URLS = { pt: `${site.domain}/`, en: `${site.domain}/en/` };

function srcset(key, ext, base) {
  return images[key].widths.map((w) => `${base}images/${key}-${w}.${ext} ${w}w`).join(', ');
}

function jsonLd(lang) {
  const t = content[lang];
  const a = site.contact.address;
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.domain}/#organization`,
    name: 'Investel',
    legalName: site.legal.name,
    url: URLS[lang],
    logo: `${site.domain}/apple-touch-icon.png`,
    image: `${site.domain}/og-image.jpg`,
    description: t.meta.description,
    slogan: t.footer.tagline,
    ...(site.legal.nipc ? { taxID: site.legal.nipc.replace(/\s/g, ''), vatID: `PT${site.legal.nipc.replace(/\s/g, '')}` } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(a
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: a.street,
            postalCode: a.postalCode,
            addressLocality: a.locality,
            addressCountry: 'PT',
          },
        }
      : {}),
    areaServed: 'PT',
    ...(site.contact.linkedin ? { sameAs: [site.contact.linkedin] } : {}),
  };
  const web = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Investel',
    url: URLS[lang],
    inLanguage: t.htmlLang,
    publisher: { '@id': `${site.domain}/#organization` },
  };
  return [org, web].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n    ');
}

function page(lang) {
  const t = content[lang];
  const other = lang === 'pt' ? 'en' : 'pt';
  const base = lang === 'en' ? '../' : './';
  const preload = [
    `<link rel="preload" as="image" type="image/avif" imagesrcset="${srcset('heroMobile', 'avif', base)}" imagesizes="100vw" media="(max-width: 1100px) and (orientation: portrait)" fetchpriority="high" />`,
    `<link rel="preload" as="image" type="image/avif" imagesrcset="${srcset('hero', 'avif', base)}" imagesizes="100vw" media="(min-width: 1101px), (orientation: landscape)" fetchpriority="high" />`,
  ].join('\n    ');

  let html = template
    .replaceAll('%HTML_LANG%', t.htmlLang)
    .replaceAll('%TITLE%', t.meta.title)
    .replaceAll('%DESCRIPTION%', t.meta.description)
    .replaceAll('%CANONICAL%', URLS[lang])
    .replaceAll('%URL_PT%', URLS.pt)
    .replaceAll('%URL_EN%', URLS.en)
    .replaceAll('%OG_LOCALE%', t.ogLocale)
    .replaceAll('%OG_LOCALE_ALT%', content[other].ogLocale)
    .replaceAll('%DOMAIN%', site.domain)
    .replaceAll('%BASE%', base)
    .replace('%PRELOAD%', preload)
    .replace('%JSONLD%', jsonLd(lang))
    .replace('<!--app-->', render(lang));

  // Script clássico com defer (funciona por http(s) e por file://) e sem crossorigin.
  html = html
    .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, '<script defer src="$1"></script>')
    .replace(/ crossorigin(?=[ >])/g, '');

  if (lang === 'en') html = html.replaceAll('"./assets/', '"../assets/');
  return html;
}

await writeFile(path.join(DIST, 'index.html'), page('pt'));
await mkdir(path.join(DIST, 'en'), { recursive: true });
await writeFile(path.join(DIST, 'en/index.html'), page('en'));

// Open Graph: a imagem base já vem tratada do pipeline de imagens.
await copyFile(path.join(DIST, 'images/og-base.jpg'), path.join(DIST, 'og-image.jpg'));

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['pt', 'en']
  .map(
    (l) => `  <url>
    <loc>${URLS[l]}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="pt-PT" href="${URLS.pt}" />
    <xhtml:link rel="alternate" hreflang="en" href="${URLS.en}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${URLS.pt}" />
  </url>`,
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(DIST, 'sitemap.xml'), sitemap);
await writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);

await rm(path.join(ROOT, 'dist-ssr'), { recursive: true, force: true });
console.log('✓ Pré-render concluído: dist/index.html (PT), dist/en/index.html (EN), sitemap.xml, robots.txt');
