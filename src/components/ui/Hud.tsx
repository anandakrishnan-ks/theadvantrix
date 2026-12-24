import { cn } from '@/lib/utils';

/** Viewfinder corner brackets — the HUD frame borrowed from instrument displays. */
export function HudCorners({ className }: { className?: string }) {
  return (
    <div className={cn('pointer-events-none absolute', className)} aria-hidden>
      <span className="hud-corner" data-pos="tl" />
      <span className="hud-corner" data-pos="tr" />
      <span className="hud-corner" data-pos="bl" />
      <span className="hud-corner" data-pos="br" />
    </div>
  );
}
