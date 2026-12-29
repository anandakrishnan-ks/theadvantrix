import { useRef, type CSSProperties } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/utils';

const WORDS = ['The', 'Advantrix'] as const;
/**
 * Font size as a share of the container width. In Geist Light (300) with
 * −0.06em tracking, "The Advantrix" measures 5.627em, so 1 / 5.627 fills the
 * width exactly.
 * Rendered from the first paint via container units (cqw), so resizing needs
 * no script; JS only re-measures once the web font is in, to absorb any drift.
 */
const FIT = 1 / 5.627;
const LIFT = -16; // % of the letter's height at the pointer
const SPREAD = 1.25; // falloff width, in average letter widths

/**
 * "The Advantrix" across the full width. Letters near the pointer lift and
 * warm to red with a smooth gaussian falloff, and a red highlight slides along
 * the rule beneath. Built to stay smooth: only transform and one custom
 * property animate, each letter reuses a single quickTo tween, positions are
 * measured on enter (never while moving), and moves are batched per frame.
 * Touch: a tap sends one wave across the word.
 *
 * The outer [data-letter] spans belong to the footer's scroll entrance; the
 * inner [data-glyph] spans belong to the hover, so the two never fight.
 */
export function FooterWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLParagraphElement>(null);
  const glint = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = box.current!;
      const ln = line.current!;
      const glyphs = gsap.utils.toArray<HTMLElement>('[data-glyph]', ln);
      const reduce = prefersReducedMotion();

      // Exact fit once the real font has rendered.
      const fit = () => {
        const w = ln.offsetWidth;
        if (!w) return;
        const current = parseFloat(ln.style.getPropertyValue('--fit')) || FIT;
        ln.style.setProperty('--fit', String(current * (el.clientWidth / w)));
      };
      fit();
      document.fonts?.ready.then(fit);

      const lift = glyphs.map((g) => gsap.quickTo(g, 'yPercent', { duration: 0.65, ease: 'power3' }));
      const warm = glyphs.map((g) => gsap.quickTo(g, '--p', { duration: 0.5, ease: 'power2' }));
      const slide = gsap.quickTo(glint.current, 'x', { duration: 0.55, ease: 'power3' });

      let centers: number[] = [];
      let left = 0;
      let sigma = 1;
      let px = 0;
      let frame = 0;

      const measure = () => {
        const r = ln.getBoundingClientRect();
        left = r.left;
        centers = glyphs.map((g) => {
          const b = g.getBoundingClientRect();
          return b.left - r.left + b.width / 2;
        });
        sigma = (r.width / glyphs.length) * SPREAD;
      };

      const render = () => {
        frame = 0;
        centers.forEach((c, i) => {
          const f = Math.exp(-(((px - c) / sigma) ** 2));
          if (!reduce) lift[i](LIFT * f);
          warm[i](f);
        });
        slide(px);
      };

      const enter = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        measure();
        gsap.to(glint.current, { autoAlpha: 1, duration: 0.3, overwrite: 'auto' });
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        px = e.clientX - left;
        if (!frame) frame = requestAnimationFrame(render);
      };
      const leave = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        cancelAnimationFrame(frame);
        frame = 0;
        glyphs.forEach((_, i) => {
          lift[i](0);
          warm[i](0);
        });
        gsap.to(glint.current, { autoAlpha: 0, duration: 0.4, overwrite: 'auto' });
      };
      const tap = (e: PointerEvent) => {
        if (e.pointerType === 'mouse') return;
        gsap
          .timeline({ defaults: { stagger: 0.035, overwrite: 'auto' } })
          .to(glyphs, { yPercent: reduce ? 0 : LIFT, '--p': 1, duration: 0.35, ease: 'power2.out' })
          .to(glyphs, { yPercent: 0, '--p': 0, duration: 0.7, ease: 'power3.inOut' }, 0.3);
      };

      el.addEventListener('pointerenter', enter);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      el.addEventListener('pointerdown', tap);
      return () => {
        cancelAnimationFrame(frame);
        el.removeEventListener('pointerenter', enter);
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
        el.removeEventListener('pointerdown', tap);
      };
    },
    { scope: box },
  );

  let n = 0;
  return (
    <div ref={box} className="relative pb-[1.4vw] [container-type:inline-size]" aria-hidden>
      <p
        ref={line}
        className="inline-flex font-display leading-[0.92] font-light tracking-[-0.06em] whitespace-pre select-none"
        style={{ fontSize: `calc(100cqw * var(--fit, ${FIT}))` } as CSSProperties}
      >
        {WORDS.map((word, w) => (
          <span key={word} className="inline-flex">
            {word.split('').map((ch) => {
              const last = w === WORDS.length - 1 && n === 'TheAdvantrix'.length - 1;
              n += 1;
              return (
                <span key={n} data-letter="" className={last ? 'inline-block tracking-normal' : 'inline-block'}>
                  <span data-glyph="" className="wordmark-glyph inline-block" style={{ '--base': w === 0 ? 'var(--color-ash)' : 'var(--color-bone)' } as CSSProperties}>
                    {ch}
                  </span>
                </span>
              );
            })}
            {w < WORDS.length - 1 && <span className="inline-block">{'\u00a0'}</span>}
          </span>
        ))}
      </p>
      <span data-word-rule="" className="absolute inset-x-0 bottom-0 h-px origin-left bg-red" />
      <span ref={glint} className="absolute bottom-0 left-0 h-[3px] w-[9%] -translate-x-1/2 translate-y-px rounded-full bg-red opacity-0 shadow-[0_0_18px_rgb(218_23_23/0.8)]" />
    </div>
  );
}
