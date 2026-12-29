import { useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';
import { appStore, whenPageReady } from '@/lib/store';
import { mediaUrl } from '@/lib/media';
import { useLocalTime } from '@/hooks/useLocalTime';
import { site } from '@/data/site';
import { prefersReducedMotion } from '@/lib/utils';
import { HudCorners } from '@/components/ui/Hud';
import { Magnetic } from '@/components/motion/Magnetic';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight, PlayIcon } from '@/components/ui/Arrow';
import { TickGlyph } from '@/components/brand/Logo';
import { asset } from '@/lib/base';
import { HeroField } from './HeroField';

type Pt = [number, number];

/** The logo's D stroke as a window: falls at 45°, top edge left of the bottom edge. */
function windowPoints(w: number, h: number): Pt[] {
  const mobile = w < 768;
  const H = mobile ? h * 0.32 : h * 0.6;
  const top = mobile ? h * 0.12 : h * 0.22;
  const topW = mobile ? w * 0.4 : H * 0.64;
  const right = mobile ? w * 0.96 : w * 0.95;
  const xb = right - topW;
  const xt = xb - H;
  return [
    [xt, top],
    [xt + topW, top],
    [xb + topW, top + H],
    [xb, top + H],
  ];
}
const toPoly = (pts: Pt[]) => `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const time = useLocalTime();
  const seconds = time.slice(-2);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const win = q('[data-window]')[0] as HTMLElement;
      const reveal = q('[data-window-reveal]')[0] as HTMLElement;
      const outline = q('[data-outline]')[0] as unknown as SVGPolygonElement;
      const outlineSvg = q('[data-outline-svg]')[0] as unknown as SVGSVGElement;
      const edge = q('[data-edge]')[0] as HTMLElement;
      const reduce = prefersReducedMotion();
      const W = () => window.innerWidth;
      const H = () => window.innerHeight;
      const pts = () => windowPoints(W(), H());
      /** Offset that centres the media's focal point inside the parallelogram. */
      const focus = () => {
        const p = pts();
        const xs = p.map((v) => v[0]);
        const ys = p.map((v) => v[1]);
        return { x: (Math.min(...xs) + Math.max(...xs)) / 2 - W() / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 - H() / 2 };
      };
      const focusEl = q('[data-window-focus]')[0] as HTMLElement;

      // Place the window and its leading red edge.
      const layoutEdge = () => {
        const p = pts();
        const [tl, , , bl] = p;
        const len = Math.hypot(bl[0] - tl[0], bl[1] - tl[1]);
        gsap.set(edge, { x: tl[0], y: tl[1], width: len, rotate: 45, transformOrigin: '0 50%' });
        outlineSvg.setAttribute('viewBox', `0 0 ${W()} ${H()}`);
        outline.setAttribute('points', p.map(([x, y]) => `${x},${y}`).join(' '));
      };
      gsap.set(win, { clipPath: toPoly(pts()) });
      gsap.set(focusEl, focus());
      layoutEdge();

      const lines = q('[data-hero-line]');
      const split = SplitText.create(lines, { type: 'words,chars', mask: 'chars' });

      if (reduce) {
        gsap.set([el, win, ...lines], { visibility: 'visible' });
        (q('video')[0] as HTMLVideoElement | undefined)?.pause();
        return () => split.revert();
      }

      // Entrance — waits for the preloader.
      const intro = gsap.timeline({ paused: true });
      intro
        .set(lines, { visibility: 'visible' })
        .from(q('[data-field]'), { autoAlpha: 0, duration: 1.6, ease: 'power2.out' }, 0)
        .fromTo(edge, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'cut' }, 0.1)
        .fromTo(
          reveal,
          { clipPath: () => { const p = pts(); return toPoly([p[0], p[0], p[3], p[3]]); } },
          { clipPath: () => toPoly(pts()), duration: 1.3, ease: 'cut', onComplete: () => void gsap.set(reveal, { clipPath: 'none' }) },
          0.75,
        )
        .fromTo(q('[data-window-media]'), { scale: 1.35 }, { scale: 1, duration: 2, ease: 'expo' }, 0.75)
        .fromTo(outline, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.6)
        .from(split.chars, { yPercent: 110, duration: 1.1, ease: 'expo', stagger: 0.022 }, 0.35)
        .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 20, duration: 1, ease: 'expo', stagger: 0.08 }, 1.0)
        .from(q('[data-hud]'), { autoAlpha: 0, duration: 0.6, stagger: 0.06 }, 1.1)
        .add(() => {
          q('[data-scramble]').forEach((n) => gsap.to(n, { duration: 1.1, scrambleText: { text: (n as HTMLElement).dataset.scramble ?? '', chars: '0123456789/—°.', speed: 0.6 } }));
        }, 1.1)
        .from(q('[data-ruler] span'), { scaleX: 0, transformOrigin: 'right center', duration: 0.6, stagger: 0.015, ease: 'expo' }, 1.2);
      gsap.set(q('[data-hero-line]'), { visibility: 'hidden' });
      gsap.set(reveal, { clipPath: () => { const p = pts(); return toPoly([p[0], p[0], p[3], p[3]]); } });
      whenPageReady().then(() => intro.play());

      // Scroll — the window opens to full-bleed, the headline lifts away.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefresh: layoutEdge,
          onUpdate: (self) => {
            const ticks = q('[data-ruler] span');
            const idx = Math.round(self.progress * (ticks.length - 1));
            ticks.forEach((t, i) => t.classList.toggle('bg-red', i === idx));
          },
        },
      });
      tl.fromTo(win, { clipPath: () => toPoly(pts()) }, { clipPath: () => toPoly([[0, 0], [W(), 0], [W(), H()], [0, H()]]), duration: 0.55, ease: 'power2.inOut', immediateRender: false }, 0)
        .to(q('[data-title]'), { yPercent: -30, autoAlpha: 0, duration: 0.4 }, 0.02)
        .to(q('[data-field]'), { autoAlpha: 0, duration: 0.3 }, 0.05)
        .to(q('[data-hud-fade]'), { autoAlpha: 0, duration: 0.2 }, 0.1)
        .to([edge, outline], { autoAlpha: 0, duration: 0.12 }, 0)
        .fromTo(q('[data-window-shade]'), { autoAlpha: 0 }, { autoAlpha: 0.5, duration: 0.45 }, 0.1)
        .from(q('[data-window-copy] > *'), { yPercent: 60, autoAlpha: 0, duration: 0.25, stagger: 0.05 }, 0.5)
        .to(q('[data-window-media]'), { scale: 1.08, duration: 1 }, 0)
        .fromTo(focusEl, { x: () => focus().x, y: () => focus().y }, { x: 0, y: 0, duration: 0.55, ease: 'power2.inOut', immediateRender: false }, 0)
        .to(q('[data-window-copy]'), { yPercent: -20, autoAlpha: 0, duration: 0.2 }, 0.85);

      // Pause the loop video when the hero is off-screen.
      const video = q('video')[0] as HTMLVideoElement | undefined;
      const vst = ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? video?.play().catch(() => {}) : video?.pause()),
      });
      return () => {
        split.revert();
        vst.kill();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="00" data-label="Index" className="relative h-[230vh] motion-reduce:h-auto md:h-[290vh]" aria-labelledby="hero-title">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative">
        <div data-field="" className="absolute inset-0">
          <HeroField className="absolute inset-0 size-full" />
        </div>

        {/* The parallelogram window: outer layer = intro reveal, inner = scroll morph */}
        <div data-window-reveal="" className="absolute inset-0">
        <div data-window="" className="absolute inset-0 overflow-hidden" style={{ clipPath: 'polygon(55% 22%, 69% 22%, 95% 82%, 81% 82%)' }}>
          <div data-window-focus="" className="absolute inset-0">
          <div data-window-media="" className="absolute inset-0 will-change-transform">
            <video
              className="size-full object-cover brightness-[1.35] contrast-[1.05]"
              src={asset('video/hero-loop.mp4')}
              poster={mediaUrl('site/hero-loop', 1600)}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden
            />
          </div>
          </div>
          <div data-window-shade="" className="absolute inset-0 bg-ink opacity-0" />
          <div data-window-copy="" className="absolute inset-x-0 bottom-0 px-page pb-[12vh] md:pb-[10vh]">
            <p className="label mb-5 flex items-center gap-3 text-bone/70">
              <TickGlyph className="text-red" /> One team · eight disciplines
            </p>
            <p className="display max-w-[14ch] text-h2 text-bone">One team for everything digital.</p>
          </div>
        </div>
        </div>
        <span data-edge="" className="pointer-events-none absolute top-0 left-0 h-[2px] origin-left bg-red" aria-hidden />
        <svg data-outline-svg="" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
          <polygon data-outline="" points="0,0" fill="none" stroke="rgb(255 255 255 / .16)" strokeWidth="1" />
        </svg>

        {/* HUD */}
        <div data-hud-fade="" className="pointer-events-none absolute inset-x-[var(--spacing-page)] top-[92px] bottom-6 md:top-[104px]">
          <HudCorners className="inset-0" />
          <div data-hud="" className="label absolute top-4 left-5 flex flex-col gap-1 text-ash">
            <span className="text-bone">ADV—00 / Index</span>
            <span data-scramble="Digital marketing agency">Digital marketing agency</span>
          </div>
          <div data-hud="" className="label absolute top-4 right-5 text-right text-ash">
            <span className="block text-bone tabular-nums">IST {time}</span>
            <span>{site.location.city}</span>
          </div>
          <div data-hud="" className="label absolute bottom-4 left-5 hidden text-ash md:block">
            <span data-scramble={site.location.coords}>{site.location.coords}</span>
          </div>
          <div data-hud="" className="label absolute right-5 bottom-4 flex items-center gap-3 text-ash">
            <span className="hidden sm:inline">Scroll to enter</span>
            <span className="relative block h-8 w-px overflow-hidden bg-line-strong">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_var(--ease-cut)_infinite] bg-red" />
            </span>
          </div>
          <div data-ruler="" className="absolute top-1/2 right-0 hidden -translate-y-1/2 flex-col items-end gap-[7px] md:flex">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} className={`block h-px bg-line-strong transition-colors duration-200 ${i % 4 === 0 ? 'w-4' : 'w-2'}`} />
            ))}
          </div>
        </div>

        {/* Headline */}
        <div data-title="" className="relative z-10 flex h-full flex-col justify-end px-page pt-24 pb-16 md:justify-center md:pt-16 md:pb-0">
          <h1 id="hero-title" className="display pointer-events-none text-[9.6vw] leading-[1.04] select-none md:text-[min(4.9vw,5.75rem)]">
            <span data-hero-line="" className="block">
              We make
            </span>
            <span data-hero-line="" className="relative block md:whitespace-nowrap">
              every <br className="md:hidden" />
              second
              <sup className="label absolute top-[0.35em] ml-2 hidden align-top text-[0.7rem] font-normal tracking-normal text-red-hot normal-case stretch-normal sm:inline">
                [{seconds}]
              </sup>
            </span>
            <span data-hero-line="" className="block text-red">
              count.
            </span>
          </h1>
          <div className="mt-7 flex max-w-xl flex-col gap-7 md:mt-10 md:gap-8">
            <p data-hero-fade="" className="text-lead text-ash">
              Branding, video, performance, SEO, social and AI — engineered by one team so your brand is <span className="text-bone">seen, chosen and remembered.</span>
            </p>
            <div data-hero-fade="" className="flex flex-wrap items-center gap-4">
              <Magnetic>
                <TLink
                  to="/contact"
                  label="Contact"
                  className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-red px-7 font-medium text-white"
                >
                  <span className="absolute inset-0 translate-x-[-135%] skew-x-[-31deg] scale-x-125 bg-bone transition-transform duration-700 ease-[var(--ease-cut)] group-hover:translate-x-0" aria-hidden />
                  <span data-magnetic-label="" className="relative flex items-center gap-3 transition-colors duration-500 group-hover:text-ink">
                    Start a project <ArrowRight />
                  </span>
                </TLink>
              </Magnetic>
              <button
                type="button"
                onClick={() => appStore.set({ filmOpen: true })}
                className="group inline-flex h-14 items-center gap-3 rounded-full border border-line-strong px-6 font-medium transition-colors duration-500 hover:border-bone"
                data-cursor="play"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-bone text-ink transition-colors group-hover:bg-red group-hover:text-white">
                  <PlayIcon className="size-3" />
                </span>
                Watch our film
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
