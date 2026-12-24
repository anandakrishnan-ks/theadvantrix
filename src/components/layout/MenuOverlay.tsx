import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { appStore, useApp } from '@/lib/store';
import { lockScroll, unlockScroll } from '@/lib/scroll';
import { navigation, site } from '@/data/site';
import { useLocalTime } from '@/hooks/useLocalTime';
import { cn, pad, prefersReducedMotion } from '@/lib/utils';
import { Img } from '@/components/ui/Img';
import { TickGlyph } from '@/components/brand/Logo';
import { TLink } from './Transition';

/**
 * Full-screen menu. A red band sweeps across at the logo's leg angle and the
 * black panel opens behind it; links rise from their masks; hovering a link
 * swaps the preview inside a parallelogram window.
 */
export function MenuOverlay() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const open = useApp((s) => s.menuOpen);
  const { pathname } = useLocation();
  const time = useLocalTime();
  const current = navigation.findIndex((n) => (n.to === '/' ? pathname === '/' : pathname.startsWith(n.to)));
  const [preview, setPreview] = useState(Math.max(0, current));

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const split = SplitText.create(q('[data-menu-link]'), { type: 'words,chars', mask: 'chars' });
      const reduce = prefersReducedMotion();
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'cut' } })
        .set(el, { visibility: 'visible' })
        .fromTo(q('[data-menu-band]'), { x: '30vw', skewX: -31 }, { x: '-170vw', skewX: -31, duration: reduce ? 0.01 : 1.1 }, 0)
        .fromTo(
          q('[data-menu-panel]'),
          { clipPath: 'polygon(110% 0%, 130% 0%, 130% 100%, 90% 100%)' },
          { clipPath: 'polygon(-30% 0%, 130% 0%, 130% 100%, -50% 100%)', duration: reduce ? 0.01 : 1 },
          0.08,
        )
        .from(split.chars, { yPercent: 110, duration: 0.9, ease: 'expo', stagger: 0.012 }, 0.45)
        .from(q('[data-menu-index]'), { autoAlpha: 0, x: -10, duration: 0.6, ease: 'expo', stagger: 0.05 }, 0.55)
        .from(q('[data-menu-fade]'), { autoAlpha: 0, y: 16, duration: 0.8, ease: 'expo', stagger: 0.06 }, 0.6)
        .fromTo(q('[data-menu-window]'), { clipPath: 'polygon(30% 0%, 30% 0%, 0% 100%, 0% 100%)' }, { clipPath: 'polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)', duration: 1.1 }, 0.5);
      return () => split.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    const content = document.getElementById('content');
    if (open) {
      setPreview(Math.max(0, current));
      lockScroll();
      t.timeScale(1).play();
      if (content) content.inert = true;
      window.setTimeout(() => root.current?.querySelector<HTMLElement>('[data-menu-link]')?.focus({ preventScroll: true }), 400);
    } else if (t.progress() > 0) {
      t.timeScale(1.6).reverse();
      unlockScroll();
      if (content) content.inert = false;
      if (root.current?.contains(document.activeElement)) document.querySelector<HTMLElement>('[aria-controls="site-menu"]')?.focus({ preventScroll: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && appStore.get().menuOpen && appStore.set({ menuOpen: false });
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      ref={root}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      className="invisible fixed inset-0 z-[105]"
    >
      <div data-menu-panel="" className="absolute inset-0 bg-coal">
        <div className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:calc((100vw-2*var(--spacing-page))/12)_100%] [background-position:var(--spacing-page)_0]" />
        <div className="relative grid h-full grid-cols-12 gap-x-gutter px-page pt-28 pb-8 md:pt-32">
          <nav className="col-span-12 flex flex-col justify-center lg:col-span-7" aria-label="Main">
            <ul className="space-y-1 md:space-y-0">
              {navigation.map((item, i) => (
                <li key={item.to} className="flex items-baseline gap-4 md:gap-6">
                  <span data-menu-index="" className={cn('label w-8 shrink-0 tabular-nums', i === current ? 'text-red-hot' : 'text-smoke')}>
                    {pad(i + 1)}
                  </span>
                  <TLink
                    to={item.to}
                    label={item.label}
                    data-menu-link=""
                    onMouseEnter={() => setPreview(i)}
                    onFocus={() => setPreview(i)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      'display block whitespace-nowrap text-[clamp(1.9rem,8.4vw,3rem)] leading-[0.95] md:text-[clamp(2.3rem,5.8vw,6.25rem)] transition-[color,font-stretch] duration-500 ease-[var(--ease-out-expo)] hover:text-red focus-visible:text-red',
                      i === current ? 'text-bone' : 'text-bone/55',
                    )}
                    aria-current={i === current ? 'page' : undefined}
                  >
                    {item.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>

          <aside className="col-span-12 mt-8 flex flex-col justify-between gap-8 lg:col-span-5 lg:mt-0">
            <div data-menu-window="" className="relative hidden aspect-[16/10] w-full overflow-hidden lg:block">
              {navigation.map((item, i) => (
                <div key={item.to} className={cn('absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease-out-expo)]', i === preview ? 'scale-100 opacity-100' : 'scale-110 opacity-0')}>
                  <Img src={item.media} alt="" fill sizes="40vw" />
                </div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <span className="label absolute bottom-4 left-[22%] text-bone">
                <span className="text-red-hot">{pad(preview + 1)}</span> — {navigation[preview]?.label}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-6 text-sm">
              <div data-menu-fade="" className="space-y-2">
                <p className="label text-smoke">Contact</p>
                <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="link-line block text-bone">
                  {site.email}
                </a>
                <a href={site.phone.href} tabIndex={open ? 0 : -1} className="link-line block text-ash">
                  {site.phone.display}
                </a>
              </div>
              <div data-menu-fade="" className="space-y-2">
                <p className="label text-smoke">Studio</p>
                <p className="text-bone">
                  {site.location.city}, {site.location.region}
                </p>
                <p className="label text-ash tabular-nums">
                  IST {time} <span className="text-red-hot">●</span>
                </p>
              </div>
              <div data-menu-fade="" className="col-span-2 flex items-center justify-between border-t border-line pt-5">
                <span className="label flex items-center gap-2 text-ash">
                  <TickGlyph className="text-red" /> Taking projects for 2027
                </span>
                <span className="label text-smoke">{site.location.coords}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <div data-menu-band="" className="pointer-events-none absolute top-0 h-full w-[22vw] bg-red" style={{ left: '100%' }} aria-hidden />
    </div>
  );
}
