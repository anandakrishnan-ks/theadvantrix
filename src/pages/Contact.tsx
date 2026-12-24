import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router';
import { gsap, useGSAP } from '@/lib/gsap';
import { services } from '@/data/services';
import { founders, site } from '@/data/site';
import { useLocalTime } from '@/hooks/useLocalTime';
import { cn, prefersReducedMotion } from '@/lib/utils';
import { Seo } from '@/components/ui/Seo';
import { PageHero } from '@/components/sections/PageHero';
import { SampleBadge } from '@/components/ui/SectionLabel';
import { Magnetic } from '@/components/motion/Magnetic';
import { ArrowRight, ArrowUpRight } from '@/components/ui/Arrow';
import { TickGlyph } from '@/components/brand/Logo';

const BUDGETS = ['Not sure yet', 'Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 – 5 lakh', '₹5 lakh+'];
type Errors = Partial<Record<'name' | 'email', string>>;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function Contact() {
  const [params] = useSearchParams();
  const preset = params.get('service');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sentName, setSentName] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const time = useLocalTime();

  // Pre-select a service passed as ?service=slug (after hydration, so server and client markup match).
  useEffect(() => {
    const s = services.find((x) => x.slug === preset);
    if (!s || !form.current) return;
    const box = form.current.querySelector<HTMLInputElement>(`input[name="services"][value="${s.title}"]`);
    if (box) box.checked = true;
  }, [preset, status]);

  useGSAP(
    () => {
      if (status !== 'sent' || !done.current || prefersReducedMotion()) return;
      const q = gsap.utils.selector(done);
      gsap
        .timeline()
        .fromTo(q('[data-check]'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.9, ease: 'cut' })
        .from(q('[data-done-item]'), { y: 24, autoAlpha: 0, duration: 0.9, ease: 'expo', stagger: 0.08 }, 0.3);
    },
    { dependencies: [status], scope: done },
  );

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const next: Errors = {};
    if (!name) next.name = 'Please tell us your name.';
    if (!EMAIL.test(email)) next.email = 'Please add a valid email so we can reply.';
    setErrors(next);
    if (Object.keys(next).length) {
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }
    const payload = {
      name,
      company: String(data.get('company') ?? '').trim(),
      email,
      phone: String(data.get('phone') ?? '').trim(),
      services: data.getAll('services').map(String),
      budget: String(data.get('budget') ?? ''),
      details: String(data.get('details') ?? '').trim(),
    };
    setStatus('sending');
    try {
      if (site.contactEndpoint) {
        const res = await fetch(site.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else {
        const lines = [
          `Name: ${payload.name}`,
          payload.company ? `Company: ${payload.company}` : null,
          `Email: ${payload.email}`,
          payload.phone ? `Phone: ${payload.phone}` : null,
          payload.services.length ? `Services: ${payload.services.join(', ')}` : null,
          payload.budget ? `Budget: ${payload.budget}` : null,
          '',
          payload.details,
        ].filter((l): l is string => l !== null);
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry — ${payload.name}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
      }
      setSentName(name.split(' ')[0]);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const field = 'peer w-full border-0 border-b border-line-strong bg-transparent px-0 pt-7 pb-3 text-lg text-bone outline-none transition-colors placeholder:text-transparent focus:border-red aria-[invalid=true]:border-red-hot';
  const floating = 'label pointer-events-none absolute top-1 left-0 text-smoke transition-colors peer-focus:text-red-hot';

  return (
    <div>
      <Seo title="Contact" path="/contact" description="Tell us about your brand and what you need. The Advantrix replies within one working day with ideas and a plan." />
      <PageHero
        index="01"
        label="Contact"
        title={
          <>
            Ready to take
            <br />
            <span className="text-red">the advantage?</span>
          </>
        }
        intro={<p>Tell us about your brand and what you need. We’ll come back within one working day with ideas and a plan.</p>}
      />

      <section className="theme-light panel grid-page gap-y-16 px-page py-[clamp(3rem,6vw,6rem)]" aria-label="Enquiry">
        <div className="col-span-12 lg:col-span-7">
          {status === 'sent' ? (
            <div ref={done} className="rounded-media border border-line bg-coal p-8 md:p-12" role="status">
              <svg viewBox="0 0 64 64" className="size-16" aria-hidden>
                <path data-check="" d="M10 34 L26 50 L54 14" fill="none" stroke="#DA1717" strokeWidth="4" strokeLinecap="square" />
              </svg>
              <p data-done-item="" className="display mt-8 text-h3">
                Thank you{sentName ? `, ${sentName}` : ''}.
              </p>
              <p data-done-item="" className="mt-4 max-w-md text-ash">
                {site.contactEndpoint
                  ? 'Your enquiry is with us. ' + site.replyPromise
                  : `Your email app should now open with your enquiry ready to send to ${site.email}. ${site.replyPromise}`}
              </p>
              <button data-done-item="" type="button" onClick={() => setStatus('idle')} className="label mt-8 text-ash underline-offset-4 hover:text-bone hover:underline">
                Send another enquiry
              </button>
            </div>
          ) : (
            <form ref={form} onSubmit={submit} noValidate className="space-y-10" aria-describedby="form-note">
              <div className="grid gap-10 md:grid-cols-2">
                <div className="relative">
                  <input id="f-name" name="name" type="text" autoComplete="name" placeholder="Your name" className={field} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'e-name' : undefined} required />
                  <label htmlFor="f-name" className={floating}>
                    Your name *
                  </label>
                  {errors.name && (
                    <p id="e-name" className="mt-2 text-sm text-red-hot">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div className="relative">
                  <input id="f-company" name="company" type="text" autoComplete="organization" placeholder="Company" className={field} />
                  <label htmlFor="f-company" className={floating}>
                    Company
                  </label>
                </div>
                <div className="relative">
                  <input id="f-email" name="email" type="email" autoComplete="email" placeholder="Email" className={field} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'e-email' : undefined} required />
                  <label htmlFor="f-email" className={floating}>
                    Email *
                  </label>
                  {errors.email && (
                    <p id="e-email" className="mt-2 text-sm text-red-hot">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="relative">
                  <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone" className={field} />
                  <label htmlFor="f-phone" className={floating}>
                    Phone / WhatsApp
                  </label>
                </div>
              </div>

              <fieldset>
                <legend className="label mb-5 text-smoke">What do you need?</legend>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => (
                    <label key={s.slug} className="group cursor-pointer">
                      <input type="checkbox" name="services" value={s.title} className="peer sr-only" />
                      <span className="label flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-ash transition-colors duration-300 group-hover:border-bone group-hover:text-bone peer-checked:border-red peer-checked:bg-red peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red-hot">
                        {s.title}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="label mb-5 text-smoke">Budget</legend>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b, i) => (
                    <label key={b} className="group cursor-pointer">
                      <input type="radio" name="budget" value={b} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="label flex rounded-full border border-line-strong px-4 py-2.5 text-ash transition-colors duration-300 group-hover:border-bone group-hover:text-bone peer-checked:border-bone peer-checked:bg-bone peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-red-hot">
                        {b}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="relative">
                <textarea id="f-details" name="details" rows={5} placeholder="Project details" className={cn(field, 'resize-y')} />
                <label htmlFor="f-details" className={floating}>
                  Project details
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <Magnetic>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative inline-flex h-16 items-center gap-3 overflow-hidden rounded-full bg-red px-8 text-lg font-medium text-white disabled:opacity-60"
                  >
                    <span className="absolute inset-0 translate-x-[-135%] skew-x-[-31deg] scale-x-125 bg-bone transition-transform duration-700 ease-[var(--ease-cut)] group-hover:translate-x-0" aria-hidden />
                    <span data-magnetic-label="" className="relative flex items-center gap-3 transition-colors duration-500 group-hover:text-ink">
                      {status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowRight />
                    </span>
                  </button>
                </Magnetic>
                <p id="form-note" className="max-w-xs text-sm text-ash">
                  {status === 'error' ? (
                    <span className="text-red-hot">
                      Something went wrong. Please email us at <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
                    </span>
                  ) : (
                    'Fields marked * are required. We only use your details to reply to this enquiry.'
                  )}
                </p>
              </div>
            </form>
          )}
        </div>

        <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
          <div className="space-y-3 lg:sticky lg:top-28">
            <div className="rounded-media border border-line bg-coal p-6">
              <p className="label mb-3 text-smoke">Email</p>
              <a href={`mailto:${site.email}`} className="link-line font-display text-[clamp(1.15rem,1.6vw,1.5rem)] font-light tracking-[-0.02em] break-words">
                {site.email}
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-media border border-line bg-coal p-6">
                <p className="label mb-3 text-smoke">Phone</p>
                <a href={site.phone.href} className="link-line text-bone">
                  {site.phone.display}
                </a>
                {site.phone.sample && <SampleBadge className="mt-3" />}
              </div>
              <div className="rounded-media border border-line bg-coal p-6">
                <p className="label mb-3 text-smoke">WhatsApp</p>
                <a href={site.whatsapp.href} target="_blank" rel="noopener" className="group inline-flex items-center gap-1.5 text-bone">
                  <span className="link-line">Message us</span> <ArrowUpRight className="size-3.5" />
                </a>
                {site.whatsapp.sample && <SampleBadge className="mt-3" />}
              </div>
            </div>
            <div className="rounded-media border border-line bg-coal p-6">
              <p className="label mb-3 text-smoke">Studio</p>
              <p className="text-bone">
                {site.location.city}, {site.location.region}, {site.location.country}
              </p>
              <p className="label mt-3 flex items-center justify-between text-ash">
                <span className="tabular-nums">IST {time}</span>
                <span>{site.location.coords}</span>
              </p>
            </div>
            <div className="rounded-media border border-line bg-coal p-6">
              <p className="label mb-3 text-smoke">Founder & CEO</p>
              <p className="text-bone">{founders[0].name}</p>
              <p className="label mt-4 flex items-center gap-2 text-ash">
                <TickGlyph className="text-red" /> {site.replyPromise}
              </p>
            </div>
          </div>
        </aside>
      </section>
      <div className="h-section" aria-hidden />
    </div>
  );
}
