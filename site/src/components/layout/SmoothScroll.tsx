import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { scrollState, setLenis } from '@/lib/scroll';
import { isTouchDevice, prefersReducedMotion } from '@/lib/utils';

/**
 * Lenis smooth scrolling on fine-pointer devices, driven by GSAP's ticker so
 * ScrollTrigger and Lenis share one clock. Touch devices and reduced-motion
 * users keep native scrolling (better physics, accessibility).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    if (prefersReducedMotion() || isTouchDevice()) {
      let last = window.scrollY;
      let lastT = performance.now();
      const onScroll = () => {
        const now = performance.now();
        const y = window.scrollY;
        const v = ((y - last) / Math.max(1, now - lastT)) * 16;
        scrollState.velocity = v;
        scrollState.direction = v >= 0 ? 1 : -1;
        scrollState.y = y;
        last = y;
        lastT = now;
      };
      const decay = () => {
        scrollState.velocity *= 0.9;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      gsap.ticker.add(decay);
      return () => {
        window.removeEventListener('scroll', onScroll);
        gsap.ticker.remove(decay);
      };
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoRaf: false,
    });
    setLenis(lenis);
    lenis.on('scroll', (e: Lenis) => {
      scrollState.velocity = e.velocity;
      scrollState.direction = e.direction === -1 ? -1 : 1;
      scrollState.y = e.scroll;
      ScrollTrigger.update();
    });
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
