import { useRef, type ReactNode } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/utils';
import type { MediaKey } from '@/lib/media';
import { Img } from '@/components/ui/Img';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight } from '@/components/ui/Arrow';
import { founders } from '@/data/site';
import { asset } from '@/lib/base';

function Pill({ src, video }: { src: MediaKey; video?: string }) {
  return (
    <span data-pill="" className="relative mx-[0.12em] inline-block h-[0.78em] w-[2.1em] -translate-y-[0.04em] overflow-hidden rounded-full align-middle">
      {video ? (
        <video className="absolute inset-0 size-full object-cover" src={video} muted loop playsInline autoPlay preload="none" aria-hidden />
      ) : (
        <Img src={src} alt="" fill sizes="120px" />
      )}
    </span>
  );
}

const W = ({ children }: { children: ReactNode }) => <>{children}</>;

/** Manifesto — the paragraph lights up word by word; small media pills open inside the sentence. */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const text = el.querySelector<HTMLElement>('[data-manifesto]')!;
      if (prefersReducedMotion()) return;
      const split = SplitText.create(text, { type: 'words', wordsClass: 'mf-word' });
      gsap.set(split.words, { opacity: 0.14 });
      gsap.to(split.words, {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: text, start: 'top 78%', end: 'bottom 55%', scrub: 0.8 },
      });
      gsap.utils.toArray<HTMLElement>('[data-pill]', el).forEach((pill) => {
        gsap.fromTo(
          pill,
          { width: 0, marginInline: 0 },
          { width: '2.1em', marginInline: '0.12em', ease: 'expo', duration: 1.2, scrollTrigger: { trigger: pill, start: 'top 72%', toggleActions: 'play none none reverse' } },
        );
      });
      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} data-section="01" data-label="The agency" className="relative px-page py-section" aria-labelledby="manifesto-title">
      <div className="grid-page gap-y-12">
        <div className="col-span-12 flex flex-col justify-between gap-10 lg:col-span-3">
          <div>
            <SectionLabel index="01">The agency</SectionLabel>
            <h2 id="manifesto-title" className="sr-only">
              About The Advantrix
            </h2>
          </div>
          <div className="hidden space-y-5 lg:block">
            <p className="label text-smoke">Founded by</p>
            <ul className="space-y-1 text-sm text-ash">
              {founders.map((f) => (
                <li key={f.name}>
                  <span className="text-bone">{f.name}</span> — {f.role.replace('Co-Founder & ', '')}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-9">
          <p data-manifesto="" className="font-display text-statement font-light tracking-[-0.025em] text-bone">
            <W>We are four friends who started The Advantrix to give businesses </W>
            <span className="text-red">one partner</span>
            <W> for everything digital. Strategy, design, film </W>
            <Pill src="production/sm-hero" video={asset('video/hero-loop.mp4')} />
            <W> and code sit in the same room — so a logo becomes a website, </W>
            <Pill src="projects/starglass/sg-hero" />
            <W> a website becomes a campaign, and nothing gets lost </W>
            <W>between agencies. </W>
            <Pill src="services/ai-integration" />
          </p>
          <div className="mt-14 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
            <SplitReveal as="p" className="max-w-md text-ash">
              We still work on every project ourselves. That is the advantage: the people you brief are the people who build.
            </SplitReveal>
            <TLink to="/about" label="About" className="group inline-flex items-center gap-3 font-medium">
              <span className="link-line">Meet the founders</span>
              <span className="flex size-10 items-center justify-center rounded-full border border-line-strong transition-colors duration-500 group-hover:border-red group-hover:bg-red">
                <ArrowRight />
              </span>
            </TLink>
          </div>
        </div>
      </div>
    </section>
  );
}
