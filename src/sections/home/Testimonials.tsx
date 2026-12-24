import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { testimonials } from '@/data/proof';
import { SHOW_SAMPLE_BADGES } from '@/data/site';
import { cn, pad, prefersReducedMotion } from '@/lib/utils';
import { SectionLabel, SampleBadge } from '@/components/ui/SectionLabel';
import { ArrowRight } from '@/components/ui/Arrow';

const DURATION = 8;

/**
 * Client words — one quote at a time. Lines rise from their masks on change,
 * a red line counts down to the next quote; arrows, keys and swipes navigate.
 */
export function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useRef<gsap.core.Tween | null>(null);
  const first = useRef(true);
  const count = testimonials.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  // Quote transition
  useGSAP(
    () => {
      const el = root.current!.querySelector<HTMLElement>('[data-quote]')!;
      if (prefersReducedMotion()) return;
      const split = SplitText.create(el, { type: 'lines', mask: 'lines' });
      gsap.from(split.lines, { yPercent: 110, duration: first.current ? 0 : 1.1, ease: 'expo', stagger: 0.07 });
      gsap.from(root.current!.querySelectorAll('[data-author] > *'), { y: 16, autoAlpha: 0, duration: 0.8, ease: 'expo', stagger: 0.06, delay: 0.25 });
      first.current = false;
      return () => split.revert();
    },
    { scope: root, dependencies: [index] },
  );

  // Countdown line → next quote (only while in view and not paused)
  useEffect(() => {
    const bar = root.current?.querySelector('[data-bar]');
    if (!bar || prefersReducedMotion()) return;
    progress.current?.kill();
    progress.current = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: DURATION, ease: 'none', onComplete: () => go(index + 1), paused: true });
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !paused ? progress.current?.play() : progress.current?.pause()), { threshold: 0.4 });
    io.observe(root.current!);
    return () => {
      io.disconnect();
      progress.current?.kill();
    };
  }, [index, paused, go]);

  // Swipe
  useEffect(() => {
    const el = root.current?.querySelector<HTMLElement>('[data-stage]');
    if (!el) return;
    let x0 = 0;
    const down = (e: PointerEvent) => (x0 = e.clientX);
    const up = (e: PointerEvent) => {
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointerup', up);
    };
  }, [index, go]);

  const t = testimonials[index];

  return (
    <section
      ref={root}
      id="clients"
      data-section="08"
      data-label="Client words"
      className="relative border-t border-line px-page py-section"
      aria-roledescription="carousel"
      aria-labelledby="clients-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1);
        if (e.key === 'ArrowLeft') go(index - 1);
      }}
    >
      <div className="grid-page gap-y-12">
        <div className="col-span-12 flex flex-col justify-between gap-10 lg:col-span-4">
          <div>
            <div className="mb-8 flex flex-wrap items-center gap-4">
              <SectionLabel index="08">Client words</SectionLabel>
              {t.sample && SHOW_SAMPLE_BADGES && <SampleBadge />}
            </div>
            <h2 id="clients-title" className="display text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.95]">
              In their <span className="text-red">words.</span>
            </h2>
          </div>
          <ol className="space-y-1" aria-label="Choose a quote">
            {testimonials.map((q, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === index}
                  className={cn('group flex w-full items-center gap-4 border-t border-line py-4 text-left transition-colors duration-500', i === index ? 'text-bone' : 'text-smoke hover:text-ash')}
                >
                  <span className={cn('label tabular-nums', i === index && 'text-red-hot')}>{pad(i + 1)}</span>
                  <span className="text-sm">{q.service}</span>
                  <span className={cn('ml-auto h-px bg-red transition-[width] duration-700 ease-[var(--ease-out-expo)]', i === index ? 'w-10' : 'w-0')} />
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div data-stage="" className="col-span-12 flex touch-pan-y flex-col justify-between gap-12 lg:col-span-7 lg:col-start-6" aria-live={paused ? 'polite' : 'off'}>
          <figure>
            <span className="mb-6 block font-display text-7xl leading-none font-black text-red" aria-hidden>
              “
            </span>
            <blockquote key={index} data-quote="" className="font-display text-[clamp(1.6rem,3vw,3rem)] leading-[1.12] font-medium tracking-[-0.02em] text-bone stretch-semi">
              {t.quote}
            </blockquote>
            <figcaption data-author="" className="mt-10 flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-graphite font-display text-sm font-bold">{t.name.slice(0, 1)}</span>
              <span>
                <span className="block font-medium text-bone">{t.name}</span>
                <span className="block text-sm text-ash">
                  {t.role}, {t.company}
                </span>
              </span>
            </figcaption>
          </figure>
          <div className="flex items-center gap-6">
            <span className="label tabular-nums text-bone">
              {pad(index + 1)} <span className="text-smoke">/ {pad(count)}</span>
            </span>
            <span className="relative h-px flex-1 bg-line-strong">
              <span data-bar="" className="absolute inset-0 origin-left scale-x-0 bg-red" />
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous quote" className="flex size-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:border-red hover:bg-red">
                <ArrowRight className="rotate-180" />
              </button>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next quote" className="flex size-12 items-center justify-center rounded-full border border-line-strong transition-colors hover:border-red hover:bg-red">
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
