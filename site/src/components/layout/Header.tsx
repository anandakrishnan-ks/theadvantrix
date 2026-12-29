import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { appStore, useApp } from '@/lib/store';
import { cn } from '@/lib/utils';
import { LogoLockup } from '@/components/brand/Logo';
import { Magnetic } from '@/components/motion/Magnetic';
import { TLink } from './Transition';

/**
 * Fixed header: lockup · live section indicator (home) · "Let's talk" · menu.
 * Hides on scroll down, returns on scroll up; stays put while the menu is open.
 */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const menuOpen = useApp((s) => s.menuOpen);
  const introDone = useApp((s) => s.introDone);
  const section = useApp((s) => s.section);
  const { pathname } = useLocation();
  const sectionRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const show = gsap.quickTo(el, 'yPercent', { duration: 0.6, ease: 'expo' });
      const st = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          if (appStore.get().menuOpen) return show(0);
          const y = self.scroll();
          el.dataset.scrolled = y > 40 ? 'true' : 'false';
          if (y < 120) show(0);
          else show(self.direction === 1 ? -110 : 0);
        },
      });
      return () => st.kill();
    },
    { scope: ref },
  );

  // Dark-on-light while the header sits over an off-white panel (re-scanned per page).
  useGSAP(
    () => {
      const header = ref.current!;
      let triggers: ScrollTrigger[] = [];
      const id = requestAnimationFrame(() => {
        const panels = Array.from(document.querySelectorAll<HTMLElement>('#main .theme-light'));
        const update = () => {
          const y = 40;
          header.dataset.tone = panels.some((p) => {
            const r = p.getBoundingClientRect();
            return r.top <= y && r.bottom >= y;
          })
            ? 'light'
            : 'dark';
        };
        triggers = panels.map((p) => ScrollTrigger.create({ trigger: p, start: 'top 40px', end: 'bottom 40px', onToggle: update, onRefresh: update }));
        update();
      });
      return () => {
        cancelAnimationFrame(id);
        triggers.forEach((t) => t.kill());
      };
    },
    { dependencies: [pathname] },
  );

  // Entrance after the preloader.
  useGSAP(
    () => {
      if (!introDone) return;
      gsap.from(ref.current!.querySelectorAll('[data-head-item]'), { yPercent: -120, autoAlpha: 0, duration: 1, ease: 'expo', stagger: 0.07, delay: 0.5 });
    },
    { dependencies: [introDone], scope: ref },
  );

  // Section indicator: masked swap when the active home section changes.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    gsap.fromTo(el, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'expo' });
  }, [section?.index]);

  const toggle = () => appStore.set({ menuOpen: !appStore.get().menuOpen });

  return (
    <header
      ref={ref}
      data-scrolled="false"
      data-tone="dark"
      data-menu={menuOpen ? 'open' : 'closed'}
      className="site-header group/header fixed inset-x-0 top-0 z-[110] px-page text-bone transition-[background-color,backdrop-filter,color] duration-500"
    >
      <div
        className={cn(
          'pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[color-mix(in_srgb,var(--color-ink)_80%,transparent)] to-transparent opacity-0 transition-opacity duration-500 group-data-[scrolled=true]/header:opacity-100',
          menuOpen && 'opacity-0!',
        )}
      />
      <div className="flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <div data-head-item="">
          <TLink to="/" label="Home" className="flex items-center py-2" aria-label="The Advantrix — home">
            <LogoLockup />
          </TLink>
        </div>

        {pathname === '/' && (
          <div data-head-item="" className="absolute left-1/2 hidden -translate-x-1/2 lg:block" aria-hidden>
            <div className={cn('flex items-center gap-3 rounded-full border border-line px-4 py-2 backdrop-blur-md transition-opacity duration-500', (!section || menuOpen) && 'opacity-0')}>
              <span className="size-1.5 animate-pulse rounded-full bg-red" />
              <span className="block h-4 overflow-hidden">
                <span ref={sectionRef} className="label block text-bone">
                  <span className="text-red-hot">{section?.index ?? '00'}</span>
                  <span className="mx-2 text-smoke">/</span>
                  {section?.label ?? ''}
                </span>
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 md:gap-4">
          <div data-head-item="" className="hidden sm:block">
            <Magnetic strength={0.3}>
              <TLink
                to="/contact"
                label="Contact"
                className={cn(
                  'group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full border border-line-strong px-5 text-sm font-medium transition-colors duration-500 hover:border-red',
                  menuOpen && 'opacity-0 pointer-events-none',
                )}
              >
                <span className="absolute inset-0 -translate-x-[135%] skew-x-[-31deg] scale-x-125 bg-red transition-transform duration-500 ease-[var(--ease-cut)] group-hover:translate-x-0" aria-hidden />
                <span data-magnetic-label="" className="relative flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-red transition-colors group-hover:bg-white" />
                  Let’s talk
                </span>
              </TLink>
            </Magnetic>
          </div>
          <div data-head-item="">
            <button
              type="button"
              onClick={toggle}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="group flex h-11 items-center gap-3 rounded-full pr-1 pl-4 text-sm font-medium"
            >
              <span className="relative hidden h-4 w-11 overflow-hidden text-right md:block">
                <span className={cn('label block transition-transform duration-500 ease-[var(--ease-cut)]', menuOpen && '-translate-y-full')}>
                  Menu
                  <span className="absolute top-full right-0 block">Close</span>
                </span>
              </span>
              <span className="relative flex size-11 items-center justify-center rounded-full bg-bone text-ink transition-colors duration-300 group-hover:bg-red group-hover:text-white">
                <span className={cn('absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[var(--ease-cut)]', menuOpen ? 'rotate-45' : '-translate-y-[3px]')} />
                <span className={cn('absolute h-[1.5px] w-4 bg-current transition-transform duration-500 ease-[var(--ease-cut)]', menuOpen ? '-rotate-[59deg]' : 'translate-y-[3px]')} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
