import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { scrollToTop } from '@/lib/scroll';
import { navigation, site } from '@/data/site';
import { services } from '@/data/services';
import { cn, pad, prefersReducedMotion } from '@/lib/utils';
import { LogoLockup, LogoOutline, TickGlyph } from '@/components/brand/Logo';
import { ArrowUpRight } from '@/components/ui/Arrow';
import { Marquee } from '@/components/ui/Marquee';
import { SampleBadge } from '@/components/ui/SectionLabel';
import { TLink } from './Transition';

const WORD = 'Advantrix';

/**
 * Footer: a running band of the eight services that leans with scroll speed,
 * a ruled grid of links over a slowly drifting 45° line field, and a wordmark
 * that rises letter by letter while a red rule draws beneath it.
 */
export function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const q = gsap.utils.selector(el);

      // Background loops run only while the footer is on screen.
      const io = new IntersectionObserver(([entry]) => el.toggleAttribute('data-play', entry.isIntersecting));
      io.observe(el);
      if (prefersReducedMotion()) return () => io.disconnect();

      // Curtain: the content travels slower than the page as the footer comes up.
      gsap.fromTo(q('[data-ft-inner]'), { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true } });
      gsap.fromTo(q('[data-ft-mark]'), { yPercent: 25, rotate: -6 }, { yPercent: -10, rotate: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true } });

      // The band leans into the scroll and straightens when you stop.
      const band = q('[data-ft-band]')[0];
      const lean = gsap.quickTo(band, 'skewX', { duration: 0.7, ease: 'power3' });
      let rest = 0;
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          lean(gsap.utils.clamp(-7, 7, self.getVelocity() / -280));
          window.clearTimeout(rest);
          rest = window.setTimeout(() => lean(0), 140);
        },
      });

      gsap.from(q('[data-cell]'), {
        autoAlpha: 0,
        y: 28,
        duration: 1,
        stagger: 0.06,
        ease: 'expo',
        scrollTrigger: { trigger: q('[data-ft-grid]')[0], start: 'top 88%', toggleActions: 'play none none none' },
      });

      gsap
        .timeline({ scrollTrigger: { trigger: q('[data-word]')[0], start: 'top 95%', end: 'bottom bottom', scrub: true } })
        .fromTo(q('[data-letter]'), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, ease: 'none' })
        .fromTo(q('[data-word-rule]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: 0.7 }, 0.1);

      return () => {
        io.disconnect();
        st.kill();
        window.clearTimeout(rest);
      };
    },
    { scope: ref },
  );

  const cell = 'border-line p-5 md:p-6';
  const link = 'link-line text-bone/80 transition-colors hover:text-bone';

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-ink" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>

      {/* Running background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="ft-anim footer-lines absolute inset-y-0 -right-16 -left-16 animate-[ft-drift_4s_linear_infinite]" />
        <div className="ft-anim hero-glow absolute -bottom-[40%] -left-[15%] size-[70rem] animate-[ft-float_18s_ease-in-out_infinite_alternate]" />
        <div data-ft-mark="" className="absolute top-[18%] -right-[10%] w-[min(60rem,90vw)] text-white/[0.035]">
          <LogoOutline className="w-full" />
        </div>
      </div>

      <div data-ft-inner="" className="relative">
        {/* Running band */}
        <div className="overflow-hidden border-b border-line py-7 md:py-9" aria-hidden>
          <div data-ft-band="">
            <Marquee duration={55}>
              {services.map((s, i) => (
                <span key={s.slug} className="flex items-center text-[clamp(2rem,5vw,4.5rem)]">
                  <span
                    className={cn(
                      'display px-[0.45em] leading-[1.15] whitespace-nowrap',
                      i % 2 ? 'text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.4)]' : 'text-bone',
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="h-[0.42em] w-[0.09em] -skew-x-[31deg] bg-red" />
                </span>
              ))}
            </Marquee>
          </div>
        </div>

        <div data-ft-grid="" className="grid grid-cols-2 border-b border-line md:grid-cols-12">
          <div data-cell="" className={`${cell} col-span-2 border-b md:col-span-4 md:border-r md:border-b-0`}>
            <LogoLockup />
            <p className="mt-6 max-w-xs text-ash">Digital marketing, branding, video and AI for brands that want an unfair advantage.</p>
            <TLink to="/contact" label="Contact" className="group mt-8 inline-flex items-center gap-3 font-display text-2xl font-light tracking-[-0.02em] transition-colors hover:text-red">
              Start a project
              <span className="flex size-9 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,transform] duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-white">
                <ArrowUpRight className="size-4" />
              </span>
            </TLink>
            <p className="mt-6 flex items-center gap-2 text-sm text-ash">
              <span className="size-1.5 animate-pulse rounded-full bg-red" /> Taking projects · {site.replyPromise}
            </p>
          </div>

          <nav data-cell="" className={`${cell} border-r border-b md:col-span-2 md:border-b-0`} aria-label="Footer">
            <p className="label mb-4 text-smoke">Pages</p>
            <ul className="space-y-1.5">
              {navigation.map((n) => (
                <li key={n.to}>
                  <TLink to={n.to} label={n.label} className={link}>
                    {n.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>

          <div data-cell="" className={`${cell} border-b md:col-span-3 md:border-r md:border-b-0`}>
            <p className="label mb-4 text-smoke">Services</p>
            <ul className="space-y-1.5">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <TLink to={`/services#${s.slug}`} label="Services" className="group flex items-baseline gap-3 text-bone/80 transition-colors hover:text-bone">
                    <span className="label w-5 shrink-0 text-smoke tabular-nums transition-colors group-hover:text-red-hot">{pad(i + 1)}</span>
                    <span className="link-line">{s.title}</span>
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
            <a href={site.phone.href} className={`${link} mt-1.5 inline-flex items-center gap-2`}>
              {site.phone.display} {site.phone.sample && <SampleBadge />}
            </a>
            <a href={site.whatsapp.href} target="_blank" rel="noopener" className="mt-1.5 flex items-center gap-1.5 text-bone/80 transition-colors hover:text-bone">
              <span className="link-line">WhatsApp us</span> <ArrowUpRight className="size-3.5" />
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
          <div data-cell="" className={`${cell} col-span-2 border-b md:col-span-8 md:border-r md:border-b-0`}>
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
          <div data-cell="" className={`${cell} col-span-2 flex items-center justify-end md:col-span-4`}>
            <button type="button" onClick={() => scrollToTop(false)} className="group label inline-flex items-center gap-3 text-ash hover:text-bone">
              Back to top
              <span className="flex size-9 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,transform] duration-500 group-hover:-translate-y-1 group-hover:border-red group-hover:bg-red group-hover:text-white">
                <ArrowUpRight className="size-3.5 -rotate-45" />
              </span>
            </button>
          </div>
        </div>

        <div data-word="" className="relative overflow-hidden px-page pt-[6vw] pb-[1.2vw]" aria-hidden>
          <div className="flex font-display text-[clamp(3.5rem,11vw,11rem)] leading-[1] font-extralight tracking-[-0.06em]">
            {WORD.split('').map((ch, i) => (
              <span key={i} data-letter="" className="inline-block">
                <span className="inline-block transition-[transform,color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-[0.08em] hover:text-red">{ch}</span>
              </span>
            ))}
          </div>
          <span data-word-rule="" className="absolute right-[var(--spacing-page)] bottom-0 left-[var(--spacing-page)] h-px origin-left bg-red" />
        </div>

        <div className="flex flex-col gap-3 px-page py-6 text-ash md:flex-row md:items-center md:justify-between">
          <p className="label" suppressHydrationWarning>
            © {new Date().getFullYear()} The Advantrix. All rights reserved.
          </p>
          <p className="label flex items-center gap-2">
            <TickGlyph className="text-red" /> Every second, made in {site.location.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
