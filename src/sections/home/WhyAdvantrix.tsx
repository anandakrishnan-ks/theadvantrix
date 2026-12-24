import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { values } from '@/data/site';
import { pad, prefersReducedMotion } from '@/lib/utils';
import { Img } from '@/components/ui/Img';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { Parallax } from '@/components/motion/Parallax';
import { LogoMark } from '@/components/brand/Logo';

const OTHERS = [
  { label: 'Brand agency', d: 'M60 210 C 180 210, 210 70, 330 72 S 520 40, 620 60 L 700 58', end: [700, 58] },
  { label: 'Web developer', d: 'M60 210 C 170 210, 230 150, 330 158 L 430 126 L 540 168 L 700 150', end: [700, 150] },
  { label: 'Video house', d: 'M60 210 C 160 212, 230 262, 320 250 L 450 296 L 560 262 L 700 272', end: [700, 272] },
  { label: 'Ad agency', d: 'M60 210 C 150 214, 210 340, 320 352 S 520 330, 600 372 L 700 366', end: [700, 366] },
] as const;

/**
 * Why ADVANTRIX — the brand line made literal: four grey briefs wander off in
 * different directions; one red line goes straight to the result.
 */
export function WhyAdvantrix() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: q('[data-diagram]')[0], start: 'top 75%', end: 'bottom 45%', scrub: 0.8 } });
      tl.fromTo(q('[data-other]'), { drawSVG: '0%' }, { drawSVG: '100%', stagger: 0.08, duration: 0.5, ease: 'none' })
        .from(q('[data-other-label]'), { autoAlpha: 0, x: -10, stagger: 0.08, duration: 0.2 }, 0.3)
        .to(q('[data-other], [data-other-label]'), { opacity: 0.28, duration: 0.2 }, 0.7)
        .fromTo(q('[data-one]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.45, ease: 'none' }, 0.7)
        .from(q('[data-one-end]'), { autoAlpha: 0, scale: 0.6, transformOrigin: 'left center', duration: 0.2 }, 1.05);

      q('[data-value]').forEach((row) => {
        gsap.from(row.querySelectorAll('[data-value-item]'), {
          yPercent: 100,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'expo',
          stagger: 0.08,
          scrollTrigger: { trigger: row, start: 'top 85%', toggleActions: 'play none none none' },
        });
        gsap.from(row.querySelector('[data-value-rule]'), { scaleX: 0, transformOrigin: 'left center', duration: 1.3, ease: 'cut', scrollTrigger: { trigger: row, start: 'top 88%', toggleActions: 'play none none none' } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="why" data-section="06" data-label="Why Advantrix" className="relative px-page py-section" aria-labelledby="why-title">
      <div className="grid-page mb-12 gap-y-8 md:mb-6">
        <div className="col-span-12 md:col-span-8">
          <SectionLabel index="06" className="mb-8">
            Why Advantrix
          </SectionLabel>
          <SplitReveal as="h2" id="why-title" className="display text-h2">
            Four agencies, <br className="hidden md:block" />
            <span className="text-red">or one line.</span>
          </SplitReveal>
        </div>
        <SplitReveal as="p" className="col-span-12 self-end text-lead text-ash md:col-span-4">
          Four briefs. Four invoices. Four versions of your brand. Or one team where strategy, design, film and code move in a straight line.
        </SplitReveal>
      </div>

      <div data-diagram="" className="relative -mx-[var(--spacing-page)] overflow-hidden md:mx-0">
        <svg viewBox="0 0 1200 420" className="w-full min-w-[720px] md:min-w-0" role="img" aria-label="Diagram: four separate agencies take your brand in four directions; The Advantrix takes it in one straight line.">
          <g style={{ fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: 1 }}>
            <circle cx="60" cy="210" r="6" fill="#f3f1ec" />
            <text x="60" y="244" fill="#8c8c8c" textAnchor="middle">
              YOUR BRAND
            </text>
            {OTHERS.map((o) => (
              <g key={o.label}>
                <path data-other="" d={o.d} fill="none" stroke="#545454" strokeWidth="1.5" strokeDasharray="0 1" />
                <g data-other-label="">
                  <rect x={o.end[0] + 12} y={o.end[1] - 13} width={o.label.length * 8.6 + 22} height="26" fill="none" stroke="#2c2c2c" />
                  <text x={o.end[0] + 23} y={o.end[1] + 4} fill="#8c8c8c">
                    {o.label.toUpperCase()}
                  </text>
                </g>
              </g>
            ))}
            <path data-one="" d="M60 210 H1090" fill="none" stroke="#DA1717" strokeWidth="2.5" />
            <g data-one-end="">
              <rect x="1092" y="190" width="96" height="40" fill="#DA1717" />
              <text x="1140" y="215" fill="#fff" textAnchor="middle" fontWeight="600">
                ONE TEAM
              </text>
            </g>
          </g>
        </svg>
      </div>

      <div className="grid-page mt-20 gap-y-14 md:mt-28">
        <ol className="col-span-12 md:col-span-7">
          {values.map((v, i) => (
            <li key={v.title} data-value="" className="relative grid grid-cols-[3.5rem_1fr] gap-x-4 py-8 md:grid-cols-[5rem_1fr] md:py-10">
              <span data-value-rule="" className="absolute inset-x-0 top-0 h-px bg-line-strong" aria-hidden />
              <div className="overflow-hidden">
                <span data-value-item="" className="label block pt-2 text-red-hot">
                  {pad(i + 1)}
                </span>
              </div>
              <div>
                <div className="overflow-hidden">
                  <h3 data-value-item="" className="display text-[clamp(1.5rem,2.4vw,2.4rem)] leading-[1.02]">
                    {v.title}
                  </h3>
                </div>
                <div className="overflow-hidden">
                  <p data-value-item="" className="mt-4 max-w-lg text-ash">
                    {v.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="relative col-span-12 md:col-span-4 md:col-start-9">
          <div className="sticky top-28">
            <Parallax className="aspect-[3/4] w-full [clip-path:polygon(22%_0%,100%_0%,78%_100%,0%_100%)]" amount={10}>
              <Img src="generated/slabs-tall" alt="Slanted black monoliths with red edges — the Advantrix angle" fill sizes="(min-width: 768px) 32vw, 100vw" />
            </Parallax>
            <div className="mt-6 flex items-center justify-between">
              <LogoMark className="h-4 w-auto" />
              <span className="label text-ash">Built for an unfair advantage</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
