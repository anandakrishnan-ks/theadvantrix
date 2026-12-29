import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { cn, prefersReducedMotion } from '@/lib/utils';

interface OdometerProps {
  value: string;
  className?: string;
  /** Extra full spins before landing, for drama. */
  spins?: number;
  trigger?: 'scroll' | 'manual';
  delay?: number;
}

const DIGITS = Array.from({ length: 10 }, (_, i) => i);

/**
 * Rolling-digit counter. Server HTML shows the final value (readable, indexable);
 * on the client each digit column spins into place when it scrolls into view.
 */
export function Odometer({ value, className, spins = 1, trigger = 'scroll', delay = 0 }: OdometerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const cols = gsap.utils.toArray<HTMLElement>('[data-col]', el);
      cols.forEach((col, i) => {
        const d = Number(col.dataset.col);
        const rows = 10 * (spins + 1);
        gsap.fromTo(
          col,
          { y: 0, yPercent: 0 },
          {
            y: 0,
            yPercent: (-(d + 10 * spins) / rows) * 100,
            duration: 1.8 + i * 0.18,
            delay,
            ease: 'expo',
            scrollTrigger: trigger === 'scroll' ? { trigger: el, start: 'top 85%', toggleActions: 'play none none none' } : undefined,
          },
        );
      });
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={cn('inline-flex overflow-hidden leading-[0.9]', className)}>
      <span className="sr-only">{value}</span>
      {value.split('').map((ch, i) => {
        if (!/\d/.test(ch)) {
          return (
            <span key={i} aria-hidden>
              {ch}
            </span>
          );
        }
        const d = Number(ch);
        const strip = Array.from({ length: spins + 1 }, () => DIGITS).flat();
        return (
          <span key={i} className="relative inline-block h-[1em] overflow-hidden" aria-hidden>
            <span className="invisible">{ch}</span>
            <span data-col={d} className="absolute top-0 left-0 flex flex-col" style={{ transform: `translateY(${(-(d + 10 * spins) / strip.length) * 100}%)` }}>
              {strip.map((n, k) => (
                <span key={k} className="block h-[1em]">
                  {n}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
