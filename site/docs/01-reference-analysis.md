# ADVANTRIX — Reference Analysis

Research date: 23 Dec 2026. Every site was opened in a live browser, scrolled end to end,
interacted with (drag, hover, scroll-locked intros), and probed for its stack
(libraries, fonts, canvas/WebGL usage, page height, heading hierarchy).

---

## 1. Deplot AI — deplotai.com

**Stack:** Next.js, 2 canvases (WebGL orb), fonts Bebas Neue / Plus Jakarta Sans / Outfit / Inter.
Page height ≈ 13,500px.

**What makes it unique**
- Hero is pure typography: `DEPLOT` set as a 205px *outline* word stacked over a solid
  `INTELLIGENCE`, with a soft WebGL glass orb (their AI assistant) floating across both lines.
- Services are **stacked sticky cards**. Each white card pins and the next slides over it:
  huge condensed title on the left, category label + `/ 01` index + a barcode-like tick
  glyph on the right.
- Floating pill navigation with the logo in the centre, links split either side.

**Worth borrowing**
- Outline + solid type pairing for scale contrast.
- Numbered index (`/ 01`) with a decorative tick/barcode glyph as a repeated motif.

**Adapting for ADVANTRIX**
- Our numbers become `ADV—01 … ADV—08`, and the tick glyph is redrawn from the
  logo's parallelograms (three slanted ticks at the logo's 59° angle).
- Outline type is used sparingly for the giant index numerals in the Work gallery.

---

## 2. Awwwards — awwwards.com

**Stack:** Inter Tight only, light UI (#F8F8F8), editorial grid.

**What makes it unique**
- Absolute typographic discipline: one family, contrast created only by size (14px
  meta vs 89px titles) and whitespace.
- Metadata chips (`Site of the Day` · `Dec 23, 2026` · `Score 7.44 of 10`) framed in
  hairline boxes above the title.
- A floating bottom **dock** (logo tile + pill links) that stays reachable.

**Worth borrowing**
- Framed meta chips and the way data (score, date) is shown as typography.
- Ruthless hierarchy: small labels, giant titles, nothing in between.

**Adapting for ADVANTRIX**
- Section labels follow one formula: `(0X) LABEL` in mono, red index, hairline rule.
- Project meta (client / services / year) uses framed chips.

---

## 3. ThoughtLab — thoughtlab.com

**Stack:** WordPress + custom WebGL app (2 canvases), page height = viewport
(virtual / scroll-jacked), red accent on black. Heavy grotesk.

**What makes it unique**
- A refractive liquid-glass blob distorts the headline behind it.
- As you scroll, the blob becomes a **portal**: project videos play *inside* the lens
  and project titles rise from a mask at the bottom of the frame.
- Fade-from-black entrance; `(SCROLL)` parenthetical micro-labels; a thin
  announcement line above the header.
- Red pill CTA and red logo on black — the closest palette to ADVANTRIX.

**Worth borrowing**
- The "portal" idea — media seen through a brand-shaped window.
- Masked title rises synced to media changes.

**Adapting for ADVANTRIX**
- The portal is the **logo's main 45° parallelogram**. In the hero the brand film plays
  inside that parallelogram, and on scroll the clip-path opens into a full-bleed frame
  (no WebGL required — pure `clip-path: polygon()` driven by ScrollTrigger).

---

## 4. Jesper Landberg — jesperlandberg.com

**Stack:** custom WebGL (1 canvas), `grabbable` root, 3-dash loader.

**What makes it unique**
- A curved 3D carousel of project screens bending around the viewer over an infinite
  perspective grid floor; drag with inertia.
- Interface reduced to four corner labels: name, `PROFILE`, `FEATURED / FULL`, `NEWSLETTER`.

**Worth borrowing**
- Velocity-reactive media (cards bend with drag speed).
- Corner-anchored micro UI that frames the stage like a viewfinder.

**Adapting for ADVANTRIX**
- The Work gallery skews/bends with scroll velocity (CSS transform from Lenis velocity —
  cheap, no WebGL).
- Hero uses corner labels inside a HUD frame (see Nineonelabs).

---

## 5. Nineonelabs — nineonelabs.co.kr

**Stack:** GSAP 3.14 + ScrollTrigger, custom `page-transition.js`, 7 canvases,
ClashDisplay + Geist Mono + Pretendard. Page ≈ 17,400px.

**What makes it unique**
- **Preloader:** an odometer counter (`000 → 100%`) with rolling digits that *travels
  along* a 1px progress line from left to right; a centre pixel glyph morphs between
  shapes while status messages rotate.
- **HUD frame:** corner brackets, an altimeter tick ruler on the right edge, mono
  telemetry (`NX-002 Active...`), launch countdown `3 · 2 · 1`.
- Scroll narrative (rocket launch → clouds → space), blur-to-sharp headline reveals,
  giant counters (`360+ PARTNERS`), and a **bottom section-indicator pill**
  (VISUAL · PERFORMANCE · WHY · SERVICES · WORKS · PARTNERS) that tracks the active section.

**Worth borrowing**
- Odometer preloader riding the progress line.
- HUD framing + telemetry voice.
- Section-indicator pill.
- Rolling-digit counters for statistics.

**Adapting for ADVANTRIX**
- Preloader: the three logo parallelograms draw as red outlines, fill, and the
  odometer rides the line underneath.
- HUD telemetry speaks ADVANTRIX: Thiruvananthapuram coordinates, live IST clock,
  `STATUS — TAKING PROJECTS`.
- Header centre shows the active home section in a small pill.

---

## 6. Griflan Labs — labs.griflan.com

**Stack:** custom WebGL (2 canvases), Roboto Mono + a condensed serif.

**What makes it unique**
- A bird's-eye curved grid world with project clusters laid out on it; pan to explore.
- The header is a **ruled grid of cells** (HOME | ABOUT | tagline | logo | tagline | INSTA | LINK)
  with a solid red `Start a Project` block.
- Live latitude/longitude in the corners updates as you pan; mono news ticker pill.

**Worth borrowing**
- Visible ruled cells as a layout device (blueprint honesty).
- Live coordinates as decoration that carries meaning.

**Adapting for ADVANTRIX**
- The footer is a ruled cell grid (logo, pages, clients, partner, contact, local time).
- Coordinates appear in the hero HUD and the footer.

---

## 7. Worst Kept Secret — worstkeptsecret.com

**Stack:** Next.js, Aeonik + Aeonik Mono, 58 small canvases (pixel dither tiles).

**What makes it unique**
- One concept — *a leaked briefing* — runs through every micro-label:
  `ENCRYPTED MESSAGE : TRUE`, `CONNECTION : SECURE // LATENCY : 12MS`, live local time,
  `--- END OF TRANSCRIPT ---`, `SHOWING [6] OF [15] ITEMS`.
- Pixel-dither highlights behind key words.
- Work cards captioned as key–value pairs: `CLIENT : …` / `SERVICES : …`.

**Worth borrowing**
- A single narrative device carried consistently into UI copy.
- Key–value mono captions.

**Adapting for ADVANTRIX**
- Our device is **"every second counts"** (the existing brand line) + *the advantage line*.
  Labels read like precise instrumentation: `T+00:00:12`, `ANGLE 45°`, `ADV—03`.

---

## 8. CRZ Studio — crz.studio

**Stack:** Next.js, Lenis, 2 canvases (liquid-chrome WebGL), Switzer + custom wordmark.

**What makes it unique**
- **Preloader:** wordmark letters rise one by one with project imagery masked
  *inside* the letterforms while a `%` counter ticks; then a convex black panel rises
  and the wordmark flips to white over a liquid-chrome background.
- Intro paragraph with a **small image inline in the run of text**.
- Sticky project text on the left, project images scrolling beneath.
- Footer: giant full-width chrome wordmark, local time, three tidy columns.

**Worth borrowing**
- Inline media in large paragraph text.
- Full-width wordmark footer that resolves the page.

**Adapting for ADVANTRIX**
- The manifesto paragraph embeds small media pills (film still, project photo).
- Footer resolves into a full-width `ADVANTRIX` wordmark revealed letter by letter,
  cut by a red 45° line.

---

## 9. Iverson — iverson.inc

**Stack:** Lenis, 9 canvases, Die Grotesk + Senes + ABC Repro Mono, film grain.

**What makes it unique**
- Showreel starts as an **inset frame and scales to full-bleed** on scroll.
- Project chapters: giant centred title, media rises beneath, `01 / 04` counters on the edges.
- Services as an **accordion of rows** (Brand / Product / Web / Video): the open row shows
  description, tags and an image grid.
- Compact `IVERSON ··` menu chip that expands into a small card menu.
- Footer with a slowly rotating chrome ring and grain.

**Worth borrowing**
- Inset-to-fullscreen film reveal.
- Accordion service rows.
- Restraint: very few colours, one grain layer.

**Adapting for ADVANTRIX**
- The SAN Media production chapter uses the inset-to-fullscreen reveal for the brand film.
- Services are full-width rows that expand (accordion) with a cursor-following preview.

---

## Synthesis — what works together without overwhelming

| Layer | Chosen technique | Source of inspiration |
|---|---|---|
| Loading | Logo outline draw + odometer riding the progress line | Nineonelabs, CRZ |
| Framing | HUD corner brackets + mono telemetry | Nineonelabs, WKS, Jesper |
| Signature motion | Logo-parallelogram "window" that opens on scroll | ThoughtLab, Iverson |
| Typography | Expanded heavy grotesk + mono labels; masked line/char reveals | Deplot, Awwwards |
| Services | Accordion rows + cursor preview + red parallelogram sweep | Iverson, Deplot |
| Work | Horizontal pinned gallery, velocity skew, outline index numerals | Jesper, Deplot |
| Film | Inset → full-bleed scale | Iverson |
| Process | Scroll-drawn SVG line at logo angles | Nineonelabs HUD ruler |
| Stats | Rolling odometer digits | Nineonelabs |
| Footer | Ruled cell grid + full-width wordmark | Griflan, CRZ |

**Restraint rules**
1. One signature effect per section; never two competing scroll effects in one viewport.
2. Only one pinned section on screen at a time; pins are released on touch devices.
3. Red appears in at most ~5% of any viewport.
4. No WebGL. Every effect is achieved with SVG, CSS transforms, clip-path and a single
   2D canvas, which keeps Core Web Vitals healthy and mobile smooth.
5. `prefers-reduced-motion` turns every scroll-scrubbed effect into a static end state.
