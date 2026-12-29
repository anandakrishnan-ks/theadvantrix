import { useId } from 'react';
import { cn } from '@/lib/utils';

/** Exact geometry of the official mark (website/assets/images/site/brand-mark.svg). */
export const LOGO_VIEWBOX = '-390 -216 780 432';
export const LOGO_PIECES = {
  L: '-384,212 -184,212 -30,-45 -130,-211',
  D: '-130,-211 40,-211 294,212 124,212',
  F: '210,-211 385,-211 296,-63 121,-63',
} as const;
export const LOGO_RED = '#DA1717';

interface LogoMarkProps {
  className?: string;
  title?: string;
  /** Single flat colour (e.g. for monochrome use); defaults to the official red with its shading. */
  mono?: string;
}

/** The official ADVANTRIX mark, rendered exactly as supplied — never distorted. */
export function LogoMark({ className, title, mono }: LogoMarkProps) {
  const id = useId().replace(/:/g, '');
  const fill = mono ?? LOGO_RED;
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {!mono && (
        <defs>
          <clipPath id={`${id}cL`}>
            <polygon points={LOGO_PIECES.L} />
          </clipPath>
          <clipPath id={`${id}cF`}>
            <polygon points={LOGO_PIECES.F} />
          </clipPath>
          <linearGradient id={`${id}gL`} gradientUnits="userSpaceOnUse" x1="-130" y1="-211" x2="-183" y2="-179">
            <stop offset="0" stopColor="#780b0b" stopOpacity=".9" />
            <stop offset="1" stopColor="#780b0b" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${id}gF`} gradientUnits="userSpaceOnUse" x1="40" y1="-211" x2="87" y2="-239">
            <stop offset="0" stopColor="#780b0b" stopOpacity=".9" />
            <stop offset="1" stopColor="#780b0b" stopOpacity="0" />
          </linearGradient>
        </defs>
      )}
      <polygon fill={fill} points={LOGO_PIECES.L} />
      {!mono && (
        <g clipPath={`url(#${id}cL)`}>
          <rect x="-400" y="-260" width="800" height="520" fill={`url(#${id}gL)`} />
        </g>
      )}
      <polygon fill={fill} points={LOGO_PIECES.F} />
      {!mono && (
        <g clipPath={`url(#${id}cF)`}>
          <rect x="0" y="-260" width="400" height="260" fill={`url(#${id}gF)`} />
        </g>
      )}
      <polygon fill={fill} points={LOGO_PIECES.D} />
    </svg>
  );
}

/** Mark + wordmark lockup used in the header and footer. */
export function LogoLockup({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark className="h-[18px] w-auto shrink-0 md:h-5" />
      {!compact && (
        <span className="font-sans text-[15px] leading-none font-normal tracking-[-0.01em]">
          <span className="text-ash">The </span>Advantrix
        </span>
      )}
    </span>
  );
}

/** Three ticks at the logo's 59° leg angle — the mark distilled into a glyph for bullets and loaders. */
export function TickGlyph({ className, active = 3 }: { className?: string; active?: number }) {
  return (
    <svg viewBox="0 0 27 12" className={cn('h-3 w-auto', className)} aria-hidden>
      {[0, 1, 2].map((i) => (
        <polygon
          key={i}
          points={`${i * 8},12 ${i * 8 + 3.5},12 ${i * 8 + 10.7},0 ${i * 8 + 7.2},0`}
          fill={i < active ? 'currentColor' : 'rgb(255 255 255 / .15)'}
        />
      ))}
    </svg>
  );
}

/** The mark as hairline outlines — a background graphic, never a substitute for the logo. */
export function LogoOutline({ className }: { className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      {Object.values(LOGO_PIECES).map((points) => (
        <polygon key={points} points={points} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
