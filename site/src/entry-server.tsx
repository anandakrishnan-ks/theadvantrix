import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { projects } from './data/projects';
import { services } from './data/services';
import { BASE, BASENAME } from './lib/base';

export { BASE, BASENAME };

export const routes = ['/', '/services', '/work', '/production', '/about', '/contact', '/404', ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/work/${p.slug}`)];

/** Fully resolves lazy routes (unlike renderToString) before emitting HTML. */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter basename={BASENAME || '/'} location={BASENAME + url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const chunks: Buffer[] = [];
  for await (const chunk of prelude) chunks.push(Buffer.from(chunk));
  return Buffer.concat(chunks).toString('utf8');
}
