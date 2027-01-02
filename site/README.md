# The Advantrix — website

A minimal, motion-led website for **The Advantrix** (digital marketing agency,
Thiruvananthapuram): black sections alternating with rounded off-white panels, light Geist
typography, and the geometry of the official logo — two angles (45° / 59°), parallelogram
windows and a single red "advantage line".

Theme: wrap any section in `<div className="theme-light panel">` to make it an off-white rounded
panel. Colour tokens flip inside it, and the header switches to dark text while over it.

- **Research and direction:** [`docs/01-reference-analysis.md`](docs/01-reference-analysis.md) ·
  [`docs/02-creative-direction.md`](docs/02-creative-direction.md)
- **Stack:** React 19 · Vite 8 · TypeScript · Tailwind CSS v4 · GSAP 3.15 (ScrollTrigger,
  SplitText, DrawSVG, Flip, ScrambleText, CustomEase) · Lenis · React Router · sharp (build-time images)
- No WebGL. Every effect uses SVG, CSS transforms, clip-path or a single 2D canvas.

## Run it

```bash
npm install
npm run dev              # http://localhost:5173
npm run build            # typecheck → client build → SSR build → static pre-render into dist/
npm run preview          # serve dist/ on http://localhost:4173
npm run images           # re-generate responsive AVIF/WebP + src/data/media.generated.ts
npm run publish:website  # build, then copy dist/ into ../website (what Vercel serves)
node scripts/icons-alpha.mjs  # 3D icon renders (media-raw/icons) → transparent PNGs in media-src/icons
```

`dist/` is a fully static site. Every route is pre-rendered (`/route/index.html` and `/route.html`)
with its own title, description, canonical, Open Graph tags and real content, then hydrated.

## Deploy

The repository root is deployed by Vercel on every push to `main`, serving `../website/` as the
domain root (`../vercel.json` → `outputDirectory`; no build step runs on Vercel):

1. `npm run publish:website` — builds and replaces `../website/` with the result.
2. Commit `site/` and `website/` together and push. Never edit `../website/` by hand.

`../vercel.json` also permanently redirects the old `/website/...` addresses (from before launch)
and the original static pages (`/website/pages/*.html`) to their current routes, and caches the
hashed files in `/assets/` for a year. `../.vercelignore` keeps this source folder out of uploads.
`BASE_PATH=/sub/ npm run build` builds for a sub-folder instead (router, assets, media,
canonicals and sitemap all follow it; `robots.txt` is written only for a root build).

## Before launch — replace the placeholders

Everything marked as a sample renders with a red **Sample** badge until you replace it.

| What | Where |
|---|---|
| Two sample statistics (creatives / month, ROAS) | `src/data/proof.ts` → `stats` (set `sample: false`) |
| Three sample testimonials | `src/data/proof.ts` → `testimonials` (use real, approved quotes) |
| Instagram, LinkedIn and YouTube URLs | `src/data/site.ts` → `socials[].url` |
| Contact form delivery | `src/data/site.ts` → `contactEndpoint` (e.g. a Formspree URL). Empty means the form opens the visitor's email app with the enquiry filled in. |
| Hide every Sample badge at once | `src/data/site.ts` → `SHOW_SAMPLE_BADGES = false` |

Founder portraits: the About page uses monogram cards. To add photos, put them in
`media-src/site/`, run `npm run images`, and swap the monogram for `<Img>` in `src/pages/About.tsx`.

## Content model

- `src/data/site.ts`: business facts, navigation, founders, values
- `src/data/services.ts`: the 8 services and the 4-stage process
- `src/data/projects.ts`: case studies (cover, gallery, logo, or an animated "what we set up" flow)
- `src/data/production.ts`: SAN Media films and the film-making process
- `src/data/proof.ts`: statistics and testimonials

**Add a project:** drop its images in `media-src/projects/<slug>/`, run
`npm run images`, then add an entry to `projects.ts`. The work index, gallery, footer,
sitemap and pre-render all pick it up automatically.

## Architecture

```
src/
  lib/          gsap.ts (single plugin registration + motion tokens), scroll.ts (Lenis handle),
                store.ts (tiny external store: intro, menu, film, transition), media.ts, base.ts
  components/
    brand/      Logo.tsx: exact official mark, lockup, tick glyph
    layout/     Preloader, Header (gliding pill nav), ServicesMenu (preview panel), MobileMenu, Footer, Cursor, SmoothScroll,
                Transition (logo-angle page wipe + TLink), FilmDialog
    motion/     SplitReveal, CutReveal, Parallax, Magnetic, Odometer (reusable, self-cleaning)
    sections/   PageHero
    ui/         Img (AVIF/WebP picture), SectionLabel, SampleBadge, Marquee, Seo, Hud, icons
  sections/home Hero (full-bleed video), Faq (+ FAQPage JSON-LD from src/data/faq.ts), Manifesto, ServicesList, WorkGallery, FilmChapter,
                Process, WhyAdvantrix, Impact, Testimonials, FinalCta
  pages/        Home, Services, Work, Project, Production, About, Contact, NotFound
  routes.ts     lazy page chunks + preloading during the page transition
scripts/        optimize-images.mjs · prerender.mjs · og-image.mjs
media-src/      generated atmosphere renders (source files for the image pipeline)
```

Every animation is created inside `useGSAP` (scoped and reverted on unmount). Scroll-heavy
effects run through `gsap.matchMedia()`, so phones and reduced-motion users get lighter versions.

## Motion and accessibility

- `prefers-reduced-motion`: no pinning or scrubbing, no smooth scroll, no custom cursor,
  content shown immediately, background video paused.
- Touch devices: native scrolling (no Lenis), no cursor effects, vertical work list, static grain.
- Keyboard: skip link, visible red focus rings, Esc closes the menu (focus returns to the
  toggle), the accordion uses `aria-expanded` / `inert`, and testimonials respond to arrow keys.
- Content is readable without JavaScript (pre-rendered HTML; reveals only hide when JS runs).

## Performance

- Main JS ≈ 181 KB gzip; each inner page is a 2–11 KB lazy chunk, preloaded on hover and during the wipe.
- Images: AVIF and WebP at up to 5 widths, intrinsic sizes (no layout shift), lazy below the fold.
- Fonts: Geist + Geist Mono — two self-hosted variable woff2 files, preloaded, with a metric-matched fallback.
- The hero is one screen with no pin; scrolling away animates only transform and opacity.
- Videos play only while visible (the hero film pauses as soon as it leaves the screen).
