import { site } from '@/data/site';
import { BASENAME } from '@/lib/base';

interface SeoProps {
  title: string;
  description?: string;
  path: string;
  jsonLd?: object;
}

/** React 19 hoists <title>, <meta> and <link> into <head>; the prerender step does the same for static HTML. */
export function Seo({ title, description = site.description, path, jsonLd }: SeoProps) {
  const full = title === site.name ? `${site.name} — Digital Marketing Agency in Thiruvananthapuram` : `${title} — ${site.name}`;
  const url = `${site.url}${BASENAME}${path === '/' ? '/' : path}`;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </>
  );
}
