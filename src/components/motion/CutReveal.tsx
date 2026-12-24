import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { cn, prefersReducedMotion } from '@/lib/utils';

interface CutRevealProps {
  children: ReactNode;
  className?: string;
  /** Slant of the cutting edge in % of the width (the logo's 59° leg ≈ 30%). */
  slant?: number;
  delay?: number;
  duration?: number;
  /** Also zoom the inner media from 1.25 → 1 while it opens. */
  zoom?: boolean;
  start?: string;
}

const poly = (p: number, s: number) => `polygon(0% 0%, ${p}% 0%, ${p - s}% 100%, 0% 100%)`;

/**
 * Media opens along a slanted edge, like the logo's leg cutting through it.
 * clip-path only (composited), no layout work.
 */
export function CutReveal({ children, className, slant = 30, delay = 0, duration = 1.4, zoom = true, start = 'top 85%' }: CutRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion() || !el.getClientRects().length) return gsap.set(el, { visibility: 'visible' });
      const inner = el.firstElementChild;
      const tl = gsap.timeline({ delay, scrollTrigger: { trigger: el, start, toggleActions: 'play none none none' } });
      tl.set(el, { visibility: 'visible' })
        .fromTo(el, { clipPath: poly(0, slant) }, { clipPath: poly(100 + slant, slant), duration, ease: 'cut', clearProps: 'clipPath' });
      if (zoom && inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: duration + 0.4, ease: 'expo' }, 0);
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn('overflow-hidden rounded-media', className)} data-reveal="">
      {children}
    </div>
  );
}
