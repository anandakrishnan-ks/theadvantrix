import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { appStore, useApp } from '@/lib/store';
import { cn } from '@/lib/utils';
import { navigation } from '@/data/site';
import { services } from '@/data/services';
import { LogoLockup } from '@/components/brand/Logo';
import { ArrowRight } from '@/components/ui/Arrow';
import { TLink } from './Transition';

/** True when `to` is the current page or one of its children (/work → /work/fair). */
export const isCurrent = (to: string, pathname: string) =>
  to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

/** Pages in the centre pill; Contact is the button on the right. */
const pillLinks = navigation.filter((n) => n.to !== '/contact');

const pillItem = 'inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-[13px] transition-colors duration-300';
const pillIdle = 'text-soft hover:text-bone';
const pillOn = 'glass-active font-medium text-bone';

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={cn('size-3', className)} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="m3 4.5 3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** "Services" with a dropdown of every service. Opens on hover, click or keyboard. */
function ServicesMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      wrap.current?.querySelector('button')?.focus();
    };
    const scroll = () => setOpen(false);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    window.addEventListener('scroll', scroll, { passive: true, once: true });
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
      window.removeEventListener('scroll', scroll);
    };
  }, [open]);

  const enter = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    timer.current = window.setTimeout(() => setOpen(false), 180);
  };

  return (
    <div
      ref={wrap}
      className="relative"
      onPointerEnter={(e) => e.pointerType === 'mouse' && enter()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
      onBlur={(e) => !wrap.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => !o)}
        className={cn(pillItem, active ? pillOn : pillIdle)}
      >
        Services <Chevron className={cn('transition-transform duration-300', open && 'rotate-180')} />
      </button>

      <div
        id="services-menu"
        data-open={open}
        className={cn(
          'theme-dark glass-panel absolute top-full left-1/2 mt-3 w-[17rem] -translate-x-1/2 rounded-2xl p-2',
          'transition-[opacity,translate,visibility] duration-300 ease-[var(--ease-out-expo)]',
          'before:absolute before:inset-x-0 before:-top-3 before:h-3', // hover bridge across the gap
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1.5 opacity-0',
        )}
      >
        <TLink to="/services" label="Services" className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-bone transition-colors hover:bg-white/[0.06]">
          All services
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </TLink>
        <div className="mx-3 my-1.5 h-px bg-line" />
        <ul>
          {services.map((s, i) => (
            <li key={s.slug}>
              <TLink
                to={`/services#${s.slug}`}
                label="Services"
                className="flex items-baseline gap-3 rounded-xl px-3 py-2 text-[13px] text-ash transition-colors hover:bg-white/[0.06] hover:text-bone"
              >
                <span className="label w-4 shrink-0 text-smoke tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </TLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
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
      <div
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 -bottom-6 -z-10 bg-gradient-to-b from-[color-mix(in_srgb,var(--color-ink)_94%,transparent)] via-[color-mix(in_srgb,var(--color-ink)_72%,transparent)] to-transparent opacity-0 transition-opacity duration-500 group-data-[scrolled=true]/header:opacity-100',
          menuOpen && 'opacity-0!',
        )}
      />
      <div className="relative flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <div data-head-item="">
          <TLink to="/" label="Home" className="flex items-center py-2" aria-label="The Advantrix — home">
            <LogoLockup />
          </TLink>
        </div>

        <nav data-head-item="" aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
          <ul className="glass-pill flex items-center gap-0.5 rounded-full p-1">
            {pillLinks.map((item) => {
              const on = isCurrent(item.to, pathname);
              return (
                <li key={item.to}>
                  {item.to === '/services' ? (
                    <ServicesMenu active={on} />
                  ) : (
                    <TLink to={item.to} label={item.label} aria-current={on ? 'page' : undefined} className={cn(pillItem, on ? pillOn : pillIdle)}>
                      {item.label}
                    </TLink>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <div data-head-item="" className="hidden sm:block">
            <TLink
              to="/contact"
              label="Contact"
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className="glass-pill group inline-flex h-10 items-center gap-2 rounded-full pr-4 pl-5 text-[13px] font-medium"
            >
              Contact us
              <span className="flex size-5 items-center justify-center rounded-full bg-red text-white transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="size-3" />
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
              className="glass-pill relative flex size-11 items-center justify-center rounded-full"
            >
              <span className={cn('absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[var(--ease-cut)]', menuOpen ? 'rotate-45' : '-translate-y-[3.5px]')} />
              <span className={cn('absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-500 ease-[var(--ease-cut)]', menuOpen ? '-rotate-45' : 'translate-y-[3.5px]')} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
