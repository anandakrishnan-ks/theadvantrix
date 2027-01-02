import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { services } from '@/data/services';
import { cn, clamp, isTouchDevice, midSentence, prefersReducedMotion } from '@/lib/utils';
import { Img } from '@/components/ui/Img';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight, ArrowUpRight } from '@/components/ui/Arrow';
import { TickGlyph } from '@/components/brand/Logo';
import { iconFor } from '@/data/serviceDetails';

/**
 * Services as full-width rows. Hover: a red parallelogram sweeps in at the
 * logo's leg angle, the title shifts and a small 3D icon of the service
 * trails the cursor (up and to the right, so it never covers the title).
 * Click: the row opens as an accordion.
 */
export function ServicesList() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState(0);

  useGSAP(
    (_, contextSafe) => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      if (!prefersReducedMotion()) {
        q('[data-row]').forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: 'top 92%', toggleActions: 'play none none none' } })
            .from(row.querySelector('[data-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'cut' })
            .from(row.querySelectorAll('[data-row-item]'), { yPercent: 100, autoAlpha: 0, duration: 1, ease: 'expo', stagger: 0.06 }, 0.15);
        });
      }

      // Cursor preview (fine pointers only)
      const pv = preview.current;
      if (!pv || isTouchDevice() || prefersReducedMotion() || !contextSafe) return;
      const list = q('[data-list]')[0] as HTMLElement;
      gsap.set(pv, { xPercent: 30, yPercent: -95, scale: 0, autoAlpha: 0 });
      const xTo = gsap.quickTo(pv, 'x', { duration: 0.7, ease: 'power3' });
      const yTo = gsap.quickTo(pv, 'y', { duration: 0.7, ease: 'power3' });
      const rTo = gsap.quickTo(pv, 'rotate', { duration: 0.9, ease: 'power3' });
      let lastX = 0;
      const move = contextSafe((e: PointerEvent) => {
        const r = list.getBoundingClientRect();
        const x = e.clientX - r.left;
        xTo(x);
        yTo(e.clientY - r.top);
        rTo(clamp((e.clientX - lastX) * 0.6, -12, 12));
        lastX = e.clientX;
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

  // Accordion height animation
  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', root.current);
      panels.forEach((p, i) => {
        const isOpen = i === open;
        gsap.to(p, { height: isOpen ? 'auto' : 0, duration: prefersReducedMotion() ? 0 : 0.8, ease: 'cut' });
        if (isOpen) gsap.fromTo(p.querySelectorAll('[data-panel-item]'), { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'expo', stagger: 0.05, delay: 0.15 });
      });
    },
    { scope: root, dependencies: [open] },
  );

  return (
    <section ref={root} id="services" data-section="02" data-label="Services" className="relative px-page py-section" aria-labelledby="services-title">
      <div className="grid-page mb-16 gap-y-10 md:mb-24">
        <div className="col-span-12 md:col-span-7">
          <SectionLabel index="02" className="mb-8">
            Services
          </SectionLabel>
          <SplitReveal as="h2" id="services-title" type="lines" className="display text-h2">
            Eight disciplines. <span className="text-red">One line.</span>
          </SplitReveal>
        </div>
        <div className="col-span-12 flex flex-col justify-end gap-6 md:col-span-4 md:col-start-9">
          <SplitReveal as="p" className="text-lead text-ash">
            Pick one service or hand us the whole journey — from the first logo sketch to the campaign that brings in customers.
          </SplitReveal>
          <TLink to="/services" label="Services" className="group inline-flex items-center gap-3 self-start font-medium">
            <span className="link-line">All services</span>
            <ArrowRight className="transition-transform duration-500 group-hover:translate-x-1" />
          </TLink>
        </div>
      </div>

      <div data-list="" className="relative">
        <ul>
          {services.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.slug} data-row="" className="relative" onPointerEnter={() => setHover(i)}>
                <span data-rule="" className="absolute inset-x-0 top-0 h-px bg-line-strong" aria-hidden />
                <h3>
                  <button
                    type="button"
                    className="group relative flex w-full items-center gap-4 overflow-hidden rounded-xl py-5 text-left md:gap-8 md:py-6"
                    aria-expanded={isOpen}
                    aria-controls={`svc-${s.slug}`}
                    id={`svc-btn-${s.slug}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span
                      className={cn(
                        'absolute inset-y-0 -left-[10%] w-[120%] origin-left skew-x-[-31deg] bg-red transition-transform duration-700 ease-[var(--ease-cut)]',
                        isOpen ? 'translate-x-0' : '-translate-x-[105%] group-hover:translate-x-0',
                      )}
                      aria-hidden
                    />
                    <span data-row-item="" className={cn('label relative w-16 shrink-0 text-ash transition-colors duration-500 group-hover:text-white/80 md:w-24', isOpen && 'text-white/80')}>
                      {s.code}
                    </span>
                    <span data-row-item="" className="relative flex-1">
                      <span
                        className={cn(
                          'block font-display text-[clamp(1.2rem,2vw,1.9rem)] leading-[1.15] font-light tracking-[-0.03em] transition-[transform,color] duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-3 group-hover:text-white',
                          isOpen && 'text-white',
                          isOpen && 'translate-x-3',
                        )}
                      >
                        {s.title}
                      </span>
                    </span>
                    <span data-row-item="" className={cn('relative hidden flex-col items-end gap-1 text-right text-sm text-ash transition-colors duration-500 group-hover:text-white lg:flex', isOpen && 'text-white')}>
                      {s.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </span>
                    <span data-row-item="" className={cn('relative flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong transition-colors duration-500 group-hover:border-white group-hover:text-white', isOpen && 'border-white text-white')}>
                      <span className="absolute h-px w-3.5 bg-current" />
                      <span className={cn('absolute h-3.5 w-px bg-current transition-transform duration-500 ease-[var(--ease-cut)]', isOpen && 'rotate-90 scale-y-0')} />
                    </span>
                  </button>
                </h3>
                <div id={`svc-${s.slug}`} role="region" aria-labelledby={`svc-btn-${s.slug}`} data-panel="" className="h-0 overflow-hidden" inert={!isOpen}>
                  <div className="grid-page gap-y-8 pt-4 pb-12 md:pb-16">
                    <div data-panel-item="" className="col-span-12 md:col-span-5 md:col-start-2 lg:col-start-2">
                      <p className="text-lead text-bone">{s.summary}</p>
                      <p className="mt-5 text-ash">{s.description}</p>
                      <TLink to={`/services/${s.slug}`} label={s.title} className="group mt-8 inline-flex items-center gap-3 font-medium text-bone">
                        <span className="link-line">Explore {midSentence(s.title)}</span>
                        <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
                      </TLink>
                    </div>
                    <ul data-panel-item="" className="col-span-12 space-y-3 md:col-span-3 md:col-start-8">
                      <li className="label mb-4 text-smoke">Deliverables</li>
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-3 text-sm text-soft">
                          <TickGlyph className="h-2.5 text-red" /> {d}
                        </li>
                      ))}
                    </ul>
                    <div data-panel-item="" className="relative col-span-12 size-24 opacity-70 md:col-span-2 md:col-start-11 lg:hidden">
                      <Img src={iconFor(s.slug)} alt="" fill sizes="96px" />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <span className="block h-px bg-line-strong" aria-hidden />

        {/* Cursor preview */}
        <div ref={preview} className="pointer-events-none absolute top-0 left-0 z-20 hidden aspect-square w-[min(8.5vw,124px)] lg:block" aria-hidden>
          {/* Lowered opacity lives on this inner layer; the outer one fades in and out with GSAP. */}
          <div className="absolute inset-0 opacity-[0.55]">
            {services.map((s, i) => (
              <div key={s.slug} className={cn('absolute inset-0 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)]', i === hover ? 'scale-100 opacity-100' : 'scale-75 opacity-0')}>
                <Img src={iconFor(s.slug)} alt="" fill sizes="124px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
