import type { CSSProperties } from 'react';
import { media, type MediaKey } from '@/data/media.generated';
import { fallbackSrc, srcSet } from '@/lib/media';
import { cn } from '@/lib/utils';

interface ImgProps {
  src: MediaKey;
  alt: string;
  /** `sizes` attribute — describe the rendered width so the browser picks the right file. */
  sizes?: string;
  className?: string;
  imgClassName?: string;
  /** Fill the positioned parent (object-fit: cover). */
  fill?: boolean;
  priority?: boolean;
  style?: CSSProperties;
  imgStyle?: CSSProperties;
  draggable?: boolean;
}

/**
 * Responsive <picture> with AVIF → WebP fallback, intrinsic size from the
 * generated manifest (no layout shift), dominant-colour placeholder and lazy loading.
 */
export function Img({ src, alt, sizes = '100vw', className, imgClassName, fill, priority, style, imgStyle, draggable = false }: ImgProps) {
  const m = media[src];
  return (
    <picture
      className={cn(fill ? 'absolute inset-0 block size-full' : 'block', className)}
      style={{ backgroundColor: m.alpha ? undefined : m.color, ...style }}
    >
      <source type="image/avif" srcSet={srcSet(src, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(src, 'webp')} sizes={sizes} />
      <img
        src={fallbackSrc(src)}
        width={m.w}
        height={m.h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={draggable}
        className={cn(fill ? 'size-full object-cover' : 'h-auto w-full', imgClassName)}
        style={imgStyle}
      />
    </picture>
  );
}
