/**
 * Pipeline de imagens da Investel.
 *
 * Lê os originais em assets/source/ (cópias — os ficheiros originais de outros
 * projetos nunca são alterados), aplica recortes editoriais e gera versões
 * responsivas AVIF / WebP / JPEG em public/images/, além de um manifesto
 * tipado em src/generated/images.ts (dimensões, larguras e placeholder).
 *
 * Para adicionar ou substituir uma fotografia:
 *   1. Copie o original para assets/source/
 *   2. Acrescente uma entrada em IMAGES abaixo
 *   3. npm run images
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'assets/source');
const OUT = path.join(ROOT, 'public/images');
const MANIFEST = path.join(ROOT, 'src/generated/images.ts');

/** @type {Array<{key:string,file:string,crop?:{left:number,top:number,width:number,height:number},widths:number[],quality?:number}>} */
const IMAGES = [
  // Hero — entrada da Herdade do Regato ao crepúsculo, enquadrada por sobreiros.
  { key: 'hero', file: 'herdade-entrada-crepusculo.jpg', widths: [960, 1440, 1920] },
  // Recorte vertical do hero para ecrãs móveis (centrado no sobreiro central).
  { key: 'heroMobile', file: 'herdade-entrada-crepusculo.jpg', crop: { left: 520, top: 0, width: 660, height: 940 }, widths: [480, 660] },
  // O Grupo — sala d'O Lagar: granito, madeira e fotografias da apanha da azeitona (recorte 4:5).
  { key: 'group', file: 'o-lagar-sala-vertical.webp', crop: { left: 0, top: 170, width: 896, height: 1120 }, widths: [560, 896] },
  // Visão — olival centenário ao entardecer.
  { key: 'vision', file: 'herdade-olival-entardecer.webp', widths: [800, 1344] },
  // Portefólio
  // Hotel Rainha D. Amélia — Suite Cargaleiro (fotografia fornecida pela Investel).
  { key: 'hotel', file: 'hotel-suite-cargaleiro.png', crop: { left: 120, top: 0, width: 1386, height: 924 }, widths: [640, 960, 1386] },
  { key: 'herdade', file: 'herdade-sobreiro-noite.jpg', crop: { left: 160, top: 0, width: 1410, height: 940 }, widths: [640, 960, 1410] },
  // O Lagar — sala do restaurante (melhor fotografia disponível; resolução limitada a 860 px).
  { key: 'lagar', file: 'o-lagar-sala.jpg', widths: [640, 860] },
  { key: 'casas', file: 'casas-do-regato-piscina.jpg', crop: { left: 0, top: 0, width: 1410, height: 940 }, widths: [640, 960, 1410] },
];

async function run() {
  await mkdir(OUT, { recursive: true });
  await mkdir(path.dirname(MANIFEST), { recursive: true });
  const manifest = {};

  for (const img of IMAGES) {
    const input = path.join(SRC, img.file);
    if (!existsSync(input)) throw new Error(`Imagem em falta: ${input}`);
    const base = () => {
      let p = sharp(input).rotate();
      if (img.crop) p = p.extract(img.crop);
      return p;
    };
    const meta = await base().toBuffer({ resolveWithObject: true });
    const { width, height } = meta.info;
    const widths = img.widths.filter((w) => w <= width);
    if (!widths.includes(width) && Math.max(...img.widths) > width) widths.push(width);

    for (const w of widths) {
      const resized = () => base().resize({ width: w, withoutEnlargement: true });
      const name = `${img.key}-${w}`;
      await resized().avif({ quality: 52, effort: 4 }).toFile(path.join(OUT, `${name}.avif`));
      await resized().webp({ quality: 74 }).toFile(path.join(OUT, `${name}.webp`));
      await resized().jpeg({ quality: 78, mozjpeg: true, progressive: true }).toFile(path.join(OUT, `${name}.jpg`));
    }

    // Placeholder minúsculo (desfocado) para evitar caixas vazias durante o carregamento.
    const lqip = await base().resize(24).blur(1.2).webp({ quality: 40 }).toBuffer();

    manifest[img.key] = {
      key: img.key,
      width,
      height,
      widths: widths.sort((a, b) => a - b),
      placeholder: `data:image/webp;base64,${lqip.toString('base64')}`,
    };
    console.log(`✓ ${img.key.padEnd(11)} ${width}×${height}  [${widths.join(', ')}]`);
  }

  // Imagem Open Graph 1200×630 (fotografia do hero + tratamento de cor da marca).
  const og = await sharp(path.join(SRC, 'herdade-entrada-crepusculo.jpg'))
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .composite([
      {
        input: Buffer.from(
          `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
            <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stop-color="#1b2c22" stop-opacity=".88"/>
              <stop offset=".62" stop-color="#1b2c22" stop-opacity=".35"/>
              <stop offset="1" stop-color="#1b2c22" stop-opacity=".1"/>
            </linearGradient></defs>
            <rect width="1200" height="630" fill="url(#g)"/>
          </svg>`,
        ),
      },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  await writeFile(path.join(OUT, 'og-base.jpg'), og);

  const ts = `/* Ficheiro gerado por scripts/build-images.mjs — não editar manualmente. */
export type ImageKey = ${Object.keys(manifest).map((k) => `'${k}'`).join(' | ')};
export interface ImageMeta { key: ImageKey; width: number; height: number; widths: number[]; placeholder: string }
export const images: Record<ImageKey, ImageMeta> = ${JSON.stringify(manifest, null, 2)};
`;
  await writeFile(MANIFEST, ts);
  console.log('Manifesto escrito em src/generated/images.ts');
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
