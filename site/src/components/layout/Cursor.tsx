import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { isTouchDevice, prefersReducedMotion } from '@/lib/utils';

type CursorState = 'default' | 'link' | 'view' | 'play' | 'drag' | 'hide';
const LABELS: Partial<Record<CursorState, string>> = { view: 'View', play: 'Play', drag: 'Drag' };

/**
 * Red dot + lagging ring. Elements opt into states with
 * data-cursor="view|play|drag|hide" (and optional data-cursor-label).
 * Fine pointers only; never shown for reduced motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    const d = dot.current!;
    const r = ring.current!;
    const l = label.current!;
    document.documentElement.classList.add('has-cursor');
    gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

    const dx = gsap.quickTo(d, 'x', { duration: 0.12, ease: 'power3' });
    const dy = gsap.quickTo(d, 'y', { duration: 0.12, ease: 'power3' });
    const rx = gsap.quickTo(r, 'x', { duration: 0.5, ease: 'power3' });
    const ry = gsap.quickTo(r, 'y', { duration: 0.5, ease: 'power3' });

    let state: CursorState = 'default';
    let light = false;
    let visible = false;

    const apply = (next: CursorState, text?: string, onLight = light) => {
      if (next === state && !text && onLight === light) return;
      state = next;
      light = onLight;
      const big = next === 'view' || next === 'play' || next === 'drag';
      l.textContent = text ?? LABELS[next] ?? '';
      gsap.to(r, {
        width: big ? 92 : next === 'link' ? 54 : 34,
        height: big ? 92 : next === 'link' ? 54 : 34,
        backgroundColor: big ? 'rgba(218,23,23,1)' : 'rgba(218,23,23,0)',
        borderColor: big ? 'rgba(218,23,23,1)' : next === 'link' ? 'rgba(218,23,23,.9)' : onLight ? 'rgba(18,18,18,.35)' : 'rgba(243,241,236,.28)',
        autoAlpha: next === 'hide' ? 0 : 1,
        duration: 0.45,
        ease: 'expo',
      });
      gsap.to(l, { autoAlpha: big ? 1 : 0, scale: big ? 1 : 0.6, duration: 0.35, ease: 'expo' });
      gsap.to(d, { scale: big || next === 'link' ? 0 : 1, autoAlpha: next === 'hide' ? 0 : 1, duration: 0.3 });
    };

    const resolve = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      if (!el) return apply('default', undefined, false);
      const onLight = Boolean(el.closest('.theme-light'));
      const tagged = el.closest<HTMLElement>('[data-cursor]');
      if (tagged) return apply(tagged.dataset.cursor as CursorState, tagged.dataset.cursorLabel, onLight);
      if (el.closest('input, textarea, select, [contenteditable]')) return apply('hide', undefined, onLight);
      if (el.closest('a, button, [role="button"], label, summary')) return apply('link', undefined, onLight);
      apply('default', undefined, onLight);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!visible) {
        visible = true;
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: PointerEvent) => resolve(e.target);
    const down = () => gsap.to(r, { scale: 0.82, duration: 0.2, ease: 'power2.out' });
    const up = () => gsap.to(r, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const leave = () => {
      visible = false;
      gsap.to([d, r], { autoAlpha: 0, duration: 0.3 });
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[140] hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={ring} className="invisible fixed top-0 left-0 flex size-[34px] items-center justify-center rounded-full border border-bone/30">
        <span ref={label} className="label invisible font-medium text-white" />
      </div>
      <div ref={dot} className="invisible fixed top-0 left-0 size-1.5 rounded-full bg-red" />
    </div>
  );
}
