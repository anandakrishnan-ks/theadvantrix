import { cn } from '@/lib/utils';

/**
 * Label that rolls up to an identical copy when its nearest `group` is hovered
 * or keyboard-focused. The copy is hidden from assistive tech.
 */
export function RollText({ children, className }: { children: string; className?: string }) {
  const move = 'block transition-transform duration-500 ease-[var(--ease-cut)] motion-reduce:transition-none';
  return (
    <span className={cn('relative inline-block h-[1.25em] overflow-hidden leading-[1.25]', className)}>
      <span className={cn(move, 'group-hover:-translate-y-full group-focus-visible:-translate-y-full')}>{children}</span>
      <span className={cn(move, 'absolute inset-x-0 top-full group-hover:-translate-y-full group-focus-visible:-translate-y-full')} aria-hidden>
        {children}
      </span>
    </span>
  );
}
