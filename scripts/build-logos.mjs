/**
 * Prepara os logótipos dos ativos a partir dos originais (fundo branco):
 * remove o fundo branco ("color to alpha") mantendo as cores originais
 * (azul e amarelo), aumenta 3× para ecrãs de alta resolução e recorta.
 * Uso: npm run logos
 *
 * Herdade do Regato, Restaurante O Lagar e Casas do Regato usam versões
 * VETORIAIS (SVG) redesenhadas a partir do original — ver assets/source/logos/vector/.
 * Este script só gera o raster do Hotel e copia os SVG para public/logos/.
 */
import sharp from 'sharp';
import path from 'node:path';
import { readdirSync, copyFileSync } from 'node:fs';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'assets/source/logos');
const OUT = path.join(ROOT, 'public/logos');
const SCALE = 3;
const CLEAN = 0.07; // limpa ruído de compressão no fundo

const LOGOS = [
  { key: 'hotel-rainha-d-amelia', file: 'hotel-rainha-d-amelia-original.png', crop: { left: 0, top: 0, width: 393, height: 98 } },
];

for (const l of LOGOS) {
  let img = sharp(path.join(SRC, l.file)).flatten({ background: '#ffffff' });
  if (l.crop) img = img.extract(l.crop);
  const { info } = await img.clone().toBuffer({ resolveWithObject: true });
  const W = info.width * SCALE;
  const H = info.height * SCALE;
  const rgb = await img.clone().resize(W, H, { kernel: 'lanczos3' }).removeAlpha().raw().toBuffer();

  const rgba = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2];
    // Opacidade mínima necessária para obter a cor sobre branco.
    const a0 = Math.max(255 - r, 255 - g, 255 - b) / 255;
    if (a0 <= 0) continue;
    const un = (c) => Math.max(0, Math.min(255, Math.round(255 - (255 - c) / a0)));
    const a = Math.max(0, Math.min(1, (a0 - CLEAN) / (1 - CLEAN)));
    rgba[i * 4] = un(r);
    rgba[i * 4 + 1] = un(g);
    rgba[i * 4 + 2] = un(b);
    rgba[i * 4 + 3] = Math.round(a * 255);
  }

  const out = sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).trim({ threshold: 2 });
  await out.clone().png({ compressionLevel: 9 }).toFile(path.join(OUT, `${l.key}.png`));
  await out.clone().webp({ quality: 92, alphaQuality: 95 }).toFile(path.join(OUT, `${l.key}.webp`));
  const meta = await sharp(path.join(OUT, `${l.key}.png`)).metadata();
  console.log(`✓ ${l.key} ${meta.width}×${meta.height}`);
}

// Logótipos vetoriais (nítidos em qualquer resolução)
const VEC = path.join(SRC, 'vector');
for (const f of readdirSync(VEC).filter((n) => n.endsWith('.svg'))) {
  copyFileSync(path.join(VEC, f), path.join(OUT, f));
  console.log(`✓ ${f} (vetorial)`);
}
