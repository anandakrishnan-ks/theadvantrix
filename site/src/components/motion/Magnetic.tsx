import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { cn, isTouchDevice, prefersReducedMotion } from '@/lib/utils';

/** Pulls its child towards the pointer; the label inside moves a little further for depth. */
export function Magnetic({ children, className, strength = 0.35 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || isTouchDevice() || prefersReducedMotion() || !contextSafe) return;
      const target = el.firstElementChild as HTMLElement | null;
      if (!target) return;
      const label = target.querySelector<HTMLElement>('[data-magnetic-label]');
      const xTo = gsap.quickTo(target, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(target, 'y', { duration: 0.6, ease: 'power3' });
      const lx = label ? gsap.quickTo(label, 'x', { duration: 0.6, ease: 'power3' }) : null;
      const ly = label ? gsap.quickTo(label, 'y', { duration: 0.6, ease: 'power3' }) : null;

      const move = contextSafe((e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        xTo(dx * strength);
        yTo(dy * strength);
        lx?.(dx * strength * 0.45);
        ly?.(dy * strength * 0.45);
      });
      const leave = contextSafe(() => {
        gsap.to([target, label].filter(Boolean), { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' });
      });
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn('inline-flex p-3 -m-3', className)}>
      {children}
    </div>
  );
}
