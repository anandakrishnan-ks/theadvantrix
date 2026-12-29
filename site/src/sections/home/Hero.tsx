import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { appStore, whenPageReady } from '@/lib/store';
import { mediaUrl } from '@/lib/media';
import { asset } from '@/lib/base';
import { useLocalTime } from '@/hooks/useLocalTime';
import { site } from '@/data/site';
import { prefersReducedMotion } from '@/lib/utils';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight, ArrowUpRight, PlayIcon } from '@/components/ui/Arrow';

/**
 * One-screen hero over a full-bleed looping film. The video fills the frame
 * from the first paint (poster first, then playback); gradients keep the copy
 * legible. Scrolling away only moves transforms and opacity, so it stays on
 * the compositor and never leaves an empty screen behind.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const time = useLocalTime();

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const video = q('video')[0] as HTMLVideoElement;
      const reduce = prefersReducedMotion();

      // Decode frames only while the hero is on screen.
      const io = new IntersectionObserver(([entry]) => {
        if (reduce) return;
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
      io.observe(el);

      if (reduce) {
        video.pause();
        return () => io.disconnect();
      }

      const split = SplitText.create(q('[data-hero-line]'), { type: 'words', mask: 'words' });

      // Entrance — waits for the preloader.
      const intro = gsap.timeline({ paused: true });
      intro
        .fromTo(q('[data-hero-video]'), { scale: 1.12, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 2.4, ease: 'expo' }, 0)
        .from(split.words, { yPercent: 110, duration: 1.15, ease: 'expo', stagger: 0.06 }, 0.25)
        .from(q('[data-hero-fade]'), { autoAlpha: 0, y: 22, duration: 1, ease: 'expo', stagger: 0.08 }, 0.55);
      whenPageReady().then(() => intro.play());

      // Scroll away — copy lifts and fades, the film drifts slower (parallax).
      // scrub: true follows Lenis directly; a scrub delay on top of smooth
      // scrolling is what made the old hero feel laggy.
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
        .to(q('[data-hero-media]'), { yPercent: 22, scale: 1.05, duration: 1 }, 0)
        .to(q('[data-hero-out]'), { yPercent: -14, autoAlpha: 0, duration: 0.6 }, 0);

      return () => {
        io.disconnect();
        split.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="00" data-label="Index" className="relative h-svh min-h-[36rem] overflow-hidden bg-ink" aria-labelledby="hero-title">
      {/* Film: outer layer moves on scroll, inner layer plays the entrance */}
      <div data-hero-media="" className="absolute inset-0 will-change-transform">
        <div data-hero-video="" className="absolute inset-0">
          <video
            className="size-full object-cover object-[70%_50%] md:object-center"
            src={asset('video/hero-loop.mp4')}
            poster={mediaUrl('site/hero-loop', 1600)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden
          />
        </div>
      </div>

      {/* Legibility: overall dim, a directional fade behind the copy, a soft exit into the page */}
      <div className="pointer-events-none absolute inset-0 bg-ink/25" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10 md:bg-gradient-to-r md:from-ink/90 md:via-ink/45 md:to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" aria-hidden />
      <div className="hero-glow pointer-events-none absolute top-[12%] -left-[12%] size-[min(80vw,40rem)]" aria-hidden />
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />

      {/* Copy */}
      <div data-hero-out="" className="relative z-10 flex h-full flex-col justify-end px-page pt-28 pb-[max(6.5rem,13svh)] md:justify-center md:pb-0">
        <div className="max-w-[52rem]">
          <TLink
            to="/contact"
            label="Contact"
            data-hero-fade=""
            className="group inline-flex items-center gap-5 border-b border-line-strong pb-2.5 text-[13px] tracking-[0.02em] text-soft transition-colors duration-300 hover:border-bone hover:text-bone md:gap-8 md:text-sm"
          >
            <span>
              {site.location.city}, {site.location.region}
              <span className="hidden sm:inline"> · Digital marketing agency</span>
            </span>
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </TLink>

          <h1 id="hero-title" className="display mt-7 text-[clamp(2.75rem,6.4vw,6.25rem)] leading-[1.02] md:mt-9">
            <span data-hero-line="" className="block">
              We make
            </span>
            <span data-hero-line="" className="block">
              every second
            </span>
            <span data-hero-line="" className="block text-red">
              count.
            </span>
          </h1>

          <div className="mt-6 max-w-xl md:mt-9 lg:ml-[14%]">
            <p data-hero-fade="" className="text-lead text-ash">
              Branding, video, performance, SEO, social and AI — engineered by one team so your brand is <span className="text-bone">seen, chosen and remembered.</span>
            </p>
            <div data-hero-fade="" className="mt-7 flex flex-wrap items-center gap-3">
              <TLink
                to="/contact"
                label="Contact"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-red px-6 text-sm font-medium text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.25),0_10px_30px_rgb(218_23_23/0.28)] transition-colors duration-300 hover:bg-red-hot"
              >
                Start a project <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </TLink>
              <button
                type="button"
                onClick={() => appStore.set({ filmOpen: true })}
                className="glass-pill group inline-flex h-12 items-center gap-3 rounded-full pr-6 pl-2 text-sm font-medium text-bone"
                data-cursor="play"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-bone text-ink transition-colors duration-300 group-hover:bg-red group-hover:text-white">
                  <PlayIcon className="size-3" />
                </span>
                Watch our film
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer row */}
      <div data-hero-out="" className="label pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-page pb-6 text-ash" aria-hidden>
        <span className="flex items-center gap-3">
          <span className="relative block h-8 w-px overflow-hidden bg-line-strong">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_var(--ease-cut)_infinite] bg-red" />
          </span>
          Scroll
        </span>
        <span className="hidden text-right tabular-nums sm:block">
          <span className="text-bone">IST {time}</span> · {site.location.city}
        </span>
      </div>
    </section>
  );
}
