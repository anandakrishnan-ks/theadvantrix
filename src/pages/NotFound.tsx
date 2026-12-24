import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { whenPageReady } from '@/lib/store';
import { navigation } from '@/data/site';
import { prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight } from '@/components/ui/Arrow';

export default function NotFound() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.set(q('[data-nf]'), { yPercent: 110 });
      gsap.set(q('[data-nf-line]'), { scaleX: 0 });
      whenPageReady().then(() => {
        gsap.to(q('[data-nf]'), { yPercent: 0, duration: 1.2, ease: 'expo', stagger: 0.08 });
        gsap.to(q('[data-nf-line]'), { scaleX: 1, duration: 1.1, ease: 'cut', delay: 0.4 });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} className="relative flex min-h-svh flex-col justify-center overflow-hidden px-page pt-32 pb-20">
      <Seo title="Page not found" path="/404" description="This page is off the line. Head back to The Advantrix home page." />
      <span data-nf-line="" className="pointer-events-none absolute top-1/2 left-1/2 h-[2px] w-[160vmax] origin-center -translate-x-1/2 -rotate-45 bg-red" aria-hidden />
      <div className="relative overflow-hidden">
        <p data-nf="" className="font-display text-[clamp(8rem,32vw,30rem)] leading-[0.8] font-black tracking-[-0.06em] stretch-wide">
          404
        </p>
      </div>
      <div className="relative mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="overflow-hidden">
          <h1 data-nf="" className="display text-h3">
            Off the line.
          </h1>
        </div>
        <nav aria-label="Helpful links" className="flex flex-wrap gap-x-6 gap-y-3">
          {navigation.map((n) => (
            <TLink key={n.to} to={n.to} label={n.label} className="group inline-flex items-center gap-2 text-ash hover:text-bone">
              <span className="link-line">{n.label}</span>
              {n.to === '/' && <ArrowRight className="size-3.5" />}
            </TLink>
          ))}
        </nav>
      </div>
    </section>
  );
}
