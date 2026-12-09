import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Build estático com caminhos relativos ('./'): o resultado em dist/ funciona
 * em qualquer alojamento (raiz de domínio ou subpasta) e pode ainda ser aberto
 * diretamente no browser. O pré-render (scripts/prerender.mjs) gera o HTML
 * completo de cada idioma: / (PT) e /en/ (EN).
 */
/** Em desenvolvimento, preenche os marcadores do index.html com os valores PT. */
const devHtml = (): Plugin => ({
  name: 'investel-dev-html',
  apply: 'serve',
  transformIndexHtml: (html) =>
    html
      .replaceAll('%HTML_LANG%', 'pt-PT')
      .replaceAll('%TITLE%', 'Investel | Investimento, Gestão e Desenvolvimento (dev)')
      .replace(/%[A-Z_]+%/g, (m) => (m === '%BASE%' ? '/' : '')),
});

export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react(), devHtml()],
  build: isSsrBuild
    ? { outDir: 'dist-ssr', emptyOutDir: true, copyPublicDir: false }
    : {
        outDir: 'dist',
        emptyOutDir: true,
        modulePreload: false,
        cssCodeSplit: false,
        assetsInlineLimit: 0,
        rollupOptions: {
          output: {
            // Script clássico (não-módulo) para funcionar também em file://
            format: 'iife',
            inlineDynamicImports: true,
            entryFileNames: 'assets/app-[hash].js',
            assetFileNames: 'assets/[name]-[hash][extname]',
          },
        },
      },
}));
