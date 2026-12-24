import { useEffect, useRef } from 'react';
import { prefersReducedMotion, isTouchDevice } from '@/lib/utils';

/**
 * "Advantage field" — a grid of short dashes resting at the logo's 45° angle.
 * A slow wave keeps it alive; near the pointer the dashes turn to face it and
 * glow red. One 2D canvas, three batched paths per frame, paused off-screen.
 */
export function HeroField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = prefersReducedMotion();
    const touch = isTouchDevice();
    const BASE = Math.PI / 4; // 45°
    let w = 0;
    let h = 0;
    let dpr = 1;
    let spacing = 36;
    let cols = 0;
    let rows = 0;
    let angles = new Float32Array(0);
    let infl = new Float32Array(0);
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let raf = 0;
    let running = false;
    let visible = true;
    let t0 = performance.now();

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      spacing = w < 768 ? 30 : w < 1440 ? 36 : 42;
      cols = Math.ceil(w / spacing) + 1;
      rows = Math.ceil(h / spacing) + 1;
      angles = new Float32Array(cols * rows).fill(BASE);
      infl = new Float32Array(cols * rows);
      if (reduce) draw(0);
    };

    const draw = (time: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
      const R = Math.max(180, Math.min(w, h) * 0.32);
      const t = time * 0.00045;
      const dim = new Path2D();
      const mid = new Path2D();
      const hot = new Path2D();
      const ox = (w - (cols - 1) * spacing) / 2;
      const oy = (h - (rows - 1) * spacing) / 2;

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const x = ox + i * spacing;
          const y = oy + j * spacing;
          const wave = BASE + Math.sin(t * 2 + x * 0.0035 + y * 0.0028) * 0.32;
          let target = wave;
          let f = 0;
          if (pointer.active) {
            const dx = pointer.x - x;
            const dy = pointer.y - y;
            const d = Math.hypot(dx, dy);
            f = Math.max(0, 1 - d / R);
            f = f * f * (3 - 2 * f);
            if (f > 0) {
              let a = Math.atan2(dy, dx);
              // dashes are symmetric: pick the orientation closest to the wave
              let diff = a - wave;
              diff = Math.atan2(Math.sin(diff), Math.cos(diff));
              if (diff > Math.PI / 2) a -= Math.PI;
              else if (diff < -Math.PI / 2) a += Math.PI;
              target = wave + (a - wave) * f;
            }
          }
          infl[k] += (f - infl[k]) * 0.12;
          let cur = angles[k];
          let delta = target - cur;
          delta = Math.atan2(Math.sin(delta), Math.cos(delta));
          cur += delta * (reduce ? 1 : 0.1);
          angles[k] = cur;
          const fi = infl[k];
          const len = 4 + fi * 9;
          const cx = Math.cos(cur) * len;
          const cy = Math.sin(cur) * len;
          const p = fi > 0.5 ? hot : fi > 0.12 ? mid : dim;
          p.moveTo(x - cx, y - cy);
          p.lineTo(x + cx, y + cy);
        }
      }
      ctx.lineCap = 'round';
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = 'rgba(243,241,236,0.11)';
      ctx.stroke(dim);
      ctx.strokeStyle = 'rgba(243,241,236,0.42)';
      ctx.stroke(mid);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#DA1717';
      ctx.stroke(hot);
    };

    const loop = (now: number) => {
      draw(now - t0);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    t0 = performance.now();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const target = canvas.parentElement ?? window;
    target.addEventListener('pointermove', onMove as EventListener, { passive: true });
    target.addEventListener('pointerleave', onLeave);
    if (touch) target.addEventListener('pointerup', onLeave);
    document.addEventListener('visibilitychange', onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      target.removeEventListener('pointermove', onMove as EventListener);
      target.removeEventListener('pointerleave', onLeave);
      target.removeEventListener('pointerup', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
