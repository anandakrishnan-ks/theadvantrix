import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { services } from '@/data/services';
import { cn, midSentence, prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { Img } from '@/components/ui/Img';
import { PageHero } from '@/components/sections/PageHero';
import { CutReveal } from '@/components/motion/CutReveal';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight } from '@/components/ui/Arrow';
import { TickGlyph } from '@/components/brand/Logo';
import { Process } from '@/sections/home/Process';
import { FinalCta } from '@/sections/home/FinalCta';

export default function Services() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('[data-chapter]', root.current).forEach((ch) => {
        gsap.from(ch.querySelectorAll('[data-ch-item]'), {
          y: 40,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'expo',
          stagger: 0.07,
          scrollTrigger: { trigger: ch, start: 'top 70%', toggleActions: 'play none none none' },
        });
        const code = ch.querySelector('[data-ch-code]');
        if (code) gsap.fromTo(code, { yPercent: 20 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Seo
        title="Services"
        path="/services"
        description="Brand identity, video production, digital and performance marketing, SEO, social media, AI integration and website development — eight disciplines from one team in Thiruvananthapuram."
      />
      <PageHero
        index="01"
        label="Services"
        title={
          <>
            Everything your
            <br />
            brand needs to <span className="text-red">grow.</span>
          </>
        }
        intro={<p>Pick one service or hand us the whole journey — from the first logo sketch to the campaign that brings in customers.</p>}
        aside={
          <nav aria-label="Jump to a service">
            <p className="label mb-4 text-smoke">Index</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <TLink to={`/services/${s.slug}`} label={s.title} className="group flex items-center gap-3 text-sm text-soft hover:text-bone">
                    <span className="label text-red-hot">{s.code.slice(-2)}</span>
                    <span className="link-line">{s.title}</span>
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <div className="theme-light panel px-page">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <section key={s.slug} id={s.slug} data-chapter="" className="grid-page scroll-mt-24 gap-y-10 border-t border-line py-[clamp(4rem,9vw,9rem)] first:border-t-0" aria-labelledby={`${s.slug}-title`}>
              <div className={cn('relative col-span-12 md:col-span-5', flip && 'md:order-2 md:col-start-8')}>
                <div className="md:sticky md:top-28">
                  <CutReveal className="relative aspect-[4/3] w-full bg-graphite">
                    <div className="absolute inset-0">
                      <Img src={s.media} alt={`${s.title} — The Advantrix`} fill sizes="(min-width: 768px) 40vw, 100vw" />
                    </div>
                  </CutReveal>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="label text-ash">{s.code}</span>
                    <span className="label text-smoke">{s.tags.join(' · ')}</span>
                  </div>
                </div>
              </div>
              <div className={cn('relative col-span-12 md:col-span-6', flip ? 'md:order-1 md:col-start-1' : 'md:col-start-7')}>
                <span data-ch-code="" className="pointer-events-none absolute -top-8 right-0 font-display text-[clamp(3.5rem,7vw,7rem)] leading-none font-extralight text-faint select-none" aria-hidden>
                  {s.code.slice(-2)}
                </span>
                <p data-ch-item="" className="label mb-6 text-red-hot">
                  {s.code} — {s.short}
                </p>
                <SplitReveal as="h2" id={`${s.slug}-title`} className="display relative text-[clamp(1.75rem,3vw,3rem)] leading-[1.02]">
                  <TLink to={`/services/${s.slug}`} label={s.title} className="transition-colors duration-300 hover:text-red">
                    {s.title}
                  </TLink>
                </SplitReveal>
                <p data-ch-item="" className="mt-8 text-lead text-bone">
                  {s.summary}
                </p>
                <p data-ch-item="" className="mt-5 max-w-xl text-ash">
                  {s.description}
                </p>
                <div data-ch-item="" className="mt-10 border-t border-line pt-6">
                  <p className="label mb-5 text-smoke">What you get</p>
                  <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {s.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-soft">
                        <TickGlyph className="h-2.5 shrink-0 text-red" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div data-ch-item="" className="mt-10 flex flex-wrap items-center gap-3">
                  <TLink
                    to={`/services/${s.slug}`}
                    label={s.title}
                    className="group inline-flex h-12 items-center gap-3 rounded-full bg-bone px-6 font-medium text-ink transition-colors duration-500 hover:bg-red hover:text-white"
                  >
                    Explore {midSentence(s.short)} <ArrowRight className="transition-transform duration-500 group-hover:translate-x-1" />
                  </TLink>
                  <TLink
                    to={`/contact?service=${s.slug}`}
                    label="Contact"
                    className="group inline-flex h-12 items-center gap-3 rounded-full border border-line-strong px-6 font-medium transition-colors duration-500 hover:border-red hover:bg-red"
                  >
                    Start this project <ArrowRight className="transition-transform duration-500 group-hover:translate-x-1" />
                  </TLink>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <Process index="02" />
      <FinalCta index="03" />
    </div>
  );
}
