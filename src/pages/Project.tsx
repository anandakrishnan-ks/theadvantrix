import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { getProject, nextProject, projects, type Project as P } from '@/data/projects';
import { pad, prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { Img } from '@/components/ui/Img';
import { PageHero } from '@/components/sections/PageHero';
import { CutReveal } from '@/components/motion/CutReveal';
import { Parallax } from '@/components/motion/Parallax';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight, ArrowUpRight } from '@/components/ui/Arrow';
import { TickGlyph } from '@/components/brand/Logo';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ProjectVisual } from '@/sections/home/WorkGallery';
import NotFound from './NotFound';

export default function Project({ slug }: { slug: string }) {
  const p = getProject(slug);
  if (!p) return <NotFound />;
  return <CaseStudy p={p} />;
}

function CaseStudy({ p }: { p: P }) {
  const root = useRef<HTMLDivElement>(null);
  const next = nextProject(p.slug);
  const total = pad(projects.length);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const flow = q('[data-flow]')[0];
      if (flow) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: flow, start: 'top 75%', end: 'bottom 60%', scrub: 0.6 } });
        tl.fromTo(q('[data-flow-line]'), { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 1 }, 0);
        q('[data-flow-step]').forEach((s, i, arr) => {
          tl.fromTo(s, { autoAlpha: 0.15, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.2 }, (i / arr.length) * 0.9);
          tl.fromTo(s.querySelector('[data-flow-dot]'), { backgroundColor: '#232323' }, { backgroundColor: '#DA1717', duration: 0.1 }, (i / arr.length) * 0.9);
        });
      }
      gsap.from(q('[data-meta] > *'), { y: 24, autoAlpha: 0, duration: 1, ease: 'expo', stagger: 0.06, scrollTrigger: { trigger: q('[data-meta]')[0], start: 'top 85%', toggleActions: 'play none none none' } });
    },
    { scope: root },
  );

  const [first, ...rest] = p.gallery;

  return (
    <div ref={root}>
      <Seo title={`${p.client} — ${p.discipline}`} path={`/work/${p.slug}`} description={`${p.headline} ${p.summary}`} />
      <PageHero
        index={`${p.index} / ${total}`}
        label={p.sector}
        title={p.client}
        intro={<p className="text-bone">{p.headline}</p>}
        aside={
          <dl data-meta="" className="grid grid-cols-2 gap-x-6 gap-y-5 text-sm">
            <div>
              <dt className="label mb-1.5 text-smoke">Client</dt>
              <dd className="text-bone">{p.client}</dd>
            </div>
            <div>
              <dt className="label mb-1.5 text-smoke">Discipline</dt>
              <dd className="text-bone">{p.discipline}</dd>
            </div>
            <div className="col-span-2">
              <dt className="label mb-2 text-smoke">Services</dt>
              <dd className="flex flex-wrap gap-2">
                {p.services.map((s) => (
                  <span key={s} className="label rounded-full border border-line-strong px-3 py-1.5 text-bone/85">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
            {p.live && (
              <div className="col-span-2">
                <a href={p.live} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 font-medium text-bone">
                  <span className="link-line">Visit live website</span>
                  <ArrowUpRight className="transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </div>
            )}
          </dl>
        }
      />

      {/* Cover */}
      <section className="px-page" aria-label="Project cover">
        <CutReveal className="relative aspect-[16/10] w-full bg-graphite md:aspect-[16/8]" duration={1.6}>
          <div className="absolute inset-0">
            {p.cover ? (
              <Parallax className="absolute inset-0" amount={8}>
                <Img src={p.cover} alt={`${p.client} — project photography`} fill sizes="100vw" priority />
              </Parallax>
            ) : (
              <ProjectVisual p={p} sizes="100vw" />
            )}
          </div>
        </CutReveal>
      </section>

      {/* Overview */}
      <section className="grid-page gap-y-10 px-page py-section" aria-labelledby="overview-title">
        <div className="col-span-12 md:col-span-4">
          <SectionLabel index="02">Overview</SectionLabel>
        </div>
        <div className="col-span-12 md:col-span-8">
          <SplitReveal as="h2" id="overview-title" className="font-display text-statement font-semibold tracking-[-0.025em] stretch-semi">
            {p.description}
          </SplitReveal>
          <ul className="mt-12 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {p.services.map((s, i) => (
              <li key={s} className="flex items-center gap-4">
                <span className="label text-red-hot">{pad(i + 1)}</span>
                <span className="text-lead text-bone">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Identity plate (projects with photography and a logo) */}
      {p.logo && p.cover && (
        <section className="grid-page gap-y-8 border-t border-line px-page py-section" aria-label={`${p.client} identity`}>
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="03">Identity</SectionLabel>
            <p className="mt-8 max-w-xs text-ash">The mark, as it appears from visiting cards to the website.</p>
          </div>
          <CutReveal className="relative col-span-12 flex aspect-[16/9] items-center justify-center bg-bone md:col-span-8">
            <div className="w-[min(60%,420px)]">
              <Img src={p.logo} alt={`${p.client} logo`} sizes="420px" />
            </div>
          </CutReveal>
        </section>
      )}

      {/* Flow (projects without photography) */}
      {p.flow && (
        <section className="grid-page gap-y-10 border-t border-line px-page py-section" aria-labelledby="flow-title">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="03">{p.flow.title}</SectionLabel>
            <h2 id="flow-title" className="display mt-8 text-h3">
              One flow, <span className="text-red">running itself.</span>
            </h2>
          </div>
          <ol data-flow="" className="relative col-span-12 md:col-span-7 md:col-start-6">
            <span className="absolute top-3 bottom-3 left-[7px] w-px bg-line" aria-hidden />
            <span data-flow-line="" className="absolute top-3 bottom-3 left-[7px] w-px origin-top bg-red" aria-hidden />
            {p.flow.steps.map((s, i) => (
              <li key={s} data-flow-step="" className="relative flex items-start gap-8 pb-12 last:pb-0">
                <span data-flow-dot="" className="relative z-10 mt-1.5 block size-[15px] shrink-0 rotate-45 bg-steel" />
                <div>
                  <p className="label mb-2 text-red-hot">Step {pad(i + 1)}</p>
                  <p className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.02] font-bold tracking-[-0.03em] uppercase stretch-semi">{s}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Gallery */}
      {p.gallery.length > 0 && (
        <section className="px-page pb-section" aria-label={`${p.client} gallery`}>
          {first && p.gallery.length > 1 && (
            <CutReveal className="relative mb-[clamp(1rem,2vw,2rem)] aspect-[16/9] w-full bg-graphite">
              <div className="absolute inset-0">
                <Parallax className="absolute inset-0" amount={6}>
                  <Img src={first} alt={`${p.client} project photo`} fill sizes="100vw" />
                </Parallax>
              </div>
            </CutReveal>
          )}
          <div className="grid grid-cols-1 gap-[clamp(1rem,2vw,2rem)] md:grid-cols-12">
            {(p.gallery.length > 1 ? rest : p.gallery).map((g, i) => {
              const layout = ['md:col-span-7 aspect-[4/5]', 'md:col-span-5 md:mt-[18vh] aspect-[4/5]', 'md:col-span-5 aspect-square', 'md:col-span-7 aspect-[16/11]', 'md:col-span-6 aspect-[4/3]', 'md:col-span-6 md:mt-[12vh] aspect-[4/3]'][i % 6];
              return (
                <CutReveal key={g} className={`relative bg-graphite ${layout}`} delay={(i % 2) * 0.1}>
                  <div className="absolute inset-0">
                    <Parallax className="absolute inset-0" amount={7}>
                      <Img src={g} alt={`${p.client} project photo ${i + 2}`} fill sizes="(min-width: 768px) 55vw, 100vw" />
                    </Parallax>
                  </div>
                </CutReveal>
              );
            })}
          </div>
          {p.live && (
            <p className="label mt-8 flex items-center gap-2 text-smoke">
              <TickGlyph className="text-red" /> Project photography courtesy of {p.client}.
            </p>
          )}
        </section>
      )}

      {/* Next project */}
      <section className="border-t border-line" aria-label="Next project">
        <TLink to={`/work/${next.slug}`} label={next.client} className="group relative block overflow-hidden px-page py-[clamp(5rem,12vw,11rem)]" data-cursor="view" data-cursor-label="Next">
          <div className="absolute inset-0 scale-110 opacity-0 transition-[opacity,transform] duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-100 group-hover:opacity-40">
            <ProjectVisual p={next} sizes="100vw" />
          </div>
          <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label mb-6 text-ash">
                Next project — <span className="text-red-hot">{next.index}</span> / {total}
              </p>
              <p className="display text-h2 transition-[font-stretch] duration-700 group-hover:stretch-normal">{next.client}</p>
            </div>
            <span className="flex size-20 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,transform] duration-500 group-hover:-rotate-45 group-hover:border-red group-hover:bg-red md:size-28">
              <ArrowRight className="size-6" />
            </span>
          </div>
        </TLink>
      </section>
    </div>
  );
}
