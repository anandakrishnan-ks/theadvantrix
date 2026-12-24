/** Builds public/og-image.jpg (1200×630) from the brand film still + a type overlay. */
import sharp from 'sharp';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const src = join(root, '..', 'website', 'assets', 'images', 'site', 'hero-loop.jpg');
const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".92"/><stop offset=".62" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" fill="#F3F1EC">
    <text x="64" y="92" font-size="20" letter-spacing="3" fill="#8C8C8C">THE ADVANTRIX — DIGITAL MARKETING AGENCY</text>
    <text x="60" y="300" font-size="92" font-weight="800" letter-spacing="-3">WE MAKE</text>
    <text x="60" y="392" font-size="92" font-weight="800" letter-spacing="-3">EVERY SECOND</text>
    <text x="60" y="484" font-size="92" font-weight="800" letter-spacing="-3" fill="#DA1717">COUNT.</text>
    <text x="64" y="566" font-size="20" letter-spacing="3" fill="#8C8C8C">THIRUVANANTHAPURAM · THEADVANTRIX.COM</text>
  </g>
  <line x1="640" y1="630" x2="1012" y2="0" stroke="#DA1717" stroke-width="3"/>
</svg>`);
await sharp(src).resize(1200, 630, { fit: 'cover', position: 'right' }).composite([{ input: overlay }]).jpeg({ quality: 82, mozjpeg: true }).toFile(join(root, 'public', 'og-image.jpg'));
console.log('public/og-image.jpg written');
