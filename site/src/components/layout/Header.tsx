import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { appStore, useApp } from '@/lib/store';
import { isCurrent } from '@/lib/nav';
import { cn, prefersReducedMotion } from '@/lib/utils';
import { navigation } from '@/data/site';
import { LogoLockup } from '@/components/brand/Logo';
import { ArrowRight } from '@/components/ui/Arrow';
import { RollText } from '@/components/ui/RollText';
import { ServicesMenu } from './ServicesMenu';
import { TLink } from './Transition';

/** Pages in the centre pill; Contact is the button on the right. */
const pillLinks = navigation.filter((n) => n.to !== '/contact');

const item = 'group relative z-10 inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] transition-colors duration-300';

/**
 * The centre pill. One glass highlight glides to whatever you point at and
 * settles back on the current page; a red tick cut at the logo's 59° leg rides
 * under it. The pill's bottom edge fills red as you read down the page.
 */
function PillNav({ pathname }: { pathname: string }) {
  const list = useRef<HTMLUListElement>(null);
  const glider = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const moveTo = useRef<(el: Element | null, instant?: boolean) => void>(() => {});

  useGSAP(
    () => {
      const g = glider.current!;
      const reduce = prefersReducedMotion();
      moveTo.current = (el, instant = false) => {
        if (!(el instanceof HTMLElement)) {
          gsap.to(g, { autoAlpha: 0, duration: 0.25, overwrite: 'auto' });
          return;
        }
        const to = { x: el.offsetLeft, width: el.offsetWidth };
        const hidden = Number(gsap.getProperty(g, 'opacity')) < 0.05;
        if (instant || hidden || reduce) {
          gsap.set(g, to);
          gsap.to(g, { autoAlpha: 1, duration: instant ? 0 : 0.25, overwrite: 'auto' });
        } else {
          gsap.to(g, { ...to, autoAlpha: 1, duration: 0.6, ease: 'expo', overwrite: 'auto' });
        }
      };

      const setBar = gsap.quickSetter(bar.current, 'scaleX');
      const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => setBar(self.progress) });
      return () => st.kill();
    },
    { scope: list },
  );

  const current = () => list.current?.querySelector('[data-current="true"]') ?? null;

  // Settle on the current page now, after the web font swaps in, and on resize.
  useEffect(() => {
    const place = () => moveTo.current(current(), true);
    place();
    document.fonts?.ready.then(place);
    const ro = new ResizeObserver(place);
    ro.observe(list.current!);
    return () => ro.disconnect();
  }, [pathname]);

  return (
    <ul
      ref={list}
      className="relative flex items-center gap-0.5 rounded-full p-1"
      onPointerLeave={() => moveTo.current(current())}
      onBlur={(e) => !list.current?.contains(e.relatedTarget as Node) && moveTo.current(current())}
    >
      {/* The glass lives on its own layer: an element with backdrop-filter becomes the
          "backdrop root" for everything inside it, so the Services panel could only
          blur the pill, not the page, if the list itself carried the blur. */}
      <span className="glass-pill pointer-events-none absolute inset-0 rounded-full" aria-hidden />
      <span ref={glider} className="glass-active absolute top-1 bottom-1 left-0 rounded-full opacity-0" aria-hidden>
        <span className="absolute bottom-[3px] left-1/2 h-[2px] w-3 -translate-x-1/2 -skew-x-[31deg] bg-red" />
      </span>
      <span ref={bar} className="pointer-events-none absolute inset-x-6 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-red/10 via-red to-red" aria-hidden />

      {pillLinks.map((link) => {
        const on = isCurrent(link.to, pathname);
        const cls = cn(item, on ? 'font-medium text-bone' : 'text-soft hover:text-bone');
        return (
          <li key={link.to} data-current={on} onPointerEnter={(e) => moveTo.current(e.currentTarget)} onFocus={(e) => moveTo.current(e.currentTarget)}>
            {link.to === '/services' ? (
              <ServicesMenu className={cls} />
            ) : (
              <TLink to={link.to} label={link.label} aria-current={on ? 'page' : undefined} className={cls}>
                <RollText>{link.label}</RollText>
              </TLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Fixed header: logo · glass pill of pages (desktop) · "Contact us" · menu
 * button (below 1024px, opens the floating MobileMenu card).
 * Hides on scroll down, returns on scroll up; stays put while the menu is open.
 */
export function Header() {
  const ref = useRef<HTMLElement>(null);
  const menuOpen = useApp((s) => s.menuOpen);
  const introDone = useApp((s) => s.introDone);
  const { pathname } = useLocation();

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

  const toggle = () => appStore.set({ menuOpen: !appStore.get().menuOpen });

  return (
    <header
      ref={ref}
      data-scrolled="false"
      data-tone="dark"
      data-menu={menuOpen ? 'open' : 'closed'}
      className="site-header group/header fixed inset-x-0 top-0 z-[110] px-page text-bone transition-[color] duration-500"
    >
      <div className="relative flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <div data-head-item="">
          {/* Once scrolled, the logo gets its own glass pill (no full-width band that would
              wash over the page). The negative margin keeps the logo exactly where it was. */}
          <TLink to="/" label="Home" className="relative -ml-4 flex h-11 items-center rounded-full px-4" aria-label="The Advantrix — home">
            <span
              className={cn(
                'glass-pill absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-data-[scrolled=true]/header:opacity-100',
                menuOpen && 'opacity-0!',
              )}
              aria-hidden
            />
            <LogoLockup className="relative" />
          </TLink>
        </div>

        <nav data-head-item="" aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <PillNav pathname={pathname} />
        </nav>

        <div className="flex items-center gap-2.5">
          <div data-head-item="" className="hidden sm:block">
            {/* The red dot behind the arrow floods the pill on hover */}
            <TLink
              to="/contact"
              label="Contact"
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className="glass-pill group relative isolate inline-flex h-10 items-center gap-2.5 overflow-hidden rounded-full pr-1.5 pl-5 text-[13px] font-medium"
            >
              <span
                className="absolute top-1/2 right-1.5 -z-10 size-7 -translate-y-1/2 rounded-full bg-red transition-transform duration-600 ease-[var(--ease-cut)] group-hover:scale-[9.5] group-focus-visible:scale-[9.5] motion-reduce:transition-none"
                aria-hidden
              />
              <span className="transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
                <RollText>Contact us</RollText>
              </span>
              <span className="flex size-7 items-center justify-center text-white">
                <ArrowRight className="size-3 transition-transform duration-500 ease-[var(--ease-cut)] group-hover:-rotate-45" />
              </span>
            </TLink>
          </div>
          <div data-head-item="" className="lg:hidden">
            <button
              type="button"
              onClick={toggle}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="glass-pill group relative flex size-11 items-center justify-center rounded-full"
            >
              {/* Closed: two strokes of unequal length. Open: they cross at the logo's 45° and 59°. */}
              <span
                className={cn(
                  'absolute h-[1.5px] rounded-full bg-current transition-[transform,width] duration-500 ease-[var(--ease-cut)]',
                  menuOpen ? 'w-[18px] rotate-45' : 'w-[18px] -translate-y-[3.5px]',
                )}
              />
              <span
                className={cn(
                  'absolute h-[1.5px] rounded-full bg-current transition-[transform,width] duration-500 ease-[var(--ease-cut)]',
                  menuOpen ? 'w-[18px] -rotate-[59deg]' : 'w-2.5 translate-x-[4px] translate-y-[3.5px] group-hover:w-[18px] group-hover:translate-x-0',
                )}
              />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
