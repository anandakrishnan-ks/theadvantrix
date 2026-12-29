import { createContext, forwardRef, useCallback, useContext, useEffect, useImperativeHandle, useRef, type MouseEvent, type ReactNode } from 'react';
import { Link, useLocation, useNavigate, type LinkProps } from 'react-router';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { appStore } from '@/lib/store';
import { scrollToTarget, scrollToTop } from '@/lib/scroll';
import { prefersReducedMotion } from '@/lib/utils';
import { LogoMark } from '@/components/brand/Logo';
import { preloadRoute } from '@/routes';

interface WipeHandle {
  cover: (label?: string) => Promise<void>;
  uncover: () => Promise<void>;
}

const TransitionCtx = createContext<{ go: (to: string, label?: string) => void }>({ go: () => {} });
export const useTransition = () => useContext(TransitionCtx);

const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));

/** Routes all internal navigation through the logo-angle wipe. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const wipe = useRef<WipeHandle>(null);
  const busy = useRef(false);
  const committed = useRef<(() => void) | null>(null);
  const pathRef = useRef(location.pathname);
  const internal = useRef(false);

  // Resolve the pending navigation once the new route has committed; handle back/forward.
  useEffect(() => {
    pathRef.current = location.pathname;
    if (committed.current) {
      committed.current();
      committed.current = null;
    } else if (!internal.current) {
      scrollToTop(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    internal.current = false;
  }, [location.key, location.pathname]);

  const go = useCallback(
    async (to: string, label?: string) => {
      if (busy.current) return;
      const [path, hash] = to.split('#');
      const targetPath = path || pathRef.current;
      if (targetPath === pathRef.current) {
        appStore.set({ menuOpen: false });
        if (hash) scrollToTarget(`#${hash}`);
        else scrollToTop(false);
        return;
      }
      if (prefersReducedMotion() || !wipe.current) {
        internal.current = true;
        appStore.set({ menuOpen: false });
        await preloadRoute(to);
        navigate(to);
        scrollToTop(true);
        return;
      }
      busy.current = true;
      appStore.set({ transitioning: true });
      await Promise.all([wipe.current.cover(label), preloadRoute(to)]);
      appStore.set({ menuOpen: false });
      const done = new Promise<void>((r) => (committed.current = r));
      internal.current = true;
      navigate(to);
      await done;
      scrollToTop(true);
      await frame();
      await frame();
      ScrollTrigger.refresh();
      appStore.set({ transitioning: false });
      await wipe.current.uncover();
      busy.current = false;
      if (hash) scrollToTarget(`#${hash}`);
    },
    [navigate],
  );

  return (
    <TransitionCtx.Provider value={{ go }}>
      {children}
      <Wipe ref={wipe} />
    </TransitionCtx.Provider>
  );
}

type TLinkProps = Omit<LinkProps, 'to'> & { to: string; label?: string };

/** Drop-in <Link> that plays the page transition. Modifier-clicks keep native behaviour. */
export function TLink({ to, label, onClick, onMouseEnter, onFocus, children, ...rest }: TLinkProps) {
  const { go } = useTransition();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(to, label);
  };
  return (
    <Link
      to={to}
      onClick={handle}
      onMouseEnter={(e) => (preloadRoute(to), onMouseEnter?.(e))}
      onFocus={(e) => (preloadRoute(to), onFocus?.(e))}
      {...rest}
    >
      {children}
    </Link>
  );
}

/** Three bands at the logo's 59° leg angle: red, graphite, black. */
const Wipe = forwardRef<WipeHandle>(function Wipe(_, ref) {
  const root = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.set(root.current!.querySelectorAll('[data-band]'), { skewX: -31, xPercent: 105 });
  }, []);

  useImperativeHandle(ref, () => ({
    cover: (label) =>
      new Promise<void>((resolve) => {
        const el = root.current!;
        const bands = el.querySelectorAll('[data-band]');
        if (labelRef.current) labelRef.current.textContent = label ?? '';
        gsap.killTweensOf(bands);
        gsap
          .timeline({ onComplete: resolve })
          .set(el, { visibility: 'visible' })
          .fromTo(bands, { xPercent: 105 }, { xPercent: 0, duration: 0.85, ease: 'cut', stagger: 0.09 })
          .fromTo(el.querySelector('[data-wipe-content]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'expo' }, '-=0.2');
      }),
    uncover: () =>
      new Promise<void>((resolve) => {
        const el = root.current!;
        const bands = Array.from(el.querySelectorAll('[data-band]')).reverse();
        gsap
          .timeline({ onComplete: () => (gsap.set(el, { visibility: 'hidden' }), resolve()) })
          .to(el.querySelector('[data-wipe-content]'), { autoAlpha: 0, y: -10, duration: 0.25, ease: 'power2.in' })
          .to(bands, { xPercent: -105, duration: 0.9, ease: 'cut', stagger: 0.08 }, '<0.05');
      }),
  }));

  return (
    <div ref={root} className="invisible fixed inset-0 z-[120] overflow-hidden" aria-hidden>
      {['bg-red', 'bg-graphite', 'bg-ink'].map((c) => (
        <div
          key={c}
          data-band=""
          className={`absolute top-0 h-full ${c}`}
          style={{ left: '-36vh', width: 'calc(100vw + 72vh)' }}
        />
      ))}
      <div data-wipe-content="" className="invisible absolute inset-0 flex flex-col items-center justify-center gap-5">
        <LogoMark className="h-8 w-auto" />
        <span ref={labelRef} className="label text-ash" />
      </div>
    </div>
  );
});
