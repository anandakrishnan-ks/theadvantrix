import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { founders, site, values } from '@/data/site';
import { pad, prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { Img } from '@/components/ui/Img';
import { PageHero } from '@/components/sections/PageHero';
import { CutReveal } from '@/components/motion/CutReveal';
import { Parallax } from '@/components/motion/Parallax';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { LogoMark, TickGlyph } from '@/components/brand/Logo';
import { ArrowUpRight } from '@/components/ui/Arrow';
import { Impact } from '@/sections/home/Impact';
import { FinalCta } from '@/sections/home/FinalCta';

export default function About() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q('[data-founder]'), {
        y: 60,
        autoAlpha: 0,
        duration: 1.2,
        ease: 'expo',
        stagger: 0.1,
        scrollTrigger: { trigger: q('[data-founders]')[0], start: 'top 75%', toggleActions: 'play none none none' },
      });
      q('[data-value-card]').forEach((c) => {
        gsap.from(c, { y: 40, autoAlpha: 0, duration: 1, ease: 'expo', scrollTrigger: { trigger: c, start: 'top 85%', toggleActions: 'play none none none' } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Seo title="About" path="/about" description="Four friends, one agency. The Advantrix puts strategy, design, film and code in the same room — founded in Thiruvananthapuram by Abishek, Anandakrishnan, Jino Joy and Sajini." />
      <PageHero
        index="01"
        label="About us"
        title={
          <>
            Four friends.
            <br />
            <span className="text-red">One agency.</span>
          </>
        }
        intro={<p>We started The Advantrix to give businesses one partner for everything digital — and we still work on every project ourselves.</p>}
        aside={
          <div className="flex items-end justify-end gap-6">
            <LogoMark className="h-10 w-auto" />
            <p className="label text-ash">
              {site.founded}
              <br />
              {site.location.city}
            </p>
          </div>
        }
      />

      <section className="px-page" aria-label="Studio">
        <CutReveal className="relative aspect-[16/8] w-full bg-graphite" duration={1.6}>
          <div className="absolute inset-0">
            <Parallax className="absolute inset-0" amount={8}>
              <Img src="site/about-hero" alt="The Advantrix mark in chrome, wrapped in red smoke" fill sizes="100vw" priority />
            </Parallax>
          </div>
        </CutReveal>
      </section>

      <section className="grid-page gap-y-10 px-page py-section" aria-labelledby="story-title">
        <div className="col-span-12 md:col-span-4">
          <SectionLabel index="02">Our story</SectionLabel>
        </div>
        <div className="col-span-12 md:col-span-8">
          <SplitReveal as="h2" id="story-title" className="display text-[clamp(2.25rem,4.8vw,5rem)] leading-[0.92]">
            Built for brands that want an <span className="text-red">unfair advantage.</span>
          </SplitReveal>
          <SplitReveal as="p" className="mt-10 max-w-2xl text-lead text-ash">
            Abishek, Anandakrishnan, Jino and Sajini came together with one idea: strategy, design, film and code should sit in the same room. That way a logo becomes a website, a website becomes a campaign, and nothing gets lost between agencies.
          </SplitReveal>
        </div>
      </section>

      <section className="border-t border-line px-page py-section" aria-labelledby="values-title">
        <h2 id="values-title" className="sr-only">
          Our values
        </h2>
        <ol className="grid gap-[clamp(1rem,2vw,2rem)] md:grid-cols-3">
          {values.map((v, i) => (
            <li key={v.title} data-value-card="" className="group relative flex min-h-[20rem] flex-col justify-between overflow-hidden border border-line p-8">
              <span className="absolute inset-0 -translate-x-[110%] skew-x-[-31deg] scale-x-150 bg-red transition-transform duration-700 ease-[var(--ease-cut)] group-hover:translate-x-0" aria-hidden />
              <span className="relative flex items-center justify-between">
                <span className="label text-red-hot group-hover:text-white">{pad(i + 1)}</span>
                <TickGlyph className="text-red group-hover:text-white" active={i + 1} />
              </span>
              <span className="relative">
                <span className="display block text-[clamp(1.75rem,2.6vw,2.6rem)] leading-[0.95]">{v.title}</span>
                <span className="mt-4 block text-ash group-hover:text-white/90">{v.body}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-line px-page py-section" aria-labelledby="founders-title">
        <div className="mb-14 grid-page gap-y-8 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="03" className="mb-8">
              The founders
            </SectionLabel>
            <SplitReveal as="h2" id="founders-title" className="display text-h2">
              The people behind <span className="text-red">the work.</span>
            </SplitReveal>
          </div>
          <p className="col-span-12 self-end text-ash md:col-span-4 md:col-start-9">The people you brief are the people who build. No account-manager relay, no hand-offs.</p>
        </div>
        <ul data-founders="" className="grid gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-2 lg:grid-cols-4">
          {founders.map((f, i) => (
            <li key={f.name} data-founder="" className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-coal [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]">
                <span className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:28px_28px]" aria-hidden />
                <span className="absolute inset-0 flex items-center justify-center font-display text-[clamp(6rem,11vw,10rem)] leading-none font-black text-transparent stretch-wide transition-[color,-webkit-text-stroke] duration-700 [-webkit-text-stroke:1px_rgb(255_255_255/0.25)] group-hover:text-red group-hover:[-webkit-text-stroke:1px_#DA1717]" aria-hidden>
                  {f.initials}
                </span>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-red transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" aria-hidden />
                <span className="label absolute top-4 left-4 text-smoke">{pad(i + 1)}</span>
              </div>
              <p className="mt-5 font-display text-xl font-bold tracking-[-0.02em] uppercase stretch-semi">{f.name}</p>
              <p className="mt-1 text-sm text-ash">{f.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid-page gap-y-8 border-t border-line px-page py-section" aria-labelledby="partner-title">
        <div className="col-span-12 md:col-span-4">
          <SectionLabel index="04">Production partner</SectionLabel>
        </div>
        <div className="col-span-12 md:col-span-8">
          <h2 id="partner-title" className="display text-h3">
            Films made with <span className="text-red">{site.partner.name}.</span>
          </h2>
          <p className="mt-6 max-w-xl text-ash">Ad films, brand films and social content — shot by a full production crew in Kerala, directed with the same strategy as the rest of your brand.</p>
          <a href={site.partner.url} target="_blank" rel="noopener" className="group mt-8 inline-flex items-center gap-2 font-medium">
            <span className="link-line">sanmediacompany.in</span>
            <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </div>
      </section>

      <Impact index="05" />
      <FinalCta index="06" />
    </div>
  );
}
