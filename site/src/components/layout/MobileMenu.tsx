import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { gsap, useGSAP } from '@/lib/gsap';
import { appStore, useApp } from '@/lib/store';
import { lockScroll, unlockScroll } from '@/lib/scroll';
import { navigation, site } from '@/data/site';
import { services } from '@/data/services';
import { cn, prefersReducedMotion } from '@/lib/utils';
import { ArrowRight } from '@/components/ui/Arrow';
import { TLink } from './Transition';
import { isCurrent } from './Header';

const close = () => appStore.set({ menuOpen: false });

/**
 * Menu below 1024px: a floating glass card that drops from under the header,
 * with the services nested under "Services". The page behind dims, stops
 * scrolling and becomes inert while it is open.
 */
export function MobileMenu() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const open = useApp((s) => s.menuOpen);
  const { pathname } = useLocation();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const fast = prefersReducedMotion() ? 0.01 : 1;
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { visibility: 'visible' })
        .fromTo(q('[data-mm-backdrop]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 * fast, ease: 'power2.out' }, 0)
        .fromTo(q('[data-mm-card]'), { autoAlpha: 0, y: -14, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6 * fast, ease: 'expo' }, 0)
        .fromTo(q('[data-mm-item]'), { autoAlpha: 0, y: -8 }, { autoAlpha: 1, y: 0, duration: 0.5 * fast, ease: 'expo', stagger: 0.035 * fast }, 0.08 * fast);
    },
    { scope: root },
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    const content = document.getElementById('content');
    if (open) {
      lockScroll();
      if (content) content.inert = true;
      t.timeScale(1).play();
      window.setTimeout(() => root.current?.querySelector<HTMLElement>('[data-mm-card] a')?.focus({ preventScroll: true }), 150);
    } else if (t.progress() > 0) {
      t.timeScale(1.8).reverse();
      unlockScroll();
      if (content) content.inert = false;
      if (root.current?.contains(document.activeElement)) document.querySelector<HTMLElement>('[aria-controls="site-menu"]')?.focus({ preventScroll: true });
    }
  }, [open]);

  // Escape closes; growing past the breakpoint (where the pill nav takes over) closes too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && appStore.get().menuOpen && close();
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && appStore.get().menuOpen && close();
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, []);

  const tab = open ? 0 : -1;

  return (
    <div ref={root} id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open} className="theme-dark invisible fixed inset-0 z-[105] lg:hidden">
      <button data-mm-backdrop="" type="button" tabIndex={-1} aria-label="Close menu" onClick={close} className="absolute inset-0 cursor-default bg-ink/60" />

      <div
        data-mm-card=""
        className="glass-panel no-scrollbar absolute inset-x-[var(--spacing-page)] top-[78px] max-h-[calc(100svh-94px)] origin-top overflow-y-auto overscroll-contain rounded-[1.75rem] p-2.5 md:top-[90px] md:left-auto md:w-[25rem]"
      >
        <nav aria-label="Main">
          <ul>
            {navigation.map((item) => {
              const on = isCurrent(item.to, pathname);
              return (
                <li key={item.to} data-mm-item="">
                  <TLink
                    to={item.to}
                    label={item.label}
                    tabIndex={tab}
                    aria-current={on ? 'page' : undefined}
                    className={cn('flex h-12 items-center rounded-2xl px-4 text-[15px] transition-colors duration-300', on ? 'glass-active font-medium text-bone' : 'text-soft hover:text-bone')}
                  >
                    {item.label}
                  </TLink>
                  {item.to === '/services' && (
                    <ul className="mb-1.5 ml-6 border-l border-line pl-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <TLink
                            to={`/services#${s.slug}`}
                            label="Services"
                            tabIndex={tab}
                            className="flex min-h-10 items-center rounded-xl px-3 text-[14px] text-ash transition-colors duration-300 hover:text-bone"
                          >
                            {s.title}
                          </TLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div data-mm-item="" className="mt-2 border-t border-line px-1.5 pt-3 pb-1.5">
          <TLink
            to="/contact"
            label="Contact"
            tabIndex={tab}
            className="flex h-12 items-center justify-center gap-2.5 rounded-full bg-red text-sm font-medium text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.25)]"
          >
            Start a project <ArrowRight />
          </TLink>
          <a href={`mailto:${site.email}`} tabIndex={tab} className="mt-3 block py-1 text-center text-[13px] text-ash transition-colors hover:text-bone">
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
