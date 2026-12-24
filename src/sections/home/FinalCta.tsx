import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';
import { site } from '@/data/site';
import { prefersReducedMotion } from '@/lib/utils';
import { Img } from '@/components/ui/Img';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Magnetic } from '@/components/motion/Magnetic';
import { TLink } from '@/components/layout/Transition';
import { ArrowUpRight } from '@/components/ui/Arrow';

/** Lines converge on a focal point from the edges (normalised 0–1000 coordinates). */
const RAYS: Array<[number, number]> = [
  [-40, -40],
  [240, -40],
  [760, -40],
  [1040, -40],
  [-40, 1040],
  [1040, 1040],
  [-40, 330],
  [1040, 670],
];

export function FinalCta({ index = '09' }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      // Lay the rays out in real pixels (DrawSVG needs proportionally scaled paths).
      const svg = q('[data-rays]')[0] as unknown as SVGSVGElement;
      const layout = () => {
        const { width: w, height: h } = root.current!.getBoundingClientRect();
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        const fx = w * (w >= 1280 ? 0.78 : 0.5);
        const fy = h * 0.5;
        q('[data-ray]').forEach((ray, i) => {
          const [x, y] = RAYS[i];
          ray.setAttribute('d', `M${(x / 1000) * w} ${(y / 1000) * h} L${fx} ${fy}`);
        });
      };
      layout();
      ScrollTrigger.create({ trigger: root.current, start: 'top bottom', onRefresh: layout });
      if (prefersReducedMotion()) return;
      gsap.fromTo(q('[data-cta-bg]'), { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } });
      const split = SplitText.create(q('[data-cta-line]'), { type: 'words,chars', mask: 'chars' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 60%', toggleActions: 'play none none none' } });
      tl.from(split.chars, { yPercent: 110, duration: 1.1, ease: 'expo', stagger: 0.02 })
        .fromTo(q('[data-ray]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.4, ease: 'cut', stagger: 0.05 }, 0.1)
        .from(q('[data-cta-btn]'), { scale: 0, rotate: -45, duration: 1.2, ease: 'expo' }, 0.6)
        .from(q('[data-cta-fade]'), { autoAlpha: 0, y: 20, duration: 0.9, ease: 'expo', stagger: 0.08 }, 0.8);
      return () => split.revert();
    },
    { scope: root },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section ref={root} id="contact-cta" data-section={index} data-label="Let’s talk" className="relative isolate overflow-hidden" aria-labelledby="cta-title">
      <div data-cta-bg="" className="absolute inset-0 -z-20">
        <Img src="generated/corridor" alt="" fill sizes="100vw" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      <svg data-rays="" viewBox="0 0 1000 1000" className="pointer-events-none absolute inset-0 -z-10 size-full" aria-hidden>
        {RAYS.map((_, i) => (
          <path key={i} data-ray="" d="M0 0" fill="none" stroke={i % 3 === 0 ? '#DA1717' : 'rgb(255 255 255 / .14)'} strokeWidth="1" />
        ))}
      </svg>

      <div className="flex min-h-svh flex-col justify-between px-page pt-[18vh] pb-14">
        <SectionLabel index={index}>Let’s talk</SectionLabel>

        <div className="relative my-16 grid items-center gap-10 xl:grid-cols-[1fr_auto]">
          <h2 id="cta-title" className="display text-[clamp(2.6rem,7.4vw,8.75rem)] leading-[0.86]">
            <span data-cta-line="" className="block">
              Ready to take
            </span>
            <span data-cta-line="" className="block text-red">
              the advantage?
            </span>
          </h2>
          <Magnetic strength={0.4} className="justify-self-start xl:justify-self-end">
            <TLink
              to="/contact"
              label="Contact"
              data-cta-btn=""
              className="group relative flex size-40 items-center justify-center overflow-hidden rounded-full bg-red text-white md:size-52"
            >
              <span className="absolute inset-0 scale-0 rounded-full bg-bone transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-100" aria-hidden />
              <span data-magnetic-label="" className="relative flex max-w-[9rem] flex-col items-center gap-3 text-center font-display text-sm leading-tight font-bold uppercase stretch-wide transition-colors duration-500 group-hover:text-ink md:text-base">
                <ArrowUpRight className="size-7 transition-transform duration-500 group-hover:rotate-45" />
                Start a project
              </span>
            </TLink>
          </Magnetic>
        </div>

        <div className="grid-page items-end gap-y-6">
          <div data-cta-fade="" className="col-span-12 md:col-span-6">
            <p className="label mb-3 text-ash">Write to us</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href={`mailto:${site.email}`} className="link-line font-display text-[clamp(1.5rem,3.2vw,3rem)] font-bold tracking-[-0.03em] stretch-semi">
                {site.email}
              </a>
              <button type="button" onClick={copy} className="label rounded-full border border-line-strong px-3 py-2 text-ash transition-colors hover:border-bone hover:text-bone" aria-live="polite">
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>
          <p data-cta-fade="" className="label col-span-12 text-ash md:col-span-4 md:col-start-9 md:text-right">
            {site.replyPromise}
            <br />
            {site.location.city} · {site.location.timezone}
          </p>
        </div>
      </div>
    </section>
  );
}
