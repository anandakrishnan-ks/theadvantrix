import type Lenis from 'lenis';

/**
 * Module-level handle to the Lenis instance so non-React code (transitions,
 * menu, anchor links) can stop/start/scroll without prop drilling.
 */
let lenis: Lenis | null = null;
export const scrollState = { velocity: 0, direction: 1 as 1 | -1, y: 0 };

export const setLenis = (l: Lenis | null) => {
  lenis = l;
};
export const getLenis = () => lenis;

export const scrollToTop = (immediate = true) => {
  if (lenis) lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });
};

export const scrollToTarget = (target: string | HTMLElement | number, offset = 0) => {
  if (lenis) lenis.scrollTo(target, { offset, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
    if (typeof el === 'number') window.scrollTo({ top: el + offset, behavior: 'smooth' });
    else el?.scrollIntoView({ behavior: 'smooth' });
  }
};

export const lockScroll = () => {
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
};
export const unlockScroll = () => {
  lenis?.start();
  document.documentElement.style.overflow = '';
};
