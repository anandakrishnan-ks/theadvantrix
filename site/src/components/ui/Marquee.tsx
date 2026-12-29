import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** CSS-only infinite marquee (pauses on hover, stops for reduced motion). */
export function Marquee({ children, className, duration = 40, reverse = false }: { children: ReactNode; className?: string; duration?: number; reverse?: boolean }) {
  return (
    <div className={cn('marquee relative flex overflow-hidden', className)} style={{ ['--marquee-duration' as string]: `${duration}s` }}>
      <div className="marquee-track flex shrink-0" style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
