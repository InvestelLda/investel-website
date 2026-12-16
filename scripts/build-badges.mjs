/**
 * Selos das distinções (secção Reconhecimento e Distinções).
 *
 *   node scripts/build-badges.mjs
 *
 * Lê os originais em assets/source/logos/distincoes/ e escreve
 * public/logos/<nome>.png e .webp com 176 px de altura (2× os 88 px de
 * apresentação). Remove apenas o fundo branco exterior (ligado às margens da
 * imagem), mantendo as cores e os brancos interiores do selo oficial, e
 * suaviza o contorno para assentar sobre o fundo marfim do site.
 * Não altera os outros logótipos (esses são gerados por build-logos.mjs).
 */
import sharp from 'sharp';
import path from 'node:path';
import { mkdirSync } from 'node:fs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'assets/source/logos/distincoes');
const OUT = path.join(ROOT, 'public/logos');
mkdirSync(OUT, { recursive: true });

const BADGES = [
  { key: 'pme-excelencia', file: 'pme-excelencia.png' },
  { key: 'pme-lider', file: 'pme-lider.png' },
  { key: 'esg-engaged', file: 'esg-engaged-turismo-de-portugal.png' },
  { key: 'igualdade-salarial', file: 'igualdade-salarial-2024.png' },
  { key: 'eficiencia-energetica', file: 'eficiencia-energetica-ahresp-erse.png' },
  { key: 'wedding-awards', file: 'wedding-awards-casamentos-pt.jpg' },
  { key: 'utilidade-turistica', file: 'utilidade-turistica.png' },
];
const BADGE_H = 176;
const WHITE = 232; // um píxel é "fundo" se todos os canais forem ≥ este valor
const EDGE = 170; // contorno: píxeis claros junto ao fundo ganham transparência parcial

async function removeOuterWhite(file) {
  const { data, info } = await sharp(file)
    .flatten({ background: '#ffffff' })
    .trim({ threshold: 8 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const rgba = Buffer.alloc(W * H * 4);
  const bg = new Uint8Array(W * H);
  const light = (i, t) => data[i * 3] >= t && data[i * 3 + 1] >= t && data[i * 3 + 2] >= t;

  // Preenchimento a partir das margens: só o branco ligado ao exterior é fundo.
  const stack = [];
  for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
  while (stack.length) {
    const i = stack.pop();
    if (bg[i] || !light(i, WHITE)) continue;
    bg[i] = 1;
    const x = i % W, y = (i / W) | 0;
    if (x > 0) stack.push(i - 1);
    if (x < W - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - W);
    if (y < H - 1) stack.push(i + W);
  }

  for (let i = 0; i < W * H; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    let a = 255, R = r, G = g, B = b;
    if (bg[i]) a = 0;
    else if (light(i, EDGE)) {
      const x = i % W, y = (i / W) | 0;
      const nearBg = (x > 0 && bg[i - 1]) || (x < W - 1 && bg[i + 1]) || (y > 0 && bg[i - W]) || (y < H - 1 && bg[i + W]);
      if (nearBg) {
        // "Color to alpha": opacidade mínima para obter a cor sobre branco.
        const a0 = Math.max(255 - r, 255 - g, 255 - b) / 255;
        if (a0 <= 0) a = 0;
        else {
          const un = (c) => Math.max(0, Math.min(255, Math.round(255 - (255 - c) / a0)));
          R = un(r); G = un(g); B = un(b); a = Math.round(a0 * 255);
        }
      }
    }
    rgba[i * 4] = R; rgba[i * 4 + 1] = G; rgba[i * 4 + 2] = B; rgba[i * 4 + 3] = a;
  }
  return sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
}

for (const b of BADGES) {
  const clean = await removeOuterWhite(path.join(SRC, b.file));
  const img = sharp(clean).resize({ height: BADGE_H, kernel: 'lanczos3' });
  await img.clone().png({ compressionLevel: 9 }).toFile(path.join(OUT, `${b.key}.png`));
  await img.clone().webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(OUT, `${b.key}.webp`));
  const meta = await sharp(path.join(OUT, `${b.key}.png`)).metadata();
  console.log(`✓ ${b.key} ${meta.width}×${meta.height} (distinção, fundo transparente)`);
}
