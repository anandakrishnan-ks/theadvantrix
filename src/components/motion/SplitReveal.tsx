import { useRef, type ElementType, type ReactNode } from 'react';
import { gsap, SplitText, useGSAP, motion } from '@/lib/gsap';
import { whenPageReady } from '@/lib/store';
import { cn, prefersReducedMotion } from '@/lib/utils';

type SplitType = 'lines' | 'words' | 'chars';

interface SplitRevealProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  type?: SplitType;
  /** scroll: when it enters the viewport · intro: after the preloader · mount: immediately */
  trigger?: 'scroll' | 'intro' | 'mount';
  delay?: number;
  stagger?: number;
  duration?: number;
  start?: string;
  id?: string;
}

/**
 * Masked text reveal — lines, words or chars rise from below a clip.
 * Uses SplitText `autoSplit` so the split is rebuilt on resize / font load and the
 * animation's progress is carried over (no broken line breaks on rotate).
 */
export function SplitReveal({
  as: Tag = 'div',
  children,
  className,
  type = 'lines',
  trigger = 'scroll',
  delay = 0,
  stagger,
  duration = motion.dur.reveal,
  start = 'top 88%',
  id,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion() || !el.getClientRects().length) {
        gsap.set(el, { visibility: 'visible' });
        return;
      }
      let cancelled = false;
      let split: SplitText | null = null;

      const build = () => {
        if (cancelled) return;
        split = SplitText.create(el, {
          type: type === 'chars' ? 'lines,words,chars' : type === 'words' ? 'lines,words' : 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { visibility: 'visible' });
            const targets = type === 'chars' ? self.chars : type === 'words' ? self.words : self.lines;
            return gsap.from(targets, {
              yPercent: 115,
              rotate: type === 'chars' ? 4 : 0,
              duration,
              ease: 'expo',
              delay: trigger === 'scroll' ? delay : delay,
              stagger: stagger ?? motion.stagger[type],
              scrollTrigger: trigger === 'scroll' ? { trigger: el, start, toggleActions: 'play none none none' } : undefined,
            });
          },
        });
      };

      if (trigger === 'intro') whenPageReady().then(build);
      else build();

      return () => {
        cancelled = true;
        split?.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={cn(className)} data-reveal="">
      {children}
    </Tag>
  );
}
