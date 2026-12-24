import { useRef, type ReactNode } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { whenPageReady } from '@/lib/store';
import { prefersReducedMotion } from '@/lib/utils';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TickGlyph } from '@/components/brand/Logo';

interface PageHeroProps {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}

/** Shared inner-page hero: label, giant headline rising char by char, intro, optional aside. */
export function PageHero({ index, label, title, intro, aside, children }: PageHeroProps) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.set(q('[data-hero-fade]'), { autoAlpha: 0, y: 24 });
      gsap.set(q('[data-hero-rule]'), { scaleX: 0 });
      whenPageReady().then(() => {
        gsap.to(q('[data-hero-rule]'), { scaleX: 1, duration: 1.4, ease: 'cut', delay: 0.1 });
        gsap.to(q('[data-hero-fade]'), { autoAlpha: 1, y: 0, duration: 1, ease: 'expo', stagger: 0.08, delay: 0.55 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative px-page pt-[clamp(8rem,22vh,14rem)] pb-[clamp(4rem,9vw,8rem)]">
      <div className="mb-10 flex items-center justify-between gap-6 md:mb-14">
        <div data-hero-fade="">
          <SectionLabel index={index}>{label}</SectionLabel>
        </div>
        <span data-hero-fade="" className="label hidden items-center gap-2 text-smoke md:flex">
          <TickGlyph className="text-red" /> The Advantrix
        </span>
      </div>
      <SplitReveal as="h1" type="chars" trigger="intro" stagger={0.02} className="display text-h1">
        {title}
      </SplitReveal>
      <div data-hero-rule="" className="mt-12 h-px origin-left bg-line-strong md:mt-16" aria-hidden />
      {(intro || aside) && (
        <div className="grid-page mt-10 gap-y-8 md:mt-12">
          {intro && (
            <div data-hero-fade="" className="col-span-12 text-lead text-ash md:col-span-6">
              {intro}
            </div>
          )}
          {aside && (
            <div data-hero-fade="" className="col-span-12 md:col-span-5 md:col-start-8">
              {aside}
            </div>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
