import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '@/lib/gsap';
import { whenPageReady } from '@/lib/store';
import { services, process } from '@/data/services';
import { getDetail, getService, iconFor, serviceFaq } from '@/data/serviceDetails';
import { projects } from '@/data/projects';
import { site } from '@/data/site';
import { BASENAME } from '@/lib/base';
import { midSentence, pad, prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { Img } from '@/components/ui/Img';
import { HudCorners } from '@/components/ui/Hud';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { TLink } from '@/components/layout/Transition';
import { ArrowRight, ArrowUpRight } from '@/components/ui/Arrow';
import { ProjectVisual } from '@/sections/home/WorkGallery';
import { Faq } from '@/sections/home/Faq';
import { FinalCta } from '@/sections/home/FinalCta';
import NotFound from './NotFound';

/**
 * One page per service at /services/<slug>, written for the searches people
 * make ("SEO services in Trivandrum"): a keyword-led title and H1, unique copy,
 * deliverables, the process, related work, its own FAQ, links to every other
 * service, and Service + BreadcrumbList + FAQPage structured data.
 */
export default function ServicePage({ slug }: { slug: string }) {
  const root = useRef<HTMLDivElement>(null);
  const s = getService(slug);

  useGSAP(
    () => {
      if (!s || prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const split = SplitText.create(q('[data-sv-title]'), { type: 'words', mask: 'words' });
      gsap.set(q('[data-sv-fade]'), { autoAlpha: 0, y: 22 });
      gsap.set(split.words, { yPercent: 110 });
      gsap.set(q('[data-sv-tile]'), { autoAlpha: 0, scale: 0.92 });
      whenPageReady().then(() => {
        gsap.to(split.words, { yPercent: 0, duration: 1.1, ease: 'expo', stagger: 0.05, delay: 0.15 });
        gsap.to(q('[data-sv-fade]'), { autoAlpha: 1, y: 0, duration: 1, ease: 'expo', stagger: 0.08, delay: 0.45 });
        gsap.to(q('[data-sv-tile]'), { autoAlpha: 1, scale: 1, duration: 1.4, ease: 'expo', delay: 0.3 });
      });
      q('[data-sv-group]').forEach((group) => {
        gsap.from(group.querySelectorAll('[data-sv-item]'), {
          autoAlpha: 0,
          y: 30,
          duration: 1,
          ease: 'expo',
          stagger: 0.06,
          scrollTrigger: { trigger: group, start: 'top 82%', toggleActions: 'play none none none' },
        });
      });
      return () => split.revert();
    },
    { scope: root, dependencies: [slug] },
  );

  if (!s) return <NotFound />;
  const d = getDetail(s.slug);
  const path = `/services/${s.slug}`;
  const url = `${site.url}${BASENAME}${path}`;
  const faqItems = serviceFaq(s);
  const related = d.related ? projects.filter((p) => p.categories.includes(d.related!)).slice(0, 2) : [];
  const others = services.filter((o) => o.slug !== s.slug);
  let n = 0;
  const next = () => pad(++n);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: s.title,
        serviceType: s.title,
        description: d.description,
        url,
        provider: {
          '@type': 'ProfessionalService',
          name: site.name,
          url: `${site.url}${BASENAME}/`,
          telephone: site.phone.e164,
          email: site.email,
          address: { '@type': 'PostalAddress', addressLocality: site.location.city, addressRegion: site.location.region, addressCountry: 'IN' },
        },
        areaServed: [
          { '@type': 'City', name: site.location.city },
          { '@type': 'State', name: site.location.region },
          { '@type': 'Country', name: site.location.country },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${s.title} — what you get`,
          itemListElement: s.deliverables.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: item } })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}${BASENAME}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}${BASENAME}/services` },
          { '@type': 'ListItem', position: 3, name: s.title, item: url },
        ],
      },
      { '@type': 'FAQPage', mainEntity: faqItems.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };

  return (
    <div ref={root}>
      <Seo title={d.title} path={path} description={d.description} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden px-page pt-32 pb-16 md:pt-40 md:pb-24" aria-labelledby="svc-title">
        <div className="hero-glow pointer-events-none absolute -top-[20%] -right-[10%] size-[min(90vw,48rem)]" aria-hidden />
        <nav data-sv-fade="" aria-label="Breadcrumb" className="label relative text-smoke">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <TLink to="/" label="Home" className="link-line hover:text-bone">
                Home
              </TLink>
            </li>
            <li aria-hidden>/</li>
            <li>
              <TLink to="/services" label="Services" className="link-line hover:text-bone">
                Services
              </TLink>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ash">
              {s.title}
            </li>
          </ol>
        </nav>

        <div className="grid-page relative mt-10 items-center gap-y-12 md:mt-14">
          <div className="col-span-12 md:col-span-7">
            <p data-sv-fade="" className="label text-red-hot">
              {s.code} — {s.short}
            </p>
            <h1 id="svc-title" data-sv-title="" className="display mt-6 text-h1">
              {d.heading} <span className="text-ash">in {site.location.city}.</span>
            </h1>
            <p data-sv-fade="" className="mt-8 max-w-xl text-lead text-soft">
              {s.summary}
            </p>
            <div data-sv-fade="" className="mt-9 flex flex-wrap items-center gap-3">
              <TLink
                to={`/contact?service=${s.slug}`}
                label="Contact"
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-red px-6 text-sm font-medium text-white shadow-[inset_0_1px_1px_rgb(255_255_255/0.25),0_10px_30px_rgb(218_23_23/0.28)] transition-colors duration-300 hover:bg-red-hot"
              >
                Start this project <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </TLink>
              <a href={site.phone.href} className="glass-pill inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium text-bone">
                Call {site.phone.display}
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9">
            {/* The icons are transparent renders made for light surfaces, so they sit on an off-white tile. */}
            <div data-sv-tile="" className="theme-light relative mx-auto aspect-square w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] bg-ink">
              <div className="svc-float absolute inset-[13%]">
                <Img src={iconFor(s.slug)} alt={`${s.title} — 3D icon`} fill sizes="(min-width: 768px) 24vw, 70vw" priority />
              </div>
              <HudCorners className="inset-4" />
              <span className="label absolute top-5 left-6 text-ash">{s.code}</span>
              <span className="label absolute right-6 bottom-5 left-6 text-center text-smoke">{s.tags.join(' · ')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why it matters + what you get */}
      <section className="theme-light panel px-page py-section" aria-labelledby="svc-why">
        <div data-sv-group="" className="grid-page gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <SectionLabel index={next()}>Why it matters</SectionLabel>
            <SplitReveal as="h2" id="svc-why" type="lines" className="display mt-8 text-h2">
              Why it <span className="text-red">matters.</span>
            </SplitReveal>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p data-sv-item="" className="text-lead text-bone">
              {d.why}
            </p>
            <p data-sv-item="" className="mt-6 text-ash">
              {s.description}
            </p>
          </div>
        </div>

        <div data-sv-group="" className="mt-section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionLabel index={next()}>What you get</SectionLabel>
            <span className="label text-smoke">{pad(s.deliverables.length)} deliverables</span>
          </div>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-media border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {s.deliverables.map((item, i) => (
              <li key={item} data-sv-item="" className="flex min-h-36 flex-col justify-between gap-8 bg-ink p-6">
                <span className="label text-red-hot">{pad(i + 1)}</span>
                <span className="text-[1.05rem] leading-snug text-bone">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="px-page py-section" aria-labelledby="svc-process">
        <div data-sv-group="">
          <SectionLabel index={next()}>How we work</SectionLabel>
          <SplitReveal as="h2" id="svc-process" type="lines" className="display mt-8 text-h2">
            Four steps, <span className="text-red">one team.</span>
          </SplitReveal>
          <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} data-sv-item="" className="border-t border-line-strong pt-6">
                <span className="label text-red-hot">{p.step}</span>
                <h3 className="mt-4 text-xl font-light text-bone">{p.title}</h3>
                <p className="label mt-2 text-smoke">{p.keywords}</p>
                <p className="mt-4 text-sm text-ash">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section className="theme-light panel px-page py-section" aria-labelledby="svc-work">
          <div data-sv-group="">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel index={next()}>Related work</SectionLabel>
                <SplitReveal as="h2" id="svc-work" type="lines" className="display mt-8 text-h2">
                  Brands we’ve <span className="text-red">built this for.</span>
                </SplitReveal>
              </div>
              <TLink to="/work" label="Work" className="group inline-flex items-center gap-2 font-medium text-bone">
                <span className="link-line">All work</span> <ArrowRight className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </TLink>
            </div>
            <ul className={related.length > 1 ? 'mt-12 grid gap-6 md:grid-cols-2' : 'mt-12 grid max-w-4xl gap-6'}>
              {related.map((p) => (
                <li key={p.slug} data-sv-item="">
                  <TLink to={`/work/${p.slug}`} label={p.client} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-media bg-graphite">
                      <div className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]">
                        <ProjectVisual p={p} sizes={related.length > 1 ? '(min-width: 768px) 45vw, 100vw' : '(min-width: 768px) 60vw, 100vw'} />
                      </div>
                    </div>
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <span className="text-lg text-bone">{p.client}</span>
                      <span className="label text-ash">{p.discipline}</span>
                    </div>
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Faq
        items={faqItems}
        index={next()}
        title={
          <>
            {s.short} <span className="text-red">questions.</span>
          </>
        }
        intro={<>Straight answers about {midSentence(d.heading)} with The Advantrix. Something else on your mind?</>}
      />

      {/* Every other service */}
      <section className="theme-light panel px-page py-section" aria-labelledby="svc-more">
        <div data-sv-group="">
          <SectionLabel index={next()}>More services</SectionLabel>
          <SplitReveal as="h2" id="svc-more" type="lines" className="display mt-8 text-h2">
            Everything else, <span className="text-red">same team.</span>
          </SplitReveal>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug} data-sv-item="">
                <TLink
                  to={`/services/${o.slug}`}
                  label={o.title}
                  className="group flex h-full items-center gap-4 rounded-media border border-line p-3 pr-4 transition-colors duration-300 hover:border-line-strong hover:bg-coal"
                >
                  <span className="relative size-16 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:rotate-[-4deg]">
                    <Img src={iconFor(o.slug)} alt="" fill sizes="64px" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="label block text-smoke">{o.code}</span>
                    <span className="mt-1 block leading-snug text-bone">{o.title}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-ash transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-red" />
                </TLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta index={next()} />
    </div>
  );
}
