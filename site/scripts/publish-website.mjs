/**
 * Copies the built site (dist/) into ../website, the folder Vercel serves at
 * https://www.theadvantrix.com/website/. Replaces whatever is there.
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
if (!readFileSync(index, 'utf8').includes('/website/assets/'))
  throw new Error('dist/ was not built for /website/ (was BASE_PATH set?). Rebuild without BASE_PATH.');

rmSync(target, { recursive: true, force: true });
cpSync(dist, target, { recursive: true });
console.log(`  copied dist/ → ${target}`);
