import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { stats, type Stat } from '@/data/proof';
import { SHOW_SAMPLE_BADGES } from '@/data/site';
import { cn, isTouchDevice, pad, prefersReducedMotion } from '@/lib/utils';
import { SectionLabel, SampleBadge } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight } from '@/components/ui/Arrow';
import { DRIVERS, Glyph } from './ImpactGlyphs';

const format = (s: Stat, v: number) => (Number.isInteger(s.value) ? pad(Math.round(v), s.pad ?? 1) : v.toFixed(1));

function Figure({ s, className }: { s: Stat; className: string }) {
  const value = format(s, s.value);
  return (
    <p className={cn('flex items-start font-display font-extralight tabular-nums', className)}>
      <span className="sr-only">
        {s.prefix}
        {value}
        {s.suffix}
      </span>
      <span aria-hidden className="flex items-start">
        {s.prefix}
        <span data-num="">{value}</span>
        {s.suffix && <span className="text-red">{s.suffix}</span>}
      </span>
    </p>
  );
}

function Label({ s, i }: { s: Stat; i: number }) {
  return (
    <dt className="label flex items-start justify-between gap-4 text-ash">
      <span>
        <span className="mr-2 text-red-hot">{pad(i + 1)}</span>
        {s.label}
      </span>
      {s.sample && SHOW_SAMPLE_BADGES && <SampleBadge />}
    </dt>
  );
}

/** The lead figure: a black card with the discipline ring. */
function LeadCard({ s, i }: { s: Stat; i: number }) {
  return (
    <div data-stat={i} className="stat-card theme-dark group relative isolate flex min-h-[34rem] flex-col overflow-hidden rounded-media bg-ink p-6 md:col-span-2 md:p-10 lg:row-span-2">
      <span className="footer-lines pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <span className="pointer-events-none absolute -right-[10%] top-1/2 -z-10 size-[70%] -translate-y-1/2 rounded-full bg-red/20 blur-[120px]" aria-hidden />
      <Label s={s} i={i} />
      <dd className="mt-8 grid flex-1 items-center gap-x-6 gap-y-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <Figure s={s} className="text-[clamp(7.5rem,17vw,15rem)] leading-[0.82] tracking-[-0.05em]" />
          <p className="mt-6 max-w-[22ch] text-lead text-ash">{s.note}</p>
          <TLink to="/services" label="Services" className="group/link mt-8 inline-flex items-center gap-3 font-medium text-bone">
            <span className="link-line">Explore the disciplines</span>
            <span className="flex size-10 items-center justify-center rounded-full border border-line-strong transition-colors duration-500 group-hover/link:border-red group-hover/link:bg-red">
              <ArrowRight />
            </span>
          </TLink>
        </div>
        <div className="flex justify-center md:justify-end" aria-hidden>
          <Glyph stat={s} />
        </div>
      </dd>
    </div>
  );
}

function StatCard({ s, i }: { s: Stat; i: number }) {
  const wide = s.glyph === 'chart';
  return (
    <div
      data-stat={i}
      className={cn(
        'stat-card group relative isolate flex min-h-[19rem] flex-col overflow-hidden rounded-media border border-line bg-white/60 p-6 md:p-8',
        'transition-[translate,box-shadow,border-color] duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_28px_60px_-30px_rgb(0_0_0/0.28)]',
        wide && 'md:col-span-2 lg:col-span-1',
      )}
    >
      <Label s={s} i={i} />
      {/* The full-width card on tablets puts the graphic beside the figure */}
      <dd className={cn('flex flex-1 flex-col', wide && 'md:max-lg:flex-row-reverse md:max-lg:items-end md:max-lg:gap-10')}>
        <div className={cn('flex flex-1 items-center py-7', wide && 'md:max-lg:justify-end md:max-lg:py-0')} aria-hidden>
          <Glyph stat={s} />
        </div>
        <div className={cn(wide && 'md:max-lg:flex-1')}>
          <Figure s={s} className="text-[clamp(3.5rem,5vw,5.25rem)] leading-[0.9] tracking-[-0.045em]" />
          <p className="mt-3 max-w-[26ch] text-sm text-ash">{s.note}</p>
        </div>
      </dd>
      <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-red transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" aria-hidden />
    </div>
  );
}

/**
 * Impact — a bento of figures. Each card counts up when it scrolls into view and its
 * graphic is drawn in step with the count (see ImpactGlyphs). Real facts first; samples are badged.
 */
export function Impact({ index = '07' }: { index?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const cards = gsap.utils.toArray<HTMLElement>('[data-stat]', el);
      const off: Array<() => void> = [];

      // A soft red light follows the pointer inside each card.
      if (!isTouchDevice()) {
        cards.forEach((card) => {
          let box = card.getBoundingClientRect();
          const enter = () => (box = card.getBoundingClientRect());
          const move = (e: PointerEvent) => {
            card.style.setProperty('--mx', `${e.clientX - box.left}px`);
            card.style.setProperty('--my', `${e.clientY - box.top}px`);
          };
          card.addEventListener('pointerenter', enter);
          card.addEventListener('pointermove', move);
          off.push(() => {
            card.removeEventListener('pointerenter', enter);
            card.removeEventListener('pointermove', move);
          });
        });
      }
      const cleanup = () => off.forEach((fn) => fn());
      if (prefersReducedMotion()) return cleanup;

      gsap.from(cards, {
        y: 56,
        autoAlpha: 0,
        duration: 1.3,
        stagger: 0.09,
        ease: 'expo',
        scrollTrigger: { trigger: el.querySelector('[data-stats]'), start: 'top 85%', once: true },
      });

      cards.forEach((card) => {
        const s = stats[Number(card.dataset.stat)];
        const num = card.querySelector<HTMLElement>('[data-num]')!;
        const update = DRIVERS[s.glyph](card);
        const count = { v: 0 };
        num.textContent = format(s, 0);
        update(0);
        gsap.to(count, {
          v: s.value,
          duration: s.glyph === 'ring' ? 2.6 : 2,
          delay: 0.35,
          ease: 'power2.out',
          onUpdate: () => {
            num.textContent = format(s, count.v);
            update(count.v / s.value);
          },
          scrollTrigger: { trigger: card, start: 'top 78%', once: true },
        });
      });

      return cleanup;
    },
    { scope: root },
  );

  const [lead, ...rest] = stats;

  return (
    <section ref={root} id="impact" data-section="07" data-label="Impact" className="relative px-page py-section" aria-labelledby="impact-title">
      <div className="grid-page mb-14 gap-y-8 md:mb-20">
        <div className="col-span-12 md:col-span-8">
          <SectionLabel index={index} className="mb-8">
            Impact
          </SectionLabel>
          <SplitReveal as="h2" id="impact-title" className="display text-h2">
            Numbers we hold <span className="text-red">ourselves to.</span>
          </SplitReveal>
        </div>
        <SplitReveal as="p" className="col-span-12 self-end text-ash md:col-span-4">
          We report what moves your business. These are the figures we can put our name to today.
        </SplitReveal>
      </div>

      <dl data-stats="" className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        <LeadCard s={lead} i={0} />
        {rest.map((s, k) => (
          <StatCard key={s.label} s={s} i={k + 1} />
        ))}
      </dl>
    </section>
  );
}
