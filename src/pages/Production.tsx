import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { films, filmProcess } from '@/data/production';
import { site } from '@/data/site';
import { appStore } from '@/lib/store';
import { pad, prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { Img } from '@/components/ui/Img';
import { PageHero } from '@/components/sections/PageHero';
import { CutReveal } from '@/components/motion/CutReveal';
import { Parallax } from '@/components/motion/Parallax';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { Magnetic } from '@/components/motion/Magnetic';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArrowUpRight, PlayIcon } from '@/components/ui/Arrow';
import { FinalCta } from '@/sections/home/FinalCta';

const SPANS = ['md:col-span-7 aspect-[16/10]', 'md:col-span-5 aspect-[4/5]', 'md:col-span-4 aspect-[4/5]', 'md:col-span-4 aspect-[4/5] md:mt-[10vh]', 'md:col-span-4 aspect-[4/5]', 'md:col-span-5 aspect-[4/5]', 'md:col-span-7 aspect-[16/10]'];

export default function Production() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>('[data-film-card]', root.current).forEach((c) => {
        gsap.from(c.querySelectorAll('[data-film-meta] > *'), { y: 20, autoAlpha: 0, duration: 0.9, ease: 'expo', stagger: 0.06, scrollTrigger: { trigger: c, start: 'top 80%', toggleActions: 'play none none none' } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Seo
        title="Production"
        path="/production"
        description="Ad films, brand films, product films and social content produced with SAN Media Company — The Advantrix's production partner in Thiruvananthapuram."
      />
      <PageHero
        index="01"
        label="Production partner"
        title={
          <>
            Production by
            <br />
            <span className="text-red">SAN Media</span> Co.
          </>
        }
        intro={
          <p>
            Every film, ad and reel we deliver is produced with {site.partner.name} — a creative production house in {site.partner.city}, Kerala, with directors, cinematographers, colourists and editors under one roof.
          </p>
        }
        aside={
          <div className="flex flex-wrap items-center gap-4 md:justify-end">
            <Magnetic>
              <button
                type="button"
                onClick={() => appStore.set({ filmOpen: true })}
                data-cursor="play"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-red px-6 font-medium text-white transition-colors hover:bg-bone hover:text-ink"
              >
                <span data-magnetic-label="" className="flex items-center gap-3">
                  <PlayIcon className="size-3.5" /> Watch our brand film
                </span>
              </button>
            </Magnetic>
            <a href={site.partner.url} target="_blank" rel="noopener" className="group inline-flex h-14 items-center gap-2 rounded-full border border-line-strong px-6 font-medium hover:border-bone">
              sanmediacompany.in <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
            </a>
          </div>
        }
      />

      <section className="px-page" aria-label="On set">
        <CutReveal className="relative aspect-[16/9] w-full bg-graphite" duration={1.6}>
          <div className="absolute inset-0">
            <Parallax className="absolute inset-0" amount={8}>
              <Img src="production/sm-hero" alt="Camera crane in a beam of light on a film set" fill sizes="100vw" priority />
            </Parallax>
          </div>
        </CutReveal>
      </section>

      <section className="px-page py-section" aria-labelledby="portfolio-title">
        <div className="grid-page mb-14 gap-y-8 md:mb-20">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="02" className="mb-8">
              Portfolio
            </SectionLabel>
            <SplitReveal as="h2" id="portfolio-title" className="display text-h2">
              Production <span className="text-red">quality.</span>
            </SplitReveal>
          </div>
          <p className="col-span-12 self-end text-ash md:col-span-4 md:col-start-9">A selection of SAN Media Company’s recent work across ads, brand films and social.</p>
        </div>
        <ul className="grid grid-cols-1 gap-x-[clamp(1rem,2vw,2rem)] gap-y-12 md:grid-cols-12">
          {films.map((f, i) => (
            <li key={f.title} data-film-card="" className={`group ${SPANS[i % SPANS.length].split(' ').filter((c) => !c.startsWith('aspect')).join(' ')}`}>
              <CutReveal className={`relative w-full bg-graphite ${SPANS[i % SPANS.length].split(' ').find((c) => c.startsWith('aspect'))}`} delay={(i % 2) * 0.08}>
                <div className="absolute inset-0 transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-105">
                  <Img src={f.media} alt={`${f.title} — ${f.category}`} fill sizes="(min-width: 768px) 50vw, 100vw" />
                </div>
              </CutReveal>
              <div data-film-meta="" className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] uppercase stretch-semi md:text-2xl">{f.title}</h3>
                <span className="label shrink-0 text-ash">
                  <span className="text-red-hot">{pad(i + 1)}</span> {f.category}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line px-page py-section" aria-labelledby="howfilm-title">
        <div className="mb-14 md:mb-20">
          <SectionLabel index="03" className="mb-8">
            From idea to screen
          </SectionLabel>
          <SplitReveal as="h2" id="howfilm-title" className="display text-h2">
            How a film <span className="text-red">gets made.</span>
          </SplitReveal>
        </div>
        <ol className="grid gap-[clamp(1rem,2vw,2rem)] sm:grid-cols-2 lg:grid-cols-4">
          {filmProcess.map((s, i) => (
            <li key={s.step} className="group">
              <CutReveal className="relative aspect-[3/4] w-full bg-graphite" delay={i * 0.08}>
                <div className="absolute inset-0 grayscale transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0">
                  <Img src={s.media} alt={s.title} fill sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
              </CutReveal>
              <p className="label mt-5 text-red-hot">{s.step}</p>
              <h3 className="display mt-2 text-2xl stretch-semi">{s.title}</h3>
              <p className="mt-3 text-sm text-ash">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <FinalCta index="04" />
    </div>
  );
}
