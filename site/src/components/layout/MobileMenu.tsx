import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { gsap, useGSAP } from '@/lib/gsap';
import { appStore, useApp } from '@/lib/store';
import { lockScroll, unlockScroll } from '@/lib/scroll';
import { isCurrent } from '@/lib/nav';
import { navigation, site } from '@/data/site';
import { services } from '@/data/services';
import { cn, pad, prefersReducedMotion } from '@/lib/utils';
import { ArrowRight } from '@/components/ui/Arrow';
import { LogoOutline } from '@/components/brand/Logo';
import { TLink } from './Transition';

const close = () => appStore.set({ menuOpen: false });

/** Red tick cut at the logo's 59° leg: marks the current page. */
function Tick({ on }: { on: boolean }) {
  return <span className={cn('h-3.5 w-[3px] shrink-0 -skew-x-[31deg] bg-red transition-[opacity,transform] duration-500', on ? 'opacity-100' : 'scale-y-0 opacity-0')} aria-hidden />;
}

/**
 * Menu below 1024px: a floating glass card that grows out of the menu button
 * (a circular clip centred on it), with a red line drawn across its top. The
 * services sit in an accordion. The page behind dims, stops scrolling and
 * becomes inert while it is open.
 */
export function MobileMenu() {
  const root = useRef<HTMLDivElement>(null);
  const sub = useRef<HTMLUListElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const open = useApp((s) => s.menuOpen);
  const { pathname } = useLocation();
  const [servicesOpen, setServicesOpen] = useState(pathname.startsWith('/services'));

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const k = prefersReducedMotion() ? 0.01 : 1;
      tl.current = gsap
        .timeline({ paused: true })
        .set(root.current, { visibility: 'visible' })
        .fromTo(q('[data-mm-backdrop]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45 * k, ease: 'power2.out' }, 0)
        .fromTo(q('[data-mm-card]'), { clipPath: 'circle(0% at 93% -3%)' }, { clipPath: 'circle(150% at 93% -3%)', duration: 0.9 * k, ease: 'expo' }, 0)
        .fromTo(q('[data-mm-line]'), { scaleX: 0 }, { scaleX: 1, duration: 0.6 * k, ease: 'cut' }, 0.15 * k)
        .fromTo(q('[data-mm-item]'), { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.55 * k, ease: 'expo', stagger: 0.04 * k }, 0.12 * k)
        .fromTo(q('[data-mm-mark]'), { autoAlpha: 0, rotate: -8, scale: 0.9 }, { autoAlpha: 1, rotate: 0, scale: 1, duration: 1.2 * k, ease: 'expo' }, 0.2 * k);

      // The services list starts at its resting height (open or closed).
      gsap.set(sub.current, { height: servicesOpen ? 'auto' : 0 });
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
      window.setTimeout(() => root.current?.querySelector<HTMLElement>('[data-mm-card] a, [data-mm-card] button')?.focus({ preventScroll: true }), 150);
    } else if (t.progress() > 0) {
      t.timeScale(1.8).reverse();
      unlockScroll();
      if (content) content.inert = false;
      if (root.current?.contains(document.activeElement)) document.querySelector<HTMLElement>('[aria-controls="site-menu"]')?.focus({ preventScroll: true });
    }
  }, [open]);

  // Accordion: height to/from auto, rows follow.
  const toggleServices = () => {
    const next = !servicesOpen;
    setServicesOpen(next);
    const k = prefersReducedMotion() ? 0.01 : 1;
    const el = sub.current!;
    gsap.to(el, { height: next ? 'auto' : 0, duration: 0.6 * k, ease: 'expo', overwrite: true });
    if (next) gsap.fromTo(el.children, { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.5 * k, ease: 'expo', stagger: 0.03 * k, overwrite: true });
  };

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
  const row = 'flex h-12 w-full items-center gap-3 rounded-2xl pr-4 pl-3 text-left text-[15px] transition-colors duration-300';

  return (
    <div ref={root} id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu" aria-hidden={!open} className="theme-dark invisible fixed inset-0 z-[105] lg:hidden">
      <button data-mm-backdrop="" type="button" tabIndex={-1} aria-label="Close menu" onClick={close} className="absolute inset-0 cursor-default bg-ink/65" />

      <div
        data-mm-card=""
        className="glass-panel no-scrollbar absolute inset-x-[var(--spacing-page)] top-[78px] max-h-[calc(100svh-94px)] overflow-x-hidden overflow-y-auto overscroll-contain rounded-[1.75rem] p-2.5 md:top-[90px] md:left-auto md:w-[25rem]"
      >
        <span data-mm-line="" className="absolute top-0 right-7 left-7 h-px origin-left bg-red" aria-hidden />
        <div data-mm-mark="" className="pointer-events-none absolute -right-16 -bottom-10 w-72 text-white/[0.06]" aria-hidden>
          <LogoOutline className="w-full" />
        </div>

        <p data-mm-item="" className="label flex justify-between px-4 pt-3 pb-2 text-smoke">
          <span>Index</span>
          <span>{site.location.city}</span>
        </p>

        <nav aria-label="Main" className="relative">
          <ul>
            {navigation.map((item, i) => {
              const on = isCurrent(item.to, pathname);
              const index = <span className={cn('label w-5 shrink-0 tabular-nums', on ? 'text-red-hot' : 'text-smoke')}>{pad(i + 1)}</span>;
              if (item.to === '/services') {
                return (
                  <li key={item.to} data-mm-item="">
                    <button type="button" tabIndex={tab} aria-expanded={servicesOpen} aria-controls="mm-services" onClick={toggleServices} className={cn(row, on ? 'glass-active font-medium text-bone' : 'text-soft')}>
                      <Tick on={on} />
                      {index}
                      <span className="flex-1">
                        Services <sup className="label text-[9px] text-smoke">{pad(services.length)}</sup>
                      </span>
                      <span className="relative size-3" aria-hidden>
                        <span className="absolute top-1/2 left-0 h-px w-3 bg-current" />
                        <span className={cn('absolute top-1/2 left-0 h-px w-3 bg-current transition-transform duration-500 ease-[var(--ease-cut)]', !servicesOpen && 'rotate-90')} />
                      </span>
                    </button>
                    <ul ref={sub} id="mm-services" inert={!servicesOpen} className="ml-[3.1rem] overflow-hidden border-l border-line">
                      <li>
                        <TLink to="/services" label="Services" tabIndex={tab} className="flex min-h-10 items-center gap-2 px-3 text-[14px] font-medium text-bone">
                          All services <ArrowRight className="size-3 text-red" />
                        </TLink>
                      </li>
                      {services.map((s) => (
                        <li key={s.slug}>
                          <TLink to={`/services#${s.slug}`} label="Services" tabIndex={tab} className="flex min-h-10 items-center px-3 text-[14px] text-ash transition-colors duration-300 hover:text-bone">
                            {s.title}
                          </TLink>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }
              return (
                <li key={item.to} data-mm-item="">
                  <TLink
                    to={item.to}
                    label={item.label}
                    tabIndex={tab}
                    aria-current={on ? 'page' : undefined}
                    className={cn(row, 'group', on ? 'glass-active font-medium text-bone' : 'text-soft hover:text-bone')}
                  >
                    <Tick on={on} />
                    {index}
                    <span className="flex-1">{item.label}</span>
                    <ArrowRight className={cn('size-3.5 transition-[opacity,translate] duration-300', on ? 'text-red opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60')} />
                  </TLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div data-mm-item="" className="relative mt-2 border-t border-line px-1.5 pt-3 pb-1.5">
          <TLink
            to="/contact"
            label="Contact"
            tabIndex={tab}
            className="group flex h-12 items-center justify-center gap-2.5 rounded-full bg-red text-sm font-medium text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.25)]"
          >
            Start a project <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </TLink>
          <div className="mt-3 flex items-center justify-between px-2 py-1 text-[13px]">
            <span className="flex items-center gap-2 text-ash">
              <span className="size-1.5 animate-pulse rounded-full bg-red" /> Taking projects
            </span>
            <a href={`mailto:${site.email}`} tabIndex={tab} className="text-ash transition-colors hover:text-bone">
              {site.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
