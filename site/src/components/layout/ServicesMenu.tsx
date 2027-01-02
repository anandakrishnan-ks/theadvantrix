import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation } from 'react-router';
import { gsap, useGSAP } from '@/lib/gsap';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { cn, pad, prefersReducedMotion } from '@/lib/utils';
import { Img } from '@/components/ui/Img';
import { HudCorners } from '@/components/ui/Hud';
import { RollText } from '@/components/ui/RollText';
import { ArrowRight } from '@/components/ui/Arrow';
import { TLink } from './Transition';

const COUNT = pad(services.length);

/*
 * Preview wipe: a parallelogram whose leading edge runs at the logo's 59° leg.
 * Over a 4:5 card the edge's horizontal run is h / tan(59°) ≈ 75% of the width,
 * and both ends travel the same distance, so the edge stays parallel throughout.
 */
const WIPE_FROM = 'polygon(0% 0%, 0% 0%, -75% 100%, -75% 100%)';
const WIPE_TO = 'polygon(0% 0%, 175% 0%, 100% 100%, -75% 100%)';

function Chevron({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={cn('size-3', className)} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="m3 4.5 3 3 3-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * "Services" in the pill nav and its panel. The panel is positioned against
 * the pill (the nearest positioned ancestor), so it sits centred under it.
 */
export function ServicesMenu({ className }: { className: string }) {
  const [open, setOpen] = useState(false);
  const [armed, setArmed] = useState(false); // preview images mount on first intent
  const [idx, setIdx] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const code = useRef<HTMLSpanElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const shown = useRef(0);
  const depth = useRef(2);
  const timer = useRef(0);
  const { pathname } = useLocation();

  // Open: the red line leads, the panel unfolds from it, rows and preview follow.
  useGSAP(
    () => {
      const q = gsap.utils.selector(panel);
      const k = prefersReducedMotion() ? 0.01 : 1;
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'expo' } })
        .set(panel.current, { visibility: 'visible' })
        .fromTo(q('[data-sp-line]'), { scaleX: 0 }, { scaleX: 1, duration: 0.5 * k, ease: 'cut' }, 0)
        .fromTo(q('[data-sp-shadow]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 * k }, 0.1 * k)
        .fromTo(q('[data-sp-body]'), { clipPath: 'inset(0% 0% 100% 0% round 22px)', y: -6 }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', y: 0, duration: 0.8 * k }, 0.12 * k)
        .fromTo(q('[data-sp-row]'), { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.55 * k, stagger: 0.035 * k }, 0.2 * k)
        .fromTo(q('[data-sp-card]'), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.8 * k }, 0.22 * k)
        .fromTo(q('[data-sp-foot]'), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5 * k }, 0.36 * k);
    },
    { scope: wrap },
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      t.timeScale(1).play();
      requestAnimationFrame(() => placeMarker(shown.current, true));
    } else if (t.progress() > 0) t.timeScale(1.9).reverse();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      wrap.current?.querySelector<HTMLElement>('[aria-controls="services-menu"]')?.focus();
    };
    // Close on a real scroll only; smooth scrolling can emit tiny settling events.
    const startY = window.scrollY;
    const scroll = () => Math.abs(window.scrollY - startY) > 48 && setOpen(false);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    window.addEventListener('scroll', scroll, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
      window.removeEventListener('scroll', scroll);
    };
  }, [open]);

  const rows = () => Array.from(panel.current?.querySelectorAll<HTMLElement>('[data-sp-row]') ?? []);

  function placeMarker(i: number, instant = false) {
    const row = rows()[i];
    const m = marker.current;
    if (!row || !m) return;
    const y = row.offsetTop + (row.offsetHeight - m.offsetHeight) / 2;
    gsap.to(m, { y, duration: instant || prefersReducedMotion() ? 0 : 0.5, ease: 'expo', overwrite: true });
  }

  function select(i: number) {
    setIdx(i);
    placeMarker(i);
    if (i === shown.current) return;
    shown.current = i;
    const reduce = prefersReducedMotion();
    const layer = layers.current[i];
    if (layer) {
      gsap.set(layer, { zIndex: ++depth.current });
      gsap.fromTo(layer, { clipPath: WIPE_FROM }, { clipPath: WIPE_TO, duration: reduce ? 0 : 0.85, ease: 'expo', overwrite: true });
      const img = layer.querySelector('img');
      if (img && !reduce) gsap.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.3, ease: 'expo', overwrite: true });
    }
    if (code.current) gsap.to(code.current, { duration: reduce ? 0 : 0.6, scrambleText: { text: services[i].code, chars: '0123456789—/', speed: 0.7 }, overwrite: true });
  }

  const focusRow = (i: number) => {
    const r = rows();
    r[(i + r.length) % r.length]?.focus();
  };

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowDown') return;
    e.preventDefault();
    setArmed(true);
    setOpen(true);
    window.setTimeout(() => focusRow(shown.current), 60);
  };

  const onListKey = (e: KeyboardEvent) => {
    const r = rows();
    const at = r.indexOf(document.activeElement as HTMLElement);
    if (at < 0) return;
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: r.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    focusRow(next);
  };

  const enter = () => {
    setArmed(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), 90); // a little intent, so passing over does not flash it
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 220);
  };

  const s = services[idx];

  return (
    <div
      ref={wrap}
      onPointerEnter={(e) => e.pointerType === 'mouse' && enter()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && leave()}
      onFocus={() => setArmed(true)}
      onBlur={(e) => !wrap.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => {
          setArmed(true);
          setOpen((o) => !o);
        }}
        onKeyDown={onTriggerKey}
        className={className}
      >
        <RollText>Services</RollText>
        <sup className="label -ml-0.5 text-[9px] text-smoke">{COUNT}</sup>
        <Chevron className={cn('transition-transform duration-500 ease-[var(--ease-cut)]', open && 'rotate-180')} />
      </button>

      <div ref={panel} className="invisible absolute top-full left-1/2 z-10 w-[40rem] -translate-x-1/2 pt-3">
        <div data-sp-shadow="" className="absolute inset-x-3 top-6 bottom-0 rounded-[22px] shadow-[0_30px_70px_-12px_rgb(0_0_0/0.7)]" aria-hidden />
        <span data-sp-line="" className="absolute top-3 right-7 left-7 z-10 h-px origin-left bg-red" aria-hidden />

        <div data-sp-body="" id="services-menu" className="theme-dark glass-panel relative overflow-hidden rounded-[22px]">
          <div className="grid grid-cols-[1fr_15rem] gap-2 p-2">
            <div className="py-2">
              <p className="label flex items-baseline justify-between px-4 pb-2 text-smoke">
                <span>What we do</span>
                <span>
                  <span className="text-red-hot">{COUNT}</span> disciplines · one team
                </span>
              </p>
              <ul className="relative" onKeyDown={onListKey}>
                <span ref={marker} className="absolute top-0 left-2.5 h-4 w-[3px] -skew-x-[31deg] bg-red" aria-hidden />
                {services.map((item, i) => (
                  <li key={item.slug}>
                    <TLink
                      to={`/services/${item.slug}`}
                      label="Services"
                      data-sp-row=""
                      onPointerEnter={() => select(i)}
                      onFocus={() => select(i)}
                      className={cn(
                        'flex items-center gap-4 rounded-xl py-2 pr-3 pl-7 text-[13.5px] transition-colors duration-300 outline-offset-[-2px]',
                        i === idx ? 'bg-white/[0.05] text-bone' : 'text-ash',
                      )}
                    >
                      <span className={cn('label w-5 shrink-0 tabular-nums transition-colors duration-300', i === idx ? 'text-red-hot' : 'text-smoke')}>{pad(i + 1)}</span>
                      <span className={cn('flex-1 transition-transform duration-500 ease-[var(--ease-out-expo)]', i === idx && 'translate-x-1')}>{item.title}</span>
                      <ArrowRight className={cn('size-3.5 text-red transition-[opacity,translate] duration-300', i === idx ? 'opacity-100' : '-translate-x-1.5 opacity-0')} />
                    </TLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Preview */}
            <div data-sp-card="" className="relative overflow-hidden rounded-2xl bg-coal" aria-hidden>
              <div className="absolute inset-0 isolate">
                {services.map((item, i) => (
                  <div key={item.slug} ref={(el) => void (layers.current[i] = el)} className="absolute inset-0" style={{ zIndex: i === 0 ? 2 : 1 }}>
                    {armed && <Img src={item.media} alt="" fill sizes="240px" />}
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
              <HudCorners className="inset-3" />
              <div className="label absolute inset-x-0 top-0 flex justify-between p-4 text-bone">
                <span ref={code} className="tabular-nums">
                  {services[0].code}
                </span>
                <span className="text-ash">{s.short}</span>
              </div>
              <div key={idx} className="rise-in absolute inset-x-0 bottom-0 p-4">
                <p className="text-[13px] leading-snug text-soft">{s.summary}</p>
                <p className="label mt-3 flex items-center gap-2 text-bone">
                  Explore <ArrowRight className="size-3 text-red" />
                </p>
              </div>
            </div>
          </div>

          <div data-sp-foot="" className="hatch flex items-center justify-between gap-4 border-t border-line px-5 py-3 text-[13px]">
            <TLink to="/services" label="Services" className="group inline-flex items-center gap-2 font-medium text-bone">
              <RollText>All services</RollText>
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </TLink>
            <span className="flex items-center gap-2 text-ash">
              <span className="size-1.5 animate-pulse rounded-full bg-red" />
              {site.replyPromise}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
