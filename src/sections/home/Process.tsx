import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { process } from '@/data/services';
import { prefersReducedMotion } from '@/lib/utils';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TickGlyph } from '@/components/brand/Logo';

/** A staircase climbing at exactly 45° — four plateaus, one per stage. */
const PATH = 'M0 170 H210 L260 120 H500 L550 70 H790 L840 20 H1200';
const NODES: Array<[number, number]> = [
  [105, 170],
  [380, 120],
  [670, 70],
  [1020, 20],
];

export function Process({ index = '05' }: { index?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const stages = q('[data-stage]') as HTMLElement[];
        const nodes = q('[data-node]');
        const nums = q('[data-num]') as HTMLElement[];
        gsap.set(stages.slice(1), { autoAlpha: 0 });
        gsap.set(nums.slice(1), { yPercent: 100 });
        let current = 0;

        const show = (next: number) => {
          if (next === current) return;
          const dir = next > current ? 1 : -1;
          const prev = current;
          current = next;
          gsap.to(stages[prev], { autoAlpha: 0, y: -30 * dir, duration: 0.5, ease: 'power2.in', overwrite: true });
          gsap.fromTo(stages[next], { autoAlpha: 0, y: 40 * dir }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo', delay: 0.15, overwrite: true });
          gsap.fromTo(stages[next].querySelectorAll('[data-stage-item]'), { yPercent: 100 }, { yPercent: 0, duration: 1, ease: 'expo', stagger: 0.06, delay: 0.15 });
          gsap.to(nums[prev], { yPercent: -100 * dir, duration: 0.7, ease: 'cut', overwrite: true });
          gsap.fromTo(nums[next], { yPercent: 100 * dir }, { yPercent: 0, duration: 0.7, ease: 'cut', overwrite: true });
        };

        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: q('[data-process-pin]')[0],
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.5,
              onUpdate: (self) => {
                const idx = Math.min(process.length - 1, Math.floor(self.progress * process.length * 0.999));
                show(idx);
                nodes.forEach((n, i) => n.classList.toggle('is-on', self.progress >= i / process.length + 0.02 || i === 0));
              },
            },
          })
          .fromTo(q('[data-line]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1 });
      });

      mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)', () => {
        if (prefersReducedMotion()) return;
        q('[data-mstage]').forEach((s) => {
          gsap.fromTo(s.querySelector('[data-mline]'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: s, start: 'top 75%', end: 'bottom 60%', scrub: true } });
        });
      });

    },
    { scope: root },
  );

  return (
    <section ref={root} id="process" data-section="05" data-label="Process" className="relative border-t border-line" aria-labelledby="process-title">
      {/* Desktop: pinned stage */}
      <div data-process-pin="" className="relative hidden h-[360vh] md:block md:motion-reduce:hidden">
        <div className="sticky top-0 flex h-svh flex-col justify-between px-page pt-[17vh] pb-[7vh]">
          <div className="grid-page items-end">
            <div className="col-span-7">
              <SectionLabel index={index} className="mb-6">
                Process
              </SectionLabel>
              <SplitReveal as="h2" id="process-title" className="display text-[clamp(2.25rem,4.4vw,4.75rem)] leading-[0.92]">
                From first call to <span className="text-red">compound growth.</span>
              </SplitReveal>
            </div>
            <p className="col-span-4 col-start-9 text-ash">
              One partner, start to scale. Brand, website, content, ads and reporting with one team accountable for results — no hand-offs between agencies.
            </p>
          </div>

          <div className="grid-page items-center">
            <div className="col-span-4 h-[clamp(7rem,15vw,15rem)] overflow-hidden" aria-hidden>
              <div className="relative h-full font-display text-[clamp(7rem,15vw,15rem)] leading-none font-black stretch-cond">
                {process.map((s) => (
                  <span key={s.step} data-num="" className="absolute inset-0 block">
                    {s.step}
                    <span className="text-red">.</span>
                  </span>
                ))}
              </div>
            </div>
            <ol className="relative col-span-7 col-start-6 min-h-[16rem]">
              {process.map((s) => (
                <li key={s.step} data-stage="" className="absolute inset-0">
                  <div className="overflow-hidden">
                    <p data-stage-item="" className="label mb-4 text-red-hot">
                      Stage {s.step} — {s.keywords}
                    </p>
                  </div>
                  <div className="overflow-hidden">
                    <h3 data-stage-item="" className="display text-h3 stretch-wide">
                      {s.title}
                    </h3>
                  </div>
                  <div className="overflow-hidden">
                    <p data-stage-item="" className="mt-5 max-w-xl text-lead text-ash">
                      {s.body}
                    </p>
                  </div>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {s.outputs.map((o) => (
                      <li key={o} className="label rounded-full border border-line-strong px-3 py-1.5 text-bone/80">
                        {o}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative">
            <svg viewBox="0 0 1200 200" className="w-full overflow-visible" aria-hidden>
              <path d={PATH} fill="none" stroke="rgb(255 255 255 / .12)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path data-line="" d={PATH} fill="none" stroke="#DA1717" strokeWidth="2.5" />
            </svg>
            {NODES.map(([x, y], i) => (
              <div key={i} data-node="" className="group/node absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(x / 1200) * 100}%`, top: `${(y / 200) * 100}%` }}>
                <span className="block size-3.5 rotate-45 border border-line-strong bg-ink transition-[background-color,border-color,transform] duration-500 group-[.is-on]/node:scale-125 group-[.is-on]/node:border-red group-[.is-on]/node:bg-red" />
                <span className="label absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-smoke transition-colors duration-500 group-[.is-on]/node:text-bone">
                  {process[i].step} {process[i].title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / reduced motion: vertical timeline */}
      <div className="px-page py-section md:hidden md:motion-reduce:block">
        <SectionLabel index={index} className="mb-6">
          Process
        </SectionLabel>
        <h2 className="display mb-14 text-h2">
          From first call to <span className="text-red">compound growth.</span>
        </h2>
        <ol className="space-y-0">
          {process.map((s) => (
            <li key={s.step} data-mstage="" className="relative pb-14 pl-10">
              <span className="absolute top-2 left-[5px] h-full w-px bg-line" aria-hidden />
              <span data-mline="" className="absolute top-2 left-[5px] h-full w-px origin-top bg-red" aria-hidden />
              <span className="absolute top-1 left-0 block size-3 rotate-45 bg-red" aria-hidden />
              <p className="label mb-3 text-red-hot">
                {s.step} — {s.keywords}
              </p>
              <h3 className="display text-h3">{s.title}</h3>
              <p className="mt-4 text-ash">{s.body}</p>
              <ul className="mt-5 space-y-2">
                {s.outputs.map((o) => (
                  <li key={o} className="flex items-center gap-3 text-sm text-bone/85">
                    <TickGlyph className="h-2.5 text-red" />
                    {o}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
