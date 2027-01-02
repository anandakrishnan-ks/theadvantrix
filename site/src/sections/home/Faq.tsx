import { useRef, useState, type ReactNode } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { faq } from '@/data/faq';
import { site } from '@/data/site';
import { cn, pad, prefersReducedMotion } from '@/lib/utils';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight } from '@/components/ui/Arrow';

/**
 * Questions people search for, answered in plain words. Every answer is in the
 * pre-rendered HTML (search engines and no-JS visitors read them all); answers
 * only collapse once JavaScript runs. One open at a time; opening draws a red
 * line across the row and lifts the answer in.
 */
interface FaqProps {
  items?: readonly { q: string; a: string }[];
  index?: string;
  title?: ReactNode;
  intro?: ReactNode;
}

export function Faq({
  items = faq,
  index = '09',
  title = (
    <>
      Questions, <span className="text-red">answered.</span>
    </>
  ),
  intro = <>What businesses ask before they hire a digital marketing agency in {site.location.city}. Something else on your mind?</>,
}: FaqProps) {
  const root = useRef<HTMLElement>(null);
  const answers = useRef<(HTMLDivElement | null)[]>([]);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      // The CSS collapse depends on the `js` class, which the boot fallback in
      // index.html removes if the app starts slowly; collapse here as well.
      answers.current.forEach((el, i) => el && i !== 0 && gsap.set(el, { height: 0 }));
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const scrollTrigger = { trigger: q('[data-faq-list]')[0], start: 'top 82%', toggleActions: 'play none none none' } as const;
      gsap.from(q('[data-faq-item]'), { autoAlpha: 0, y: 28, duration: 1, ease: 'expo', stagger: 0.06, scrollTrigger });
      gsap.from(q('[data-faq-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'cut', stagger: 0.06, scrollTrigger });
    },
    { scope: root },
  );

  const toggle = (i: number) => {
    const prev = open;
    const next = prev === i ? -1 : i;
    setOpen(next);
    const k = prefersReducedMotion() ? 0.01 : 1;
    const shut = answers.current[prev];
    const show = answers.current[next];
    if (shut) gsap.to(shut, { height: 0, duration: 0.55 * k, ease: 'expo', overwrite: true });
    if (show) {
      gsap.fromTo(
        show,
        { height: show.offsetHeight },
        { height: 'auto', duration: 0.75 * k, ease: 'expo', overwrite: true, onComplete: () => void ScrollTrigger.refresh() },
      );
      gsap.fromTo(show.firstElementChild, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7 * k, ease: 'expo', delay: 0.08 * k });
    }
  };

  return (
    <section ref={root} id="faq" data-section={index} data-label="FAQ" className="relative px-page py-section" aria-labelledby="faq-title">
      <div className="grid-page gap-y-12">
        <div className="col-span-12 md:sticky md:top-28 md:col-span-5 md:self-start">
          <SectionLabel index={index}>FAQ</SectionLabel>
          <SplitReveal as="h2" id="faq-title" type="lines" className="display mt-8 text-h2">
            {title}
          </SplitReveal>
          <p className="mt-6 max-w-sm text-ash">{intro}</p>
          <TLink to="/contact" label="Contact" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-bone">
            <span className="link-line">Ask us anything</span>
            <ArrowRight className="size-3.5 text-red transition-transform duration-300 group-hover:translate-x-0.5" />
          </TLink>
        </div>

        <ul data-faq-list="" className="col-span-12 md:col-span-7">
          {items.map((item, i) => {
            const on = open === i;
            const id = `faq-${i}`;
            return (
              <li key={item.q} data-faq-item="" className="relative">
                <span data-faq-rule="" className="absolute inset-x-0 top-0 h-px bg-line-strong" aria-hidden />
                <span className={cn('absolute inset-x-0 top-0 h-px origin-left bg-red transition-transform duration-700 ease-[var(--ease-cut)]', on ? 'scale-x-100' : 'scale-x-0')} aria-hidden />
                <h3>
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={on}
                    aria-controls={`${id}-a`}
                    onClick={() => toggle(i)}
                    className="group flex w-full items-start gap-4 py-6 text-left md:gap-6 md:py-7"
                  >
                    <span className={cn('label mt-[0.45em] w-6 shrink-0 tabular-nums transition-colors duration-300', on ? 'text-red-hot' : 'text-smoke')}>{pad(i + 1)}</span>
                    <span className={cn('flex-1 text-[1.125rem] leading-snug font-light tracking-[-0.01em] transition-colors duration-300 md:text-[1.375rem]', on ? 'text-bone' : 'text-soft group-hover:text-bone')}>
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        'relative mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-cut)]',
                        on ? 'rotate-45 border-red bg-red text-white' : 'border-line-strong group-hover:border-bone',
                      )}
                      aria-hidden
                    >
                      <span className="absolute h-px w-3 bg-current" />
                      <span className="absolute h-3 w-px bg-current" />
                    </span>
                  </button>
                </h3>
                <div
                  ref={(el) => void (answers.current[i] = el)}
                  id={`${id}-a`}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  data-faq-a=""
                  data-open={on || undefined}
                  inert={!on}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pr-12 pb-7 pl-10 text-ash md:pl-12">{item.a}</p>
                </div>
              </li>
            );
          })}
          <li className="h-px bg-line-strong" aria-hidden />
        </ul>
      </div>
    </section>
  );
}
