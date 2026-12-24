import { useMemo, useRef, useState } from 'react';
import { Flip } from 'gsap/Flip';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

if (typeof window !== 'undefined') gsap.registerPlugin(Flip);
import { projectCategories, projects, type Project } from '@/data/projects';
import { clamp, cn, isTouchDevice, pad, prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/sections/PageHero';
import { TLink } from '@/components/layout/Transition';
import { ArrowUpRight } from '@/components/ui/Arrow';
import { ProjectVisual } from '@/sections/home/WorkGallery';
import { FinalCta } from '@/sections/home/FinalCta';

type Filter = (typeof projectCategories)[number];

/** Work index — filterable list (Flip-animated) with a cursor-following preview. */
export default function Work() {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>('All');
  const [hover, setHover] = useState<string>(projects[0].slug);
  const flipState = useRef<Flip.FlipState | null>(null);

  const visible = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))), [filter]);
  const counts = useMemo(
    () => Object.fromEntries(projectCategories.map((c) => [c, c === 'All' ? projects.length : projects.filter((p) => p.categories.includes(c)).length])),
    [],
  );

  const choose = (f: Filter) => {
    if (f === filter) return;
    flipState.current = Flip.getState(root.current!.querySelectorAll('[data-work-row]'));
    setFilter(f);
  };

  // Flip the list after the filter changes.
  useGSAP(
    () => {
      const state = flipState.current;
      if (!state || prefersReducedMotion()) return;
      flipState.current = null;
      Flip.from(state, {
        duration: 0.8,
        ease: 'cut',
        absolute: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo', stagger: 0.05 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, y: -20, duration: 0.4 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { scope: root, dependencies: [filter] },
  );

  // Row entrance + cursor preview
  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) return;
      gsap.from(root.current!.querySelectorAll('[data-work-row]'), {
        y: 40,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo',
        stagger: 0.07,
        scrollTrigger: { trigger: root.current!.querySelector('[data-work-list]'), start: 'top 80%', toggleActions: 'play none none none' },
      });
      const pv = preview.current;
      const list = root.current!.querySelector<HTMLElement>('[data-work-list]');
      if (!pv || !list || isTouchDevice() || !contextSafe) return;
      gsap.set(pv, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
      const xTo = gsap.quickTo(pv, 'x', { duration: 0.7, ease: 'power3' });
      const yTo = gsap.quickTo(pv, 'y', { duration: 0.7, ease: 'power3' });
      const rTo = gsap.quickTo(pv, 'rotate', { duration: 0.9, ease: 'power3' });
      let last = 0;
      const move = contextSafe((e: PointerEvent) => {
        const r = list.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
        rTo(clamp((e.clientX - last) * 0.5, -10, 10));
        last = e.clientX;
      });
      const enter = contextSafe(() => gsap.to(pv, { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'expo' }));
      const leave = contextSafe(() => gsap.to(pv, { scale: 0, autoAlpha: 0, duration: 0.5, ease: 'expo' }));
      list.addEventListener('pointermove', move);
      list.addEventListener('pointerenter', enter);
      list.addEventListener('pointerleave', leave);
      return () => {
        list.removeEventListener('pointermove', move);
        list.removeEventListener('pointerenter', enter);
        list.removeEventListener('pointerleave', leave);
      };
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Seo title="Work" path="/work" description="Identity, websites, SEO, AI automation and social media — selected work by The Advantrix for brands across Kerala." />
      <PageHero
        index="01"
        label="Work"
        title={
          <>
            Brands we’re
            <br />
            <span className="text-red">building.</span>
          </>
        }
        intro={<p>Identity, websites, AI and social — delivered for businesses across Kerala and beyond.</p>}
        aside={
          <div className="flex h-full items-end justify-end">
            <p className="label text-ash">
              Showing <span className="text-bone">[{pad(visible.length)}]</span> of <span className="text-bone">[{pad(projects.length)}]</span> projects
            </p>
          </div>
        }
      />

      <section className="theme-light panel px-page py-[clamp(3rem,6vw,6rem)]" aria-label="Projects">
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => choose(c)}
              aria-pressed={filter === c}
              className={cn(
                'label flex items-center gap-2 rounded-full border px-4 py-2.5 transition-colors duration-300',
                filter === c ? 'border-red bg-red text-white' : 'border-line-strong text-ash hover:border-bone hover:text-bone',
              )}
            >
              {c}
              <sup className={cn('text-[9px]', filter === c ? 'text-white/70' : 'text-smoke')}>{counts[c]}</sup>
            </button>
          ))}
        </div>

        <div data-work-list="" className="relative">
          <ul className="border-t border-line-strong">
            {visible.map((p) => (
              <WorkRow key={p.slug} p={p} onHover={() => setHover(p.slug)} />
            ))}
          </ul>
          <div ref={preview} className="pointer-events-none absolute top-0 left-0 z-20 hidden aspect-[16/10] w-[min(26vw,380px)] overflow-hidden rounded-media lg:block" aria-hidden>
            {projects.map((p) => (
              <div key={p.slug} className={cn('absolute inset-0 transition-[opacity,transform] duration-500', p.slug === hover ? 'scale-100 opacity-100' : 'scale-110 opacity-0')}>
                <ProjectVisual p={p} sizes="440px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-section" aria-hidden />
      <FinalCta index="02" />
    </div>
  );
}

function WorkRow({ p, onHover }: { p: Project; onHover: () => void }) {
  return (
    <li data-work-row="" data-flip-id={p.slug} className="relative border-b border-line-strong" onPointerEnter={onHover}>
      <TLink to={`/work/${p.slug}`} label={p.client} className="group relative grid grid-cols-12 items-center gap-x-gutter gap-y-4 overflow-hidden rounded-xl py-6 md:py-8" data-cursor="view">
        <span className="absolute inset-y-0 -left-[10%] w-[120%] -translate-x-[105%] skew-x-[-31deg] bg-red transition-transform duration-700 ease-[var(--ease-cut)] group-hover:translate-x-0" aria-hidden />
        <span className="label relative col-span-2 text-ash transition-colors group-hover:text-white md:col-span-1">{p.index}</span>
        <span className="relative col-span-10 font-display text-[clamp(1.35rem,2.6vw,2.6rem)] leading-[1.02] font-light tracking-[-0.03em] transition-[transform,color] duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3 group-hover:text-white md:col-span-6">
          {p.client}
        </span>
        <span className="relative col-span-12 text-sm text-ash transition-colors group-hover:text-white md:col-span-3">
          <span className="block text-soft group-hover:text-white">{p.discipline}</span>
          {p.sector}
        </span>
        <span className="relative col-span-12 flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
          <span className="label text-smoke group-hover:text-white/80">{p.categories.join(' / ')}</span>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[transform,border-color,color] duration-500 group-hover:rotate-45 group-hover:border-white group-hover:text-white">
            <ArrowUpRight />
          </span>
        </span>
        <span className="relative col-span-12 block aspect-[16/10] overflow-hidden rounded-media lg:hidden">
          <ProjectVisual p={p} sizes="100vw" />
        </span>
      </TLink>
    </li>
  );
}
