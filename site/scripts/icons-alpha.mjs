/**
 * Turns the 3D icon renders (objects on white) into transparent PNGs that work
 * on dark and light sections alike, trimmed and padded to one visual size.
 *
 *   node scripts/icons-alpha.mjs   (then npm run images)
 *
 * Reads the raw renders from media-raw/icons/<slug>.webp (kept out of media-src
 * so the image pipeline does not pick them up) and writes media-src/icons/<slug>.png. White becomes transparent with a "colour to alpha" unmix:
 * for each pixel, alpha = max over channels of (255 − c) / 255, and each
 * channel is solved so the pixel composited over white gives back the render.
 * Pure white vanishes, black stays opaque, a light grey shadow becomes a
 * faint black shadow, and the red keeps its colour.
 */
import sharp from 'sharp';
import { mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const SRC = join(root, 'media-raw', 'icons');
const OUT = join(root, 'media-src', 'icons');
const SIZE = 640; // output square, px
const PAD = 0.1; // empty margin around the trimmed object, share of SIZE

mkdirSync(OUT, { recursive: true });
for (const file of readdirSync(SRC).filter((f) => f.endsWith('.webp'))) {
  const { data, info } = await sharp(join(SRC, file)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const a = Math.max(255 - r, 255 - g, 255 - b) / 255;
    // Fade out the last few percent so compression noise in the white never shows.
    const keep = Math.min(1, Math.max(0, (a - 0.035) / 0.06));
    const solve = (c) => (a > 0 ? Math.round(255 - (255 - c) / a) : 0);
    out[o] = solve(r);
    out[o + 1] = solve(g);
    out[o + 2] = solve(b);
    out[o + 3] = Math.round(a * keep * 255);
  }
  const trimmed = await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toBuffer();
  const inner = Math.round(SIZE * (1 - PAD * 2));
  await sharp(trimmed)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: (SIZE - inner) / 2, bottom: (SIZE - inner) / 2, left: (SIZE - inner) / 2, right: (SIZE - inner) / 2, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(join(OUT, file.replace('.webp', '.png')));
  console.log(`  ${file} → ${file.replace('.webp', '.png')}`);
}
