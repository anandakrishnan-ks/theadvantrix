export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mapRange = (v: number, inMin: number, inMax: number, outMin: number, outMax: number) =>
  outMin + ((v - inMin) * (outMax - outMin)) / (inMax - inMin);

export const pad = (n: number, size = 2) => String(n).padStart(size, '0');

/** First letter lower-cased for use mid-sentence; acronyms (SEO, AI) are left alone. */
export const midSentence = (s: string) => (/^[A-Z]{2,}\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

export const isBrowser = typeof window !== 'undefined';

export const prefersReducedMotion = () =>
  isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** True for devices whose primary pointer is coarse (phones, most tablets). */
export const isTouchDevice = () => isBrowser && window.matchMedia('(hover: none), (pointer: coarse)').matches;

/** The logo's two angles, in degrees. Every diagonal on the site uses one of them. */
export const ANGLE = { main: 45, leg: 59 } as const;
export const TAN_LEG = Math.tan((ANGLE.leg * Math.PI) / 180);
