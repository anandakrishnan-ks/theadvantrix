import { stats } from '@/data/proof';
import { SHOW_SAMPLE_BADGES } from '@/data/site';
import { pad } from '@/lib/utils';
import { SectionLabel, SampleBadge } from '@/components/ui/SectionLabel';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { Odometer } from '@/components/motion/Odometer';

const format = (v: number, p?: number) => (Number.isInteger(v) ? pad(v, p ?? 1) : v.toFixed(1));

/** Impact — rolling odometer figures in a ruled grid. Real facts first; samples are badged. */
export function Impact({ index = '07' }: { index?: string }) {
  return (
    <section id="impact" data-section="07" data-label="Impact" className="relative border-t border-line px-page py-section" aria-labelledby="impact-title">
      <div className="grid-page mb-16 gap-y-8 md:mb-24">
        <div className="col-span-12 md:col-span-8">
          <SectionLabel index={index} className="mb-8">
            Impact
          </SectionLabel>
          <SplitReveal as="h2" id="impact-title" className="display text-h2">
            Numbers we hold <span className="text-red">ourselves to.</span>
          </SplitReveal>
        </div>
        <SplitReveal as="p" className="col-span-12 self-end text-ash md:col-span-4">
          We report what moves your business. These are the figures we can put our name to today.
        </SplitReveal>
      </div>

      <dl className="grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s, i) => (
          <div key={s.label} className="group relative flex min-h-[15rem] flex-col justify-between border-r border-b border-line p-6 md:min-h-[19rem] md:p-8">
            <div className="flex items-start justify-between gap-4">
              <dt className="label text-ash">
                <span className="mr-2 text-red-hot">{pad(i + 1)}</span>
                {s.label}
              </dt>
              {s.sample && SHOW_SAMPLE_BADGES && <SampleBadge />}
            </div>
            <dd>
              <span className="flex items-start font-display text-[clamp(5rem,10vw,9.5rem)] leading-[0.85] font-black tracking-[-0.04em] stretch-cond">
                {s.prefix}
                <Odometer value={format(s.value, s.pad)} spins={1} delay={i * 0.05} />
                <span className="text-red">{s.suffix}</span>
              </span>
              <span className="mt-4 block min-h-[2.8em] max-w-[24ch] text-sm text-ash">{s.note}</span>
            </dd>
            <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-red transition-[width] duration-700 ease-[var(--ease-out-expo)] group-hover:w-full" aria-hidden />
          </div>
        ))}
      </dl>
    </section>
  );
}
