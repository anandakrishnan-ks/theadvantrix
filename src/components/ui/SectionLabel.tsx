import { cn } from '@/lib/utils';
import { TickGlyph } from '@/components/brand/Logo';

/** `(02) ——— SERVICES` — the one formula every section label follows. */
export function SectionLabel({ index, children, className }: { index: string; children: string; className?: string }) {
  return (
    <p className={cn('label flex items-center gap-3 text-ash', className)}>
      <span className="text-red-hot">({index})</span>
      <span className="h-px w-8 bg-line-strong" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

export function SampleBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn('label inline-flex items-center gap-1.5 border border-red/50 px-1.5 py-0.5 text-[10px] text-red-hot', className)}
      title="Placeholder content — replace before launch (src/data/proof.ts)"
    >
      <TickGlyph className="h-2" /> Sample
    </span>
  );
}
