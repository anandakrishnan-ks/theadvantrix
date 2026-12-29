import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { appStore } from '@/lib/store';
import { mediaUrl } from '@/lib/media';
import { site } from '@/data/site';
import { isTouchDevice, prefersReducedMotion } from '@/lib/utils';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Marquee } from '@/components/ui/Marquee';
import { Magnetic } from '@/components/motion/Magnetic';
import { TLink } from '@/components/layout/Transition';
import { ArrowUpRight, PlayIcon } from '@/components/ui/Arrow';
import { TickGlyph } from '@/components/brand/Logo';
import { asset } from '@/lib/base';

const FORMATS = ['Ad films', 'Brand films', 'Reels', 'Product films', 'Corporate films', 'Cinematic campaigns', 'Social content'];

/**
 * Production chapter (SAN Media Company): the film starts as an inset frame
 * and opens to full-bleed while the two halves of the headline part.
 */
export function FilmChapter() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const video = q('video')[0] as HTMLVideoElement;
      const allowVideo = !isTouchDevice();
      const vst = ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          if (!allowVideo) return;
          if (self.isActive) {
            if (video.preload === 'none') video.preload = 'auto';
            video.play().catch(() => {});
          } else video.pause();
        },
      });
      if (prefersReducedMotion()) {
        gsap.set(q('[data-film-frame]'), { clipPath: 'none' });
        return () => vst.kill();
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: q('[data-film-pin]')[0], start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      });
      tl.fromTo(q('[data-film-frame]'), { clipPath: 'inset(22% 24% 22% 24% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.6, ease: 'power2.inOut' }, 0)
        .fromTo(q('[data-film-media]'), { scale: 1.3 }, { scale: 1, duration: 0.6 }, 0)
        .to(q('[data-film-left]'), { xPercent: -60, autoAlpha: 0, duration: 0.45 }, 0.05)
        .to(q('[data-film-right]'), { xPercent: 60, autoAlpha: 0, duration: 0.45 }, 0.05)
        .fromTo(q('[data-film-shade]'), { autoAlpha: 0 }, { autoAlpha: 0.45, duration: 0.3 }, 0.35)
        .from(q('[data-film-copy] > *'), { y: 40, autoAlpha: 0, stagger: 0.05, duration: 0.2 }, 0.55);
      return () => vst.kill();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="production" data-section="04" data-label="Production" className="relative" aria-labelledby="film-title">
      <div data-film-pin="" className="relative h-[240vh] motion-reduce:h-auto">
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:relative">
        <div data-film-frame="" className="absolute inset-0 overflow-hidden" style={{ clipPath: 'inset(22% 24% 22% 24% round 24px)' }}>
          <div data-film-media="" className="absolute inset-0">
            <video
              className="size-full object-cover"
              src={asset('video/film.mp4')}
              poster={mediaUrl('production/sm-production', 1600)}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden
            />
          </div>
          <div data-film-shade="" className="absolute inset-0 bg-ink opacity-0" />
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-page">
          <h2 id="film-title" className="display flex w-full justify-between text-[clamp(1.75rem,3.4vw,3.75rem)] leading-[1.02]">
            <span data-film-left="" className="block">
              Films
              <br />
              produced
            </span>
            <span data-film-right="" className="block text-right">
              with <span className="text-red">SAN</span>
              <br />
              Media Co.
            </span>
          </h2>
        </div>

        <div className="absolute top-[18vh] left-[var(--spacing-page)] md:top-[14vh]">
          <SectionLabel index="04">Production partner</SectionLabel>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <Magnetic strength={0.45}>
            <button
              type="button"
              onClick={() => appStore.set({ filmOpen: true })}
              data-cursor="play"
              className="group flex size-28 items-center justify-center rounded-full border border-bone/40 bg-ink/30 backdrop-blur-md transition-colors duration-500 hover:border-red hover:bg-red md:size-36"
              aria-label="Play the brand film"
            >
              <span data-magnetic-label="" className="flex flex-col items-center gap-2">
                <PlayIcon className="size-5" />
                <span className="label">Play film</span>
              </span>
            </button>
          </Magnetic>
        </div>

        <div data-film-copy="" className="absolute inset-x-0 bottom-0 grid-page items-end gap-y-6 px-page pb-[9vh]">
          <p className="col-span-12 max-w-xl text-lead text-bone md:col-span-6">
            Every film, ad and reel we deliver is produced with <span className="text-red-hot">{site.partner.name}</span> — directors, cinematographers, colourists and editors under one roof in {site.partner.city}.
          </p>
          <div className="col-span-12 flex flex-wrap gap-4 md:col-span-5 md:col-start-8 md:justify-end">
            <TLink to="/production" label="Production" className="group inline-flex h-12 items-center gap-3 rounded-full bg-bone px-6 font-medium text-ink transition-colors hover:bg-red hover:text-white">
              See production work <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
            </TLink>
          </div>
        </div>
      </div>
      </div>

      <div className="border-y border-line bg-ink py-5">
        <Marquee duration={36}>
          {FORMATS.map((f) => (
            <span key={f} className="flex items-center gap-8 pr-8 font-display text-xl font-light md:text-2xl">
              {f}
              <TickGlyph className="h-4 text-red md:h-5" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
