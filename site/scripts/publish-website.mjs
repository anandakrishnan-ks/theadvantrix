/**
 * Copies the built site (dist/) into ../website, the folder Vercel serves as
 * the root of https://www.theadvantrix.com (vercel.json → outputDirectory).
 * Replaces whatever is there.
 *
 *   npm run publish:website   (builds first, then runs this)
 */
import { cpSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const target = join(root, '..', 'website');

const index = join(dist, 'index.html');
if (!existsSync(index)) throw new Error('dist/index.html is missing: run `npm run build` first.');
const html = readFileSync(index, 'utf8');
if (!html.includes('src="/assets/') || html.includes('/website/assets/'))
  throw new Error('dist/ was not built for the domain root (was BASE_PATH set?). Rebuild without BASE_PATH.');

rmSync(target, { recursive: true, force: true });
cpSync(dist, target, { recursive: true });
console.log(`  copied dist/ → ${target}`);
