# theadvantrix

Source for https://www.theadvantrix.com, deployed by Vercel on every push to `main`.

| Path | What it is |
|---|---|
| `website/` | The built site Vercel serves as the domain root (`vercel.json` → `outputDirectory`). Build output: do not edit by hand |
| `site/` | Source of the site (React 19 + Vite + GSAP). See `site/README.md` |
| `vercel.json` | Output folder, redirects (old `/website/...` links and the original static pages), cache headers |

To update the site: `cd site && npm install && npm run publish:website`, then commit and push.
