# theadvantrix

Source for https://www.theadvantrix.com, deployed by Vercel on every push to `main`.

| Path | What it is |
|---|---|
| `index.html`, `assets/` | The Coming Soon page at the domain root |
| `website/` | The full site, served at `/website/`. Build output: do not edit by hand |
| `site/` | Source of the full site (React 19 + Vite + GSAP). See `site/README.md` |
| `vercel.json` | Redirects from the old static pages, cache headers |

To update the site: `cd site && npm install && npm run publish:website`, then commit and push.
