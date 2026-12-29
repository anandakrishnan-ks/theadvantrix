import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { cn, prefersReducedMotion } from '@/lib/utils';

/** Scroll-linked drift of the inner layer inside a clipping frame. */
export function Parallax({ children, className, amount = 12, scale = 1.18 }: { children: ReactNode; className?: string; amount?: number; scale?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      const inner = el?.firstElementChild;
      if (!el || !inner || prefersReducedMotion()) return;
      gsap.fromTo(
        inner,
        { yPercent: -amount, scale },
        { yPercent: amount, scale, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn('overflow-hidden', /\b(absolute|fixed|sticky)\b/.test(className ?? '') ? '' : 'relative', className)}>
      <div className="absolute inset-0 will-change-transform">{children}</div>
    </div>
  );
}
