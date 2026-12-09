import fs from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';

const NAVY = '#0F3556';
const YELLOW = '#EDC123';
const font = opentype.parse(fs.readFileSync('node_modules/@fontsource/varela-round/files/varela-round-latin-400-normal.woff').buffer.slice(0));
const navyD = fs.readFileSync('navy.d', 'utf8');
const yelD = fs.readFileSync('yel.d', 'utf8');
const CW = 980, CH = 940; // caixa do conjunto de flores (unidades do traçado)

// Texto convertido em contorno, com largura exata `w`, topo em y (alinhado pela altura das maiúsculas/ascendentes reais)
// Layout manual (glifo a glifo + kerning) — evita o "ccmp" que o opentype.js não suporta nesta fonte
function layout(str, x, y, size) {
  const path = new opentype.Path();
  const scale = size / font.unitsPerEm;
  let cx = x;
  const glyphs = [...str].map((c) => font.charToGlyph(c));
  glyphs.forEach((g, i) => {
    path.extend(g.getPath(cx, y, size));
    cx += g.advanceWidth * scale;
    if (glyphs[i + 1]) cx += font.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  return path;
}
// Serializador próprio com separadores explícitos (o toPathData do opentype.js junta números)
function toD(p) {
  const f = (n) => (Math.round(n * 100) / 100).toString();
  return p.commands
    .map((c) => {
      if (c.type === 'M' || c.type === 'L') return `${c.type}${f(c.x)} ${f(c.y)}`;
      if (c.type === 'Q') return `Q${f(c.x1)} ${f(c.y1)} ${f(c.x)} ${f(c.y)}`;
      if (c.type === 'C') return `C${f(c.x1)} ${f(c.y1)} ${f(c.x2)} ${f(c.y2)} ${f(c.x)} ${f(c.y)}`;
      return 'Z';
    })
    .join('');
}
function textPath(str, x, y, w) {
  const p0 = layout(str, 0, 0, 100);
  const bb = p0.getBoundingBox();
  const s = w / (bb.x2 - bb.x1);
  const size = 100 * s;
  const p = layout(str, x - bb.x1 * s, y - bb.y1 * s, size);
  const b = p.getBoundingBox();
  return { d: toD(p), h: b.y2 - b.y1, bottom: b.y2 };
}
function cluster(x, y, scale) {
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale.toFixed(4)})"><path d="${yelD}" fill="${YELLOW}"/><path d="${navyD}" fill="${NAVY}"/></g>`;
}
// Bloco: flores em cima, duas linhas de texto por baixo. Devolve {svg, w, h}
function block({ textW, clusterRatio, clusterOffset, line1, line2, gap1, gap2, line1Ratio = 1 }) {
  const cw = textW * clusterRatio;
  const s = cw / CW;
  const ch = CH * s;
  let out = cluster(clusterOffset * textW, 0, s);
  const t1 = textPath(line1, (textW - textW * line1Ratio) / 2, ch + gap1, textW * line1Ratio);
  const t2 = textPath(line2, 0, ch + gap1 + t1.h + gap2, textW);
  out += `<path d="${t1.d}" fill="${NAVY}"/><path d="${t2.d}" fill="${NAVY}"/>`;
  return { svg: out, w: textW, h: t2.bottom };
}
const wrap = (inner, w, h, pad = 6) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${(w + 2 * pad).toFixed(0)}" height="${(h + 2 * pad).toFixed(0)}" viewBox="${-pad} ${-pad} ${(w + 2 * pad).toFixed(1)} ${(h + 2 * pad).toFixed(1)}">${inner}</svg>`;

// Proporções medidas no logótipo original
const herdade = block({ textW: 1120, clusterRatio: 0.70, clusterOffset: 0.075, line1: 'Herdade do', line2: 'REGATO', gap1: 40, gap2: 34 });
const lagar = block({ textW: 540, clusterRatio: 0.85, clusterOffset: 0.075, line1: 'Restaurante', line2: 'O LAGAR', gap1: 26, gap2: 18 });
const casas = block({ textW: 540, clusterRatio: 0.85, clusterOffset: 0.075, line1: 'Casas do', line2: 'REGATO', gap1: 26, gap2: 18, line1Ratio: 0.92 });

fs.mkdirSync('out', { recursive: true });
const files = {
  'herdade-do-regato': wrap(herdade.svg, herdade.w, herdade.h),
  'restaurante-o-lagar': wrap(lagar.svg, lagar.w, lagar.h),
  'casas-do-regato': wrap(casas.svg, casas.w, casas.h),
};
// Conjunto: Herdade à esquerda, O Lagar e Casas empilhados à direita (como no original)
const gapX = 190, gapY = 120;
const rightH = lagar.h + gapY + casas.h;
const scaleR = Math.min(1, (herdade.h) / rightH);
const conj = `<g>${herdade.svg}</g>` +
  `<g transform="translate(${herdade.w + gapX} 0) scale(${scaleR.toFixed(4)})">${lagar.svg}<g transform="translate(0 ${lagar.h + gapY})">${casas.svg}</g></g>`;
files['herdade-do-regato-conjunto'] = wrap(conj, herdade.w + gapX + lagar.w * scaleR, Math.max(herdade.h, rightH * scaleR));

for (const [k, svg] of Object.entries(files)) {
  fs.writeFileSync(`out/${k}.svg`, svg);
  const m = await sharp(Buffer.from(svg), { density: 72 }).metadata();
  console.log(k, m.width, m.height, (svg.length / 1024).toFixed(1) + 'KB');
}
