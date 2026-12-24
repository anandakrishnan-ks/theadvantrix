import { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { appStore } from '@/lib/store';
import { lockScroll, unlockScroll } from '@/lib/scroll';
import { mediaUrl } from '@/lib/media';
import { prefersReducedMotion } from '@/lib/utils';
import { LOGO_PIECES, LOGO_VIEWBOX } from '@/components/brand/Logo';

const STATUS = ['Calibrating 45°', 'Aligning the line', 'Counting every second', 'Ready'];
const DIGITS = Array.from({ length: 10 }, (_, i) => i);

const loadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });

/**
 * Cinematic preloader:
 * the three logo pieces draw in red outline (L → D → F), an odometer rides the
 * progress line, the pieces fill, the advantage line cuts the screen at 45° and
 * the two halves slide apart to reveal the hero.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const returning = document.documentElement.classList.contains('returning');
      const finish = () => {
        appStore.set({ introDone: true });
        (window as unknown as { __ADVX_READY__: boolean }).__ADVX_READY__ = true;
        try {
          sessionStorage.setItem('advx-visited', '1');
        } catch {
          /* storage unavailable */
        }
      };

      lockScroll();

      // Geometry of the 45° cut, matching the clip-paths of the two halves.
      const W = window.innerWidth;
      const H = window.innerHeight;
      const svg = el.querySelector<SVGSVGElement>('[data-cut-svg]')!;
      const line = el.querySelector<SVGLineElement>('[data-cut]')!;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      line.setAttribute('x1', String(W / 2 - H / 2));
      line.setAttribute('y1', String(H));
      line.setAttribute('x2', String(W / 2 + H / 2));
      line.setAttribute('y2', '0');

      if (prefersReducedMotion()) {
        gsap.set(q('[data-piece]'), { fillOpacity: 1, strokeOpacity: 0 });
        gsap.to(el, {
          autoAlpha: 0,
          duration: 0.4,
          delay: 0.4,
          onStart: finish,
          onComplete: () => (unlockScroll(), setGone(true)),
        });
        return;
      }

      const speed = returning ? 0.5 : 1;
      const cols = q('[data-digit]') as HTMLElement[];
      const fill = q('[data-fill]')[0] as HTMLElement;
      const counter = q('[data-counter]')[0] as HTMLElement;
      const status = q('[data-status]')[0] as HTMLElement;
      const proxy = { p: 0 };
      let lastStatus = -1;

      const render = () => {
        const p = Math.round(proxy.p);
        const str = String(p).padStart(3, '0');
        cols.forEach((c, i) => (c.style.transform = `translateY(${-Number(str[i]) * 10}%)`));
        fill.style.transform = `scaleX(${proxy.p / 100})`;
        counter.style.left = `${proxy.p}%`;
        counter.style.transform = `translateX(${-proxy.p}%)`;
        const s = p >= 100 ? 3 : p >= 66 ? 2 : p >= 33 ? 1 : 0;
        if (s !== lastStatus) {
          lastStatus = s;
          gsap.fromTo(status, { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: 'expo', onStart: () => void (status.textContent = STATUS[s]) });
        }
      };

      const ready = Promise.race([
        Promise.all([document.fonts?.ready ?? Promise.resolve(), loadImage(mediaUrl('site/hero-loop', window.innerWidth < 768 ? 800 : 1600))]),
        new Promise((r) => setTimeout(r, 3500)),
      ]);

      const pieces = q('[data-piece]');
      const intro = gsap.timeline();
      intro
        .from(q('[data-meta]'), { autoAlpha: 0, y: 8, duration: 0.6, stagger: 0.08 }, 0)
        .from(q('[data-track]'), { scaleX: 0, transformOrigin: 'left center', duration: 0.9 * speed, ease: 'cut' }, 0)
        .fromTo(pieces, { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.9 * speed, ease: 'cut', stagger: 0.22 * speed }, 0.15)
        .to(proxy, { p: 86, duration: 1.5 * speed, ease: 'power1.inOut', onUpdate: render }, 0.1);

      let alive = true;
      Promise.all([ready, new Promise((r) => intro.eventCallback('onComplete', r))]).then(() => {
        if (!alive) return;
        const out = gsap.timeline({ onComplete: () => (unlockScroll(), setGone(true)) });
        out
          .to(proxy, { p: 100, duration: 0.5 * speed, ease: 'power2.out', onUpdate: render })
          .to(pieces, { fillOpacity: 1, duration: 0.45, ease: 'power2.out', stagger: 0.06 }, '-=0.15')
          .to(pieces, { strokeOpacity: 0, duration: 0.3 }, '<0.2')
          .to(q('[data-center]'), { scale: 0.94, autoAlpha: 0, duration: 0.55, ease: 'power3.in' }, '+=0.25')
          .to(q('[data-meta], [data-progress]'), { autoAlpha: 0, duration: 0.35 }, '<')
          .fromTo(q('[data-cut]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.55, ease: 'cut' }, '-=0.15')
          .add(finish, '+=0.02')
          .to(q('[data-half="a"]'), { xPercent: -100, yPercent: -100, duration: 1.25, ease: 'cut' }, '<')
          .to(q('[data-half="b"]'), { xPercent: 100, yPercent: 100, duration: 1.25, ease: 'cut' }, '<')
          .to(q('[data-cut]'), { autoAlpha: 0, duration: 0.5 }, '<0.3');
      });
      return () => {
        alive = false;
      };
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div ref={root} className="preloader fixed inset-0 z-[130]" role="status" aria-live="polite" aria-label="Loading The Advantrix">
      <div data-half="a" className="absolute inset-0 bg-ink" style={{ clipPath: 'polygon(0 0, calc(50% + 50vh + 1px) 0, calc(50% - 50vh + 1px) 100%, 0 100%)' }} />
      <div data-half="b" className="absolute inset-0 bg-ink" style={{ clipPath: 'polygon(calc(50% + 50vh - 1px) 0, 100% 0, 100% 100%, calc(50% - 50vh - 1px) 100%)' }} />

      <svg data-cut-svg="" className="pointer-events-none absolute inset-0 size-full" aria-hidden>
        <line data-cut="" x1="0" y1="0" x2="0" y2="0" stroke="#DA1717" strokeWidth="1.5" style={{ strokeDasharray: '0 99999' }} />
      </svg>

      <div className="absolute inset-x-0 top-0 flex justify-between px-page pt-6">
        <span data-meta="" className="label text-ash">
          The Advantrix®
        </span>
        <span data-meta="" className="label text-ash">
          Thiruvananthapuram — IN
        </span>
      </div>

      <div data-center="" className="absolute inset-0 flex flex-col items-center justify-center gap-8">
        <svg viewBox={LOGO_VIEWBOX} className="w-[min(46vw,240px)] overflow-visible" aria-hidden>
          {(['L', 'D', 'F'] as const).map((k) => (
            <polygon
              key={k}
              data-piece=""
              points={LOGO_PIECES[k]}
              fill="#DA1717"
              fillOpacity={0}
              stroke="#DA1717"
              strokeWidth={8}
              strokeLinejoin="miter"
            />
          ))}
        </svg>
        <div className="h-4 overflow-hidden">
          <span data-status="" className="label block text-ash">
            {STATUS[0]}
          </span>
        </div>
      </div>

      <div data-progress="" className="absolute inset-x-0 bottom-0 px-page pb-8">
        <div className="relative h-16">
          <div data-counter="" className="absolute bottom-3 left-0 flex items-start font-display text-[44px] leading-none font-extrabold stretch-cond tabular-nums md:text-[64px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="relative block h-[1em] w-[0.6em] overflow-hidden">
                <span data-digit="" className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-300 ease-[var(--ease-out-expo)]">
                  {DIGITS.map((d) => (
                    <span key={d} className="block h-[1em] text-center">
                      {d}
                    </span>
                  ))}
                </span>
              </span>
            ))}
            <span className="label ml-1 text-red-hot">%</span>
          </div>
        </div>
        <div data-track="" className="relative h-px w-full bg-line-strong">
          <div data-fill="" className="absolute inset-0 origin-left scale-x-0 bg-red" />
        </div>
      </div>
    </div>
  );
}
