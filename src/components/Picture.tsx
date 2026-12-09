import { images, type ImageKey } from '../generated/images';
import { useBase } from '../context';

interface Props {
  image: ImageKey;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Fonte alternativa (art direction) para ecrãs estreitos. */
  mobile?: { image: ImageKey; media: string };
  style?: React.CSSProperties;
}

const FORMATS = [
  { ext: 'avif', type: 'image/avif' },
  { ext: 'webp', type: 'image/webp' },
] as const;

export function Picture({ image, alt, sizes, className, priority, mobile, style }: Props) {
  const base = useBase();
  const meta = images[image];
  const srcset = (key: ImageKey, ext: string) =>
    images[key].widths.map((w) => `${base}images/${key}-${w}.${ext} ${w}w`).join(', ');
  const largest = meta.widths[meta.widths.length - 1];

  return (
    <picture className={className}>
      {mobile &&
        FORMATS.map((f) => (
          <source key={`m-${f.ext}`} media={mobile.media} type={f.type} srcSet={srcset(mobile.image, f.ext)} sizes="100vw" />
        ))}
      {mobile && <source media={mobile.media} srcSet={srcset(mobile.image, 'jpg')} sizes="100vw" />}
      {FORMATS.map((f) => (
        <source key={f.ext} type={f.type} srcSet={srcset(image, f.ext)} sizes={sizes} />
      ))}
      <img
        src={`${base}images/${image}-${largest}.jpg`}
        srcSet={srcset(image, 'jpg')}
        sizes={sizes}
        width={meta.width}
        height={meta.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        // @ts-expect-error — atributo válido em HTML, ainda não tipado no React 18
        fetchpriority={priority ? 'high' : undefined}
        style={{ backgroundImage: `url("${meta.placeholder}")`, ...style }}
      />
    </picture>
  );
}
