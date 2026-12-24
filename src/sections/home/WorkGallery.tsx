import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { projects, type Project } from '@/data/projects';
import { scrollState } from '@/lib/scroll';
import { clamp, cn, pad } from '@/lib/utils';
import { Img } from '@/components/ui/Img';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight, ArrowUpRight } from '@/components/ui/Arrow';
import { LogoMark, TickGlyph } from '@/components/brand/Logo';
import { CutReveal } from '@/components/motion/CutReveal';

const WIDTHS = ['md:w-[62vw]', 'md:w-[50vw]', 'md:w-[44vw]', 'md:w-[52vw]', 'md:w-[48vw]'].map((w) => `${w} md:motion-reduce:w-full`);

export function ProjectVisual({ p, sizes }: { p: Project; sizes: string }) {
  if (p.cover) return <Img src={p.cover} alt={`${p.client} — ${p.discipline}`} fill sizes={sizes} />;
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-graphite p-6 md:px-[12%] md:py-8">
      <div className="flex items-center justify-between">
        <span className="label text-ash">{p.flow?.title}</span>
        <LogoMark className="h-3 w-auto opacity-60" mono="#545454" />
      </div>
      <div className={cn('mx-auto flex w-[46%] max-w-[260px] items-center justify-center rounded-sm p-5', p.logoTone === 'light' ? 'bg-transparent' : 'bg-white')}>
        {p.logo && <Img src={p.logo} alt={`${p.client} logo`} sizes="260px" />}
      </div>
      <ol className="grid gap-1.5">
        {p.flow?.steps.map((s, i) => (
          <li key={s} className="label flex items-center gap-3 text-bone/80">
            <span className="text-red-hot">{pad(i + 1)}</span>
            <span className="h-px w-4 bg-line-strong" />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

/**
 * Selected work — pinned horizontal gallery on desktop.
 * Frames open from the logo's parallelogram into rectangles as they reach the
 * centre, the strip skews with scroll velocity, and a counter tracks progress.
 * Phones get a vertical sequence of cut reveals instead (no pinning on touch).
 */
export function WorkGallery() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const tr = track.current!;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(el);
        const distance = () => tr.scrollWidth - window.innerWidth;
        const counter = q('[data-counter]')[0] as HTMLElement;
        const horizontal = gsap.to(tr, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              gsap.set(q('[data-progress]'), { scaleX: self.progress });
              const n = clamp(Math.round(self.progress * (projects.length - 1)) + 1, 1, projects.length);
              if (counter.textContent !== pad(n)) counter.textContent = pad(n);
            },
          },
        });

        // Frames: parallelogram → rectangle around the centre of the viewport.
        q('[data-frame]').forEach((frame) => {
          gsap.fromTo(
            frame,
            { clipPath: 'polygon(18% 0%, 100% 0%, 82% 100%, 0% 100%)' },
            {
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
              ease: 'none',
              scrollTrigger: { trigger: frame, containerAnimation: horizontal, start: 'left 95%', end: 'center 55%', scrub: true },
            },
          );
          const img = frame.querySelector('[data-frame-media]');
          if (img)
            gsap.fromTo(img, { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: frame, containerAnimation: horizontal, start: 'left right', end: 'right left', scrub: true } });
        });
        q('[data-panel-title]').forEach((t) => {
          gsap.from(t, { yPercent: 100, ease: 'none', scrollTrigger: { trigger: t, containerAnimation: horizontal, start: 'left 85%', end: 'left 55%', scrub: true } });
        });

        // Velocity skew
        const skewTo = gsap.quickTo(q('[data-skew]'), 'skewX', { duration: 0.5, ease: 'power3' });
        const tick = () => {
          skewTo(clamp(-scrollState.velocity * 0.35, -7, 7));
        };
        gsap.ticker.add(tick);
        return () => gsap.ticker.remove(tick);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="work" data-section="03" data-label="Selected work" className="relative overflow-hidden" aria-labelledby="work-title">
      <div
        ref={track}
        className="flex flex-col gap-24 px-page py-section md:h-svh md:w-max md:flex-row md:items-stretch md:gap-[6vw] md:py-0 md:motion-reduce:h-auto md:motion-reduce:w-auto md:motion-reduce:flex-col md:motion-reduce:py-section"
      >
        {/* Intro panel */}
        <div className="flex shrink-0 flex-col justify-between gap-10 md:w-[38vw] md:py-[14vh]">
          <div>
            <SectionLabel index="03" className="mb-8">
              Selected work
            </SectionLabel>
            <h2 id="work-title" className="display text-h2">
              Brands
              <br />
              we’re
              <br />
              <span className="text-red">building.</span>
            </h2>
          </div>
          <div className="space-y-6">
            <p className="max-w-sm text-lead text-ash">Identity, websites, AI and social — delivered for businesses across Kerala and beyond.</p>
            <p className="label flex items-center gap-3 text-ash">
              <TickGlyph className="text-red" /> Scroll to move through the work
            </p>
          </div>
        </div>

        {projects.map((p, i) => (
          <article key={p.slug} className={cn('group relative flex shrink-0 flex-col justify-center md:py-[10vh]', WIDTHS[i])}>
            <TLink to={`/work/${p.slug}`} label={p.client} className="block" data-cursor="view" aria-label={`${p.client} — view case study`}>
              <div data-skew="" className="relative">
                <span className="pointer-events-none absolute -top-[0.66em] -left-[0.04em] z-10 font-display text-[clamp(4.5rem,9vw,10rem)] leading-none font-black text-transparent stretch-cond select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.3)]" aria-hidden>
                  {p.index}
                </span>
                <div className="hidden md:block">
                  <div data-frame="" className="relative h-[52vh] overflow-hidden bg-graphite">
                    <div data-frame-media="" className="absolute inset-0 transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
                      <ProjectVisual p={p} sizes="(min-width: 768px) 60vw, 100vw" />
                    </div>
                  </div>
                </div>
                <div className="md:hidden">
                  <CutReveal className="relative aspect-[4/3] bg-graphite">
                    <div className="absolute inset-0">
                      <ProjectVisual p={p} sizes="100vw" />
                    </div>
                  </CutReveal>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-[1fr_auto] items-end gap-4 md:mt-8">
                <div>
                  <p className="label mb-3 flex items-center gap-3 text-ash">
                    <span className="text-red-hot">{p.index}</span>
                    {p.discipline}
                  </p>
                  <div className="overflow-hidden">
                    <h3 data-panel-title="" className="font-display text-[clamp(1.75rem,3.2vw,3.25rem)] leading-[0.95] font-bold tracking-[-0.035em] uppercase stretch-semi">
                      {p.client}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-md text-sm text-ash">{p.summary}</p>
                </div>
                <span className="flex size-12 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,transform] duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red">
                  <ArrowUpRight />
                </span>
              </div>
            </TLink>
          </article>
        ))}

        {/* End panel */}
        <div className="flex shrink-0 items-center md:w-[34vw] md:pr-[4vw]">
          <TLink to="/work" label="Work" className="group block w-full border-t border-line-strong pt-8">
            <p className="label mb-6 text-ash">{pad(projects.length)} projects · full archive</p>
            <span className="flex items-center justify-between gap-6 font-display text-[clamp(2.25rem,4.6vw,5rem)] leading-[0.9] font-extrabold uppercase stretch-wide transition-colors duration-500 group-hover:text-red">
              All work
              <ArrowRight className="size-[0.8em] transition-transform duration-500 group-hover:translate-x-2" />
            </span>
          </TLink>
        </div>
      </div>

      {/* Progress HUD (desktop) */}
      <div className="pointer-events-none absolute inset-x-[var(--spacing-page)] bottom-8 hidden items-center gap-6 md:flex md:motion-reduce:hidden" aria-hidden>
        <span className="label tabular-nums text-bone">
          <span data-counter="">01</span>
          <span className="text-smoke"> / {pad(projects.length)}</span>
        </span>
        <span className="relative h-px flex-1 bg-line-strong">
          <span data-progress="" className="absolute inset-0 origin-left scale-x-0 bg-red" />
        </span>
        <span className="label text-ash">Selected work</span>
      </div>
    </section>
  );
}

