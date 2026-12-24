import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { scrollToTop } from '@/lib/scroll';
import { useLocalTime } from '@/hooks/useLocalTime';
import { navigation, site } from '@/data/site';
import { projects } from '@/data/projects';
import { prefersReducedMotion } from '@/lib/utils';
import { LogoLockup, TickGlyph } from '@/components/brand/Logo';
import { ArrowUpRight } from '@/components/ui/Arrow';
import { SampleBadge } from '@/components/ui/SectionLabel';
import { TLink } from './Transition';

const WORD = 'ADVANTRIX';

/**
 * Footer as a ruled cell grid (blueprint honesty), resolving into a full-width
 * wordmark that rises letter by letter while the advantage line cuts through it.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const time = useLocalTime();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(ref);
      const tl = gsap.timeline({ scrollTrigger: { trigger: q('[data-word]')[0], start: 'top 95%', end: 'bottom bottom', scrub: 0.8 } });
      tl.fromTo(q('[data-letter]'), { yPercent: 105 }, { yPercent: 0, stagger: 0.06, ease: 'none' }).fromTo(
        q('[data-word-line]'),
        { scaleX: 0, rotate: -59 },
        { scaleX: 1, rotate: -59, ease: 'none', duration: 0.6 },
        0.15,
      );
      gsap.from(q('[data-cell]'), {
        autoAlpha: 0,
        y: 24,
        duration: 1,
        stagger: 0.05,
        ease: 'expo',
        scrollTrigger: { trigger: ref.current, start: 'top 85%', toggleActions: 'play none none none' },
      });
    },
    { scope: ref },
  );

  const cell = 'border-line p-5 md:p-6';

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-ink" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <div className="grid grid-cols-2 border-b border-line md:grid-cols-12">
        <div data-cell="" className={`${cell} col-span-2 border-b md:col-span-4 md:border-r md:border-b-0`}>
          <LogoLockup />
          <p className="mt-6 max-w-xs text-ash">Digital marketing, branding, video and AI for brands that want an unfair advantage.</p>
          <TLink
            to="/contact"
            label="Contact"
            className="group mt-8 inline-flex items-center gap-3 font-display text-xl font-bold uppercase stretch-wide hover:text-red"
          >
            Start a project
            <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
          </TLink>
        </div>
        <nav data-cell="" className={`${cell} border-r border-b md:col-span-2 md:border-b-0`} aria-label="Footer">
          <p className="label mb-4 text-smoke">Pages</p>
          <ul className="space-y-1.5">
            {navigation.map((n) => (
              <li key={n.to}>
                <TLink to={n.to} label={n.label} className="link-line text-bone/80 hover:text-bone">
                  {n.label}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>
        <div data-cell="" className={`${cell} border-b md:col-span-3 md:border-r md:border-b-0`}>
          <p className="label mb-4 text-smoke">Clients</p>
          <ul className="space-y-1.5">
            {projects.map((p) => (
              <li key={p.slug}>
                <TLink to={`/work/${p.slug}`} label={p.client} className="link-line text-bone/80 hover:text-bone">
                  {p.client}
                </TLink>
              </li>
            ))}
          </ul>
        </div>
        <div data-cell="" className={`${cell} col-span-2 md:col-span-3`}>
          <p className="label mb-4 text-smoke">Contact</p>
          <a href={`mailto:${site.email}`} className="link-line block text-bone">
            {site.email}
          </a>
          <a href={site.phone.href} className="link-line mt-1.5 inline-flex items-center gap-2 text-bone/80">
            {site.phone.display} {site.phone.sample && <SampleBadge />}
          </a>
          <p className="mt-4 text-ash">
            {site.location.city}, {site.location.region}, {site.location.country}
          </p>
          <a href={site.partner.url} target="_blank" rel="noopener" className="link-line mt-4 inline-flex items-center gap-1.5 text-ash hover:text-bone">
            Production partner — {site.partner.name} <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 border-b border-line md:grid-cols-12">
        <div data-cell="" className={`${cell} border-r border-b md:col-span-3 md:border-b-0`}>
          <p className="label text-smoke">Local time</p>
          <p className="mt-2 font-mono text-lg tabular-nums">
            {time} <span className="text-sm text-ash">IST</span>
          </p>
        </div>
        <div data-cell="" className={`${cell} border-b md:col-span-3 md:border-r md:border-b-0`}>
          <p className="label text-smoke">Coordinates</p>
          <p className="mt-2 font-mono text-lg">{site.location.coords}</p>
        </div>
        <div data-cell="" className={`${cell} border-r md:col-span-4`}>
          <p className="label mb-2 text-smoke">Follow</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener" className="link-line">
                    {s.label}
                  </a>
                ) : (
                  <span className="text-ash" title="Add the profile URL in src/data/site.ts">
                    {s.label}
                  </span>
                )}
              </li>
            ))}
            {site.socials.some((s) => s.sample) && <SampleBadge />}
          </ul>
        </div>
        <div data-cell="" className={`${cell} flex items-end justify-end md:col-span-2`}>
          <button type="button" onClick={() => scrollToTop(false)} className="group label inline-flex items-center gap-2 text-ash hover:text-bone">
            Back to top
            <span className="flex size-8 items-center justify-center rounded-full border border-line-strong transition-colors group-hover:border-red group-hover:bg-red">
              <ArrowUpRight className="size-3.5 -rotate-45" />
            </span>
          </button>
        </div>
      </div>

      <div data-word="" className="relative overflow-hidden px-page pt-[6vw]" aria-hidden>
        <div className="flex justify-between overflow-hidden font-display text-[calc((100vw-2*var(--spacing-page))/7.7)] leading-[0.78] font-black tracking-[-0.05em] uppercase stretch-wide">
          {WORD.split('').map((ch, i) => (
            <span key={i} data-letter="" className="inline-block">
              {ch}
            </span>
          ))}
        </div>
        <span
          data-word-line=""
          className="pointer-events-none absolute bottom-[-2vw] left-[38%] block h-[2px] w-[27vw] origin-left bg-red"
          style={{ transform: 'rotate(-59deg)' }}
        />
      </div>

      <div className="flex flex-col gap-3 px-page py-6 text-ash md:flex-row md:items-center md:justify-between">
        <p className="label" suppressHydrationWarning>
          © {new Date().getFullYear()} The Advantrix. All rights reserved.
        </p>
        <p className="label flex items-center gap-2">
          <TickGlyph className="text-red" /> Every second, made in {site.location.city}
        </p>
      </div>
    </footer>
  );
}
