import { media, type MediaKey } from '@/data/media.generated';
import { asset } from '@/lib/base';

export type { MediaKey };

export const mediaEntry = (key: MediaKey) => media[key];

export const srcSet = (key: MediaKey, format: 'avif' | 'webp') =>
  media[key].widths.map((w) => `${asset(`media/${key}-${w}.${format}`)} ${w}w`).join(', ');

/** Largest WebP variant, used as the <img> fallback src. */
export const fallbackSrc = (key: MediaKey, maxWidth = 1600) => {
  const ws = media[key].widths;
  const w = [...ws].reverse().find((x) => x <= maxWidth) ?? ws[0];
  return asset(`media/${key}-${w}.webp`);
};

export const mediaUrl = (key: MediaKey, width = 1200, format: 'avif' | 'webp' = 'webp') => {
  const ws = media[key].widths;
  const w = ws.find((x) => x >= width) ?? ws[ws.length - 1];
  return asset(`media/${key}-${w}.${format}`);
};
