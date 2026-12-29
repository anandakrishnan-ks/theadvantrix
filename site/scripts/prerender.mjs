/**
 * Static pre-rendering: renders every route with the SSR bundle into
 * dist/<route>/index.html so content, titles and meta are in the HTML
 * (SEO, link previews, no-JS fallback). The client then hydrates.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const { render, routes, BASE, BASENAME } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const SITE = 'https://www.theadvantrix.com';

// <title>, <meta> and <link rel="canonical"> are hoistable in React 19: move them to <head>.
const HOIST = /<title>[\s\S]*?<\/title>|<meta\s[^>]*?\/?>|<link rel="canonical"[^>]*?\/?>/g;

for (const url of routes) {
  let body = await render(url);
  const head = [];
  body = body.replace(HOIST, (tag) => {
    head.push(tag);
    return '';
  });
  const html = template
    .replace('<!--app-head-->', head.join('\n    '))
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-route="${url}">${body}</div>`);
  // Write both /route/index.html and /route.html so clean URLs resolve on any static host.
  const files = url === '/' ? ['index.html'] : url === '/404' ? ['404.html'] : [join(url.slice(1), 'index.html'), `${url.slice(1)}.html`];
  for (const f of files) {
    const file = join(dist, f);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
  console.log(`  prerendered ${url.padEnd(22)} → ${files.map((f) => 'dist/' + f).join(' + ')}`);
}

const today = new Date().toISOString().slice(0, 10);
const urls = routes.filter((r) => r !== '/404');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${BASENAME}${u === '/' ? '/' : u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : u.split('/').length > 2 ? '0.6' : '0.8'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
// Crawlers only read robots.txt at the domain root, so write it only when the site lives there.
if (BASE === '/') writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync(ssrDir, { recursive: true, force: true });
console.log(`  sitemap.xml${BASE === '/' ? ' + robots.txt' : ''} written (${urls.length} urls, base ${BASE})`);
