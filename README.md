# INVESTEL — Website institucional

Website one-page, bilingue (PT-PT / EN), da **INVESTEL – Investimentos Hoteleiros, Lda.**
Destino: `https://investel.pt`.

```
Investimento · Gestão · Desenvolvimento
```

## Ver o site já

- **Sem instalar nada:** abra `dist/index.html` no browser (versão PT) ou `dist/en/index.html` (EN).
  O build usa caminhos relativos e funciona por duplo clique.
- **Com servidor local:** `npm install` e depois `npm run preview` → http://localhost:4173

## Comandos

| Comando | O que faz |
|---|---|
| `npm install` | Instala dependências (Node 20+) |
| `npm run dev` | Servidor de desenvolvimento com recarregamento |
| `npm run images` | Regenera as imagens otimizadas a partir de `assets/source/` |
| `npm run logos` | Regenera os logótipos (cores originais, fundo transparente) a partir de `assets/source/logos/` |
| `npm run build` | Verificação de tipos + build + pré-render PT/EN → `dist/` |
| `npm run preview` | Serve `dist/` localmente |

## Estrutura

```
assets/source/          Originais (cópias) das fotografias usadas — nunca editados
docs/                   Auditoria, direção criativa, pendentes
public/                 Favicon, manifest, imagens geradas (images/)
scripts/
  build-images.mjs      Recortes + AVIF/WebP/JPEG responsivos + manifesto tipado
  prerender.mjs         HTML estático PT (/) e EN (/en/), SEO, JSON-LD, sitemap, robots
src/
  content/
    i18n.ts             TODOS os textos PT e EN
    portfolio.ts        Ativos e operações (acrescentar novos aqui)
    site.ts             Dados institucionais (NIPC, morada, e-mail, LinkedIn)
    legal.ts            Política de Privacidade, Cookies e Termos (PT/EN)
  consent.ts            Consentimento de cookies (hasConsent / evento investel:consent)
  components/           Header, secções, contacto, rodapé, políticas
  styles/global.css     Sistema visual completo (tokens no topo)
dist/                   Site final, pronto a publicar em qualquer alojamento estático
```

## Tarefas comuns

**Alterar um texto** → `src/content/i18n.ts` (PT e EN lado a lado), depois `npm run build`.

**Acrescentar um negócio ao portefólio**
1. Copiar a fotografia para `assets/source/`
2. Acrescentar uma entrada em `IMAGES` (`scripts/build-images.mjs`) e correr `npm run images`
3. Acrescentar um objeto em `src/content/portfolio.ts` (nome, setor, localização, descrição PT/EN, imagem, URL)
4. `npm run build` — o layout alterna automaticamente e a numeração (01/05…) atualiza-se.

Sem fotografia, use `image: null` — aparece um painel tipográfico verde.

**Definir o e-mail institucional / LinkedIn** → `src/content/site.ts`. Campos a `null` não aparecem no site.

**Ativar o formulário** → ver `docs/PENDENTES.md` (secção Formulário).

## Publicação

`dist/` é um site estático completo (HTML pré-renderizado, sem servidor). Pode ser publicado em
qualquer alojamento estático ou servidor web. Garantir apenas:
- HTTPS ativo no domínio `investel.pt`;
- que `/en/` serve `en/index.html` (comportamento por omissão de qualquer servidor estático);
- que `sitemap.xml`, `robots.txt` e `og-image.jpg` ficam na raiz.

URLs canónicos, `hreflang` e Open Graph já apontam para `https://investel.pt/` e `https://investel.pt/en/`
(alterar em `src/content/site.ts → domain` se necessário).

## Qualidade (medido localmente, Lighthouse 12)

| | Performance | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Móvel (PT) | 94 | 100 | 100 | 100 |
| Móvel (EN) | 95 | 100 | 100 | 100 |
| Desktop (PT) | 100 | 100 | 100 | 100 |

CLS 0 em móvel · banner de consentimento RGPD · sem cookies de terceiros · tipos de letra alojados localmente.
