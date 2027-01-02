# ADVANTRIX — Creative Direction & Design System

## 1. Brand facts (from the existing site and files)

- **Name:** The Advantrix — digital marketing agency, Thiruvananthapuram, Kerala.
- **Line:** *"We make every second count."* · *"Built for brands that want an unfair advantage."*
- **Services (8):** Logo & brand identity · Video production · Digital marketing ·
  Performance marketing · SEO · Social media marketing · AI integration · Website development.
- **Clients (5):** Star Glass House · Exotica Lifespace · Creatov Engineering ·
  Fair Salon Spa · Confident Seaways.
- **Production partner:** SAN Media Company (films, ads, reels).
- **Founders (4):** Abishek (Founder & CEO), Anandakrishnan (Co-Founder & Operations),
  Jino Joy (Co-Founder & Creative Head), Sajini (Co-Founder & HR).
- **Process (4):** Discover → Strategise → Create → Launch & scale.
- **Promise:** reply within one working day.

## 2. The logo, read as a system

The official mark (`brand-mark.svg`) is an **A×X monogram** built from three parallelograms:

| Piece | Points (SVG units) | Angle |
|---|---|---|
| Left leg **L** | −384,212 · −184,212 · −30,−45 · −130,−211 | rises at **59°** |
| Main stroke **D** | −130,−211 · 40,−211 · 294,212 · 124,212 | falls at **45°** |
| Flag **F** | 210,−211 · 385,−211 · 296,−63 · 121,−63 | parallel to L (**59°**) |

L + D read as the **A**; D + F read as the **X**. Red `#DA1717` with a shadow gradient
`#780B0B` where the pieces overlap.

**Design language derived from it**
- **Two angles only: 45° and 59°.** Every diagonal line, wipe, clip-path and decorative
  tick on the site uses one of them.
- **The Advantage Line** = the D stroke. A single red 45° line is the site's recurring
  motion device: it draws, cuts, intersects and opens windows.
- **Parallelogram windows** = media is framed by the D shape and *opens* into rectangles.
- **Tick glyph** = three short slanted bars (L, D, F) used as bullets, separators and loaders.
- The logo itself is never distorted. It draws in the preloader exactly as designed.

## 3. Colour

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#000000` | Page background, dominant |
| `--color-coal` | `#0A0A0A` | Raised surfaces |
| `--color-graphite` | `#141414` | Cards, inputs |
| `--color-steel` | `#232323` | Strong borders |
| `--color-line` | `rgba(255,255,255,.09)` | Hairlines |
| `--color-red` | `#DA1717` | Brand red (from the official logo) |
| `--color-red-deep` | `#780B0B` | Logo shadow tone, pressed states |
| `--color-red-hot` | `#FF4A3D` | Small red text on black (contrast 6.4:1) |
| `--color-bone` | `#F3F1EC` | Primary text (warm off-white) |
| `--color-ash` | `#8C8C8C` | Secondary text (6.2:1 on black) |
| `--color-smoke` | `#545454` | Decorative only |

Red budget: ≤ 5% of any viewport. Red is used for the advantage line, active states,
section indices, CTA fills, focus rings and data highlights.

## 4. Typography

Revised after review: **simple and minimal — light weights, normal width, sentence case.**

- **Display & text:** Geist Variable (self-hosted), headlines at weight 300 (numerals 200),
  tight tracking (−0.04em), sentence case, generous line-height (1.0–1.2).
- **Mono:** Geist Mono — telemetry labels, indices, key–value captions (uppercase, tracked).
- One family, two cuts: contrast comes from size, weight and the red accent, not from
  heavy or expanded letterforms.

| Role | Size | Notes |
|---|---|---|
| Hero | 11vw mobile → 6.6vw desktop | Light 300, −0.04em |
| H1 | 40–108px | Light 300 |
| H2 | 34–76px | Light 300 |
| H3 | 22–36px | Light 300 |
| Statement | 26–50px | Light 300 |
| Lead | 17–21px | Regular 400 |
| Body | 16–17px | Regular 400, 1.6 |
| Label | 11px | Geist Mono, uppercase, +0.09em |

## 5. Layout

- 12-column grid, gutter `clamp(16px, 2vw, 32px)`, page margin `clamp(20px, 4vw, 64px)`.
- Asymmetry by default: labels sit in columns 1–3, content in 4–12.
- Hairline rules and HUD corner brackets are visible structure, not decoration.

## 6. Motion language

| Token | Value | Use |
|---|---|---|
| `ease.out` | `expo.out` / `cubic-bezier(.16,1,.3,1)` | Reveals |
| `ease.cut` | `power4.inOut` / `cubic-bezier(.76,0,.24,1)` | Wipes, page transitions |
| `ease.soft` | `power2.out` | Hover |
| `dur.micro` | 0.25s | Hover, focus |
| `dur.ui` | 0.6s | Menus, accordions |
| `dur.reveal` | 1.1s | Text and image reveals |
| `dur.cut` | 1.0s | Page transitions |
| `stagger` | 0.04s chars · 0.08s words · 0.12s lines | Text |

**Principles**
1. Text rises from a mask (lines/words/chars) — never fades in from nowhere.
2. Media opens along a logo angle (clip-path), never pops.
3. The red line *leads*: it draws first, then content follows it.
4. Scroll-scrubbed motion is reserved for storytelling sections (work gallery, film,
   process line). The hero only drifts away (transform + opacity). Everything else is triggered once.
5. Reduced motion → no pins, no scrub, instant end states, short opacity fades only.

## 7. Site architecture

**Home** (single choreographed scroll)
1. **Preloader** — logo draws in red outline, fills, odometer rides the progress line;
   a 45° panel sweeps away to reveal the hero. Short version on repeat visits.
2. **Hero / "Every second counts."** — one screen over the full-bleed brand film
   (poster first, then a muted loop that plays only while visible). A directional
   fade, a red glow and a faint grid keep the copy legible; the headline rises word
   by word. On scroll the copy lifts and fades while the film drifts slower — no pin,
   so there is never an empty screen between the hero and the next section.
3. **Manifesto** — large paragraph lit word by word on scroll, inline media pills.
4. **Services** — eight full-width rows; hover sweeps a red parallelogram, a preview
   follows the cursor, click expands an accordion.
5. **Selected work** — pinned horizontal gallery; images straighten from parallelogram
   to rectangle at centre; velocity skew; outline index numerals; progress counter.
6. **Production (SAN Media)** — inset film frame scales to full-bleed; magnetic play.
7. **Process** — pinned stage with a 45°/59° zig-zag line drawn by scroll; four stages
   light up in sequence.
8. **Why ADVANTRIX** — "four agencies vs one team": grey lines scatter, one red line
   stays true; three principles in kinetic type.
9. **Impact** — a bento of figures that count up, each with a small graphic drawn in step with its count (a discipline ring, rising 59° slabs, four lines meeting the red line, an enquiry-to-reply track, a cell grid, a rising chart). Real facts plus marked samples.
10. **Client words** — quote carousel with masked line transitions, progress line,
    keyboard and drag support (marked samples).
11. **Final CTA** — "Ready to take the advantage?" with converging red lines and a
    magnetic button.
12. **Footer** — ruled cell grid, live clock, full-width wordmark cut by the red line.

**Inner pages:** Services · Work (filterable index) · 5 case studies · Production ·
About · Contact · 404 — all sharing the header, menu overlay, cursor, transitions and footer.

## 8. Interaction patterns

- **Custom cursor:** red dot + lagging ring; states `link`, `view`, `play`, `drag`.
  Fine pointers only.
- **Magnetic buttons:** primary CTAs pull towards the cursor (strength 0.3–0.4).
- **Navigation:** ≥1024px, a glass pill of pages in the header centre. One glass
  highlight glides to whatever you point at and settles on the current page, with a
  red tick cut at the 59° leg under it; labels roll on hover; the pill's bottom edge
  fills red with scroll progress. Services opens a panel: the red line draws first,
  the panel unfolds from it, a red marker follows the hovered service and its image
  wipes in along the 59° angle while its code scrambles. "Contact us" floods red from
  its arrow. Below 1024px, a round menu button grows a glass card out of itself
  (circular clip): numbered rows, a services accordion, the logo as a faint outline.
- **Footer:** a running band of the eight services that leans with scroll speed, a
  45° line field drifting behind the grid, and the wordmark rising letter by letter
  over a red rule.
- **Page transitions:** the three logo pieces cover the screen along their own angles,
  then uncover the next page.
- **Header:** hides on scroll down, returns on scroll up.

## 9. Responsive strategy

- **≥1280:** full choreography.
- **768–1279:** pins kept, gallery narrower, cursor preview off on touch laptops.
- **<768:** native scrolling (no Lenis), no horizontal pin (gallery becomes vertical
  stacked reveals), hero film framed towards the logo (object-position),
  accordion services, bottom-safe navigation.

## 10. Performance budget

- JS ≤ 180 KB gzip on first load; no WebGL.
- Images: AVIF + WebP, 4 widths, explicit dimensions, lazy below the fold.
- Fonts: 3 latin variable woff2, preloaded, `font-display: swap`.
- One canvas, paused off-screen and when the tab is hidden; DPR capped at 2.
- All GSAP instances scoped by `useGSAP` and reverted on unmount.
