import { useEffect, useRef } from 'react';
import { appStore, useApp } from '@/lib/store';
import { lockScroll, unlockScroll } from '@/lib/scroll';
import { mediaUrl } from '@/lib/media';
import { asset } from '@/lib/base';

/** Brand film in a native modal <dialog> (focus handling + Esc for free). */
export function FilmDialog() {
  const open = useApp((s) => s.filmOpen);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const d = dialog.current;
    const v = video.current;
    if (!d || !v) return;
    if (open && !d.open) {
      d.showModal();
      lockScroll();
      v.currentTime = 0;
      v.play().catch(() => {});
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialog}
      onClose={() => {
        video.current?.pause();
        unlockScroll();
        appStore.set({ filmOpen: false });
      }}
      onClick={(e) => e.target === e.currentTarget && appStore.set({ filmOpen: false })}
      className="m-auto max-h-none w-[min(92vw,1280px)] max-w-none overflow-visible bg-transparent p-0 text-bone backdrop:bg-ink/90 backdrop:backdrop-blur-sm"
      aria-label="The Advantrix brand film"
    >
      <div className="relative aspect-video w-full bg-coal">
        <video ref={video} src={asset('video/film.mp4')} poster={mediaUrl('production/film', 1600)} controls playsInline preload="none" className="size-full" />
        <button
          type="button"
          onClick={() => appStore.set({ filmOpen: false })}
          className="label absolute -top-12 right-0 flex items-center gap-3 text-ash hover:text-bone"
          autoFocus
        >
          Close
          <span className="relative flex size-9 items-center justify-center rounded-full border border-line-strong">
            <span className="absolute h-px w-3.5 rotate-45 bg-current" />
            <span className="absolute h-px w-3.5 -rotate-45 bg-current" />
          </span>
        </button>
      </div>
    </dialog>
  );
}
