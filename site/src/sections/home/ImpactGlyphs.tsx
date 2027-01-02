import { useId } from 'react';
import { gsap } from '@/lib/gsap';
import { services } from '@/data/services';
import type { Stat, StatGlyph } from '@/data/proof';
import { TAN_LEG } from '@/lib/utils';

/*
 * The graphics inside the Impact cards. Each one is drawn in its FINISHED state
 * (that is what the pre-rendered HTML shows), and each has a driver that resets it
 * and then follows the counter: driver(card, stat) returns update(p), p from 0 to 1.
 */

const f = (n: number) => Number(n.toFixed(2));
const MONO = { fontFamily: 'var(--font-mono)', letterSpacing: 1 } as const;

/* ---------- 08 · ring: one segment per discipline ---------- */
const RING = { cx: 220, cy: 170, r: 108, labels: 134 };
const rad = (deg: number) => (deg * Math.PI) / 180;
const polar = (deg: number, r: number) => [f(RING.cx + r * Math.cos(rad(deg))), f(RING.cy + r * Math.sin(rad(deg)))] as const;
const arc = (from: number, to: number) => {
  const [x1, y1] = polar(from, RING.r);
  const [x2, y2] = polar(to, RING.r);
  return `M${x1} ${y1} A${RING.r} ${RING.r} 0 0 1 ${x2} ${y2}`;
};

function Ring() {
  const names = services.map((s) => s.short.toUpperCase());
  const step = 360 / names.length;
  return (
    <svg viewBox="0 0 440 340" className="h-auto w-full max-w-[24rem]" style={MONO}>
      <circle cx={RING.cx} cy={RING.cy} r={84} fill="none" stroke="var(--color-line-strong)" strokeDasharray="1 7" />
      {[45, 135, 225, 315].map((a) => {
        const [x1, y1] = polar(a, 90);
        const [x2, y2] = polar(a, 98);
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-line-strong)" />;
      })}
      {names.map((name, k) => {
        const mid = -90 + k * step;
        const d = arc(mid - step / 2 + 3.5, mid + step / 2 - 3.5);
        const [lx, ly] = polar(mid, RING.labels);
        const c = Math.cos(rad(mid));
        const s = Math.sin(rad(mid));
        return (
          <g key={name}>
            <path d={d} fill="none" stroke="var(--color-steel)" strokeWidth={10} />
            <path data-seg="" d={d} fill="none" stroke="var(--color-red)" strokeWidth={10} />
            <text
              data-ring-label=""
              data-on=""
              x={lx}
              y={f(ly + (s > 0.5 ? 10 : s < -0.5 ? -2 : 4))}
              textAnchor={c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'}
              fontSize={11}
            >
              {name}
            </text>
          </g>
        );
      })}
      <g data-ring-core="">
        <text x={RING.cx} y={RING.cy - 3} textAnchor="middle" fontSize={12} fill="var(--color-red-hot)">
          ONE
        </text>
        <text x={RING.cx} y={RING.cy + 14} textAnchor="middle" fontSize={12} fill="var(--color-bone)">
          TEAM
        </text>
      </g>
    </svg>
  );
}

/* ---------- 05 · slabs: rising bars at the logo's 59° ---------- */
const SLAB = { base: 92, w: 24, gap: 20, min: 28, max: 74 };

function Slabs({ count }: { count: number }) {
  const id = useId().replace(/:/g, '');
  const hs = Array.from({ length: count }, (_, i) => f(SLAB.min + ((SLAB.max - SLAB.min) * i) / Math.max(1, count - 1)));
  const x = (i: number) => 8 + i * (SLAB.w + SLAB.gap);
  const last = count - 1;
  const lastTop = x(last) + hs[last] / TAN_LEG;
  const width = Math.ceil(x(last) + SLAB.w + SLAB.max / TAN_LEG + 10);
  return (
    <svg viewBox={`0 0 ${width} 98`} className="h-auto w-full max-w-[12rem]">
      <defs>
        <clipPath id={`slab-${id}`}>
          <rect width={width} height={SLAB.base} />
        </clipPath>
      </defs>
      <g clipPath={`url(#slab-${id})`}>
        {hs.map((h, i) => {
          const dx = f(h / TAN_LEG);
          const x0 = x(i);
          return (
            <polygon
              key={i}
              data-slab=""
              data-h={h}
              points={`${x0},${SLAB.base} ${x0 + SLAB.w},${SLAB.base} ${f(x0 + SLAB.w + dx)},${f(SLAB.base - h)} ${f(x0 + dx)},${f(SLAB.base - h)}`}
              fill={i === last ? 'var(--color-red)' : 'var(--color-bone)'}
              fillOpacity={i === last ? 1 : 0.86}
            />
          );
        })}
      </g>
      <line x1={0} x2={width} y1={SLAB.base + 0.5} y2={SLAB.base + 0.5} stroke="var(--color-line-strong)" />
      {/* "building right now": a caret blinks above the newest brand */}
      <rect data-caret="" className="stat-blink" x={f(lastTop + 4)} y={f(SLAB.base - hs[last] - 12)} width={SLAB.w - 8} height={3} fill="var(--color-red)" />
    </svg>
  );
}

/* ---------- 04 · converge: four lines become the one red line ---------- */
const MEET = { x: 132, y: 50 };

function Converge({ count }: { count: number }) {
  const ys = Array.from({ length: count }, (_, i) => f(14 + (72 * i) / Math.max(1, count - 1)));
  return (
    <svg viewBox="0 0 240 100" className="h-auto w-full max-w-[12rem]">
      {ys.map((y) => (
        <g key={y}>
          <circle cx={5} cy={y} r={3} fill="var(--color-bone)" />
          {/* flat, then 45° into the meeting point — the logo's main angle */}
          <path data-line="" d={`M5 ${y} H${f(MEET.x - Math.abs(y - MEET.y))} L${MEET.x} ${MEET.y}`} fill="none" stroke="var(--color-ash)" strokeWidth={1.5} />
        </g>
      ))}
      <path data-one="" d={`M${MEET.x} ${MEET.y} H222`} fill="none" stroke="var(--color-red)" strokeWidth={2.5} />
      <rect data-one-end="" x={222} y={MEET.y - 4} width={8} height={8} fill="var(--color-red)" />
    </svg>
  );
}

/* ---------- 01 · reply: enquiry to reply inside one working day ---------- */
const TRACK = { x0: 10, x1: 230, y: 26 };

function Reply() {
  const hours = 10; // 09:00 to 18:00
  return (
    <svg viewBox="0 0 240 64" className="h-auto w-full max-w-[12rem]" style={MONO}>
      <line x1={TRACK.x0} x2={TRACK.x1} y1={TRACK.y} y2={TRACK.y} stroke="var(--color-line-strong)" strokeWidth={1.5} />
      {Array.from({ length: hours }, (_, i) => {
        const x = f(TRACK.x0 + ((TRACK.x1 - TRACK.x0) * i) / (hours - 1));
        return <line key={i} x1={x} x2={x} y1={TRACK.y - 5} y2={TRACK.y + 5} stroke="var(--color-line-strong)" />;
      })}
      <path data-track="" d={`M${TRACK.x0} ${TRACK.y} H${TRACK.x1}`} fill="none" stroke="var(--color-red)" strokeWidth={2.5} />
      <circle cx={TRACK.x0} cy={TRACK.y} r={3.5} fill="var(--color-bone)" />
      <circle data-dot="" cx={TRACK.x1} cy={TRACK.y} r={5.5} fill="var(--color-red)" />
      <text x={TRACK.x0} y={54} fontSize={9} fill="var(--color-ash)">
        ENQUIRY
      </text>
      <text data-reply="" data-on="" x={TRACK.x1} y={54} fontSize={9} textAnchor="end">
        REPLY
      </text>
    </svg>
  );
}

/* ---------- 120 · grid: one cell per creative, filled column by column ---------- */
const GRID = { cols: 20, rows: 6, pitch: 9, cell: 6 };

function Cells() {
  const n = GRID.cols * GRID.rows;
  return (
    <svg viewBox={`0 0 ${GRID.cols * GRID.pitch - (GRID.pitch - GRID.cell)} ${GRID.rows * GRID.pitch - (GRID.pitch - GRID.cell)}`} className="h-auto w-full max-w-[12rem]">
      {Array.from({ length: n }, (_, i) => (
        <rect
          key={i}
          data-cell=""
          data-on=""
          data-last={i === n - 1 ? '' : undefined}
          x={Math.floor(i / GRID.rows) * GRID.pitch}
          y={(i % GRID.rows) * GRID.pitch}
          width={GRID.cell}
          height={GRID.cell}
          rx={1}
        />
      ))}
    </svg>
  );
}

/* ---------- 3.4× · chart: a rising line over the 1× break-even ---------- */
const CHART = { x0: 10, x1: 230, floor: 88, unit: 22 };
const SERIES = [1, 1.35, 1.25, 1.8, 2.15, 2.05, 2.75, 3.4];
const cy = (v: number) => f(CHART.floor - v * CHART.unit);

function Chart() {
  const id = useId().replace(/:/g, '');
  const pts = SERIES.map((v, i) => [f(CHART.x0 + ((CHART.x1 - CHART.x0) * i) / (SERIES.length - 1)), cy(v)] as const);
  const line = `M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`;
  const area = `${line} L${CHART.x1} ${CHART.floor} L${CHART.x0} ${CHART.floor} Z`;
  const [ex, ey] = pts[pts.length - 1];
  return (
    <svg viewBox="0 0 240 96" className="h-auto w-full max-w-[12rem]" style={MONO}>
      <defs>
        <linearGradient id={`area-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-red)" stopOpacity={0.22} />
          <stop offset="1" stopColor="var(--color-red)" stopOpacity={0} />
        </linearGradient>
        <clipPath id={`reveal-${id}`}>
          <rect data-reveal="" x={0} y={0} width={240} height={96} />
        </clipPath>
      </defs>
      <line x1={CHART.x0} x2={CHART.x1} y1={cy(1)} y2={cy(1)} stroke="var(--color-line-strong)" strokeDasharray="3 4" />
      <text x={CHART.x1} y={cy(1) + 12} textAnchor="end" fontSize={9} fill="var(--color-ash)">
        1×
      </text>
      <path d={area} fill={`url(#area-${id})`} clipPath={`url(#reveal-${id})`} />
      <path data-chart="" d={line} fill="none" stroke="var(--color-red)" strokeWidth={2} strokeLinejoin="round" />
      <circle data-dot="" cx={ex} cy={ey} r={4.5} fill="var(--color-red)" />
    </svg>
  );
}

export function Glyph({ stat }: { stat: Stat }) {
  switch (stat.glyph) {
    case 'ring':
      return <Ring />;
    case 'slabs':
      return <Slabs count={stat.value} />;
    case 'converge':
      return <Converge count={stat.value} />;
    case 'reply':
      return <Reply />;
    case 'grid':
      return <Cells />;
    case 'chart':
      return <Chart />;
  }
}

/* ------------------------------------------------------------------ */
/* Drivers: reset the finished drawing, then return update(p)          */
/* ------------------------------------------------------------------ */

type Update = (p: number) => void;
type Driver = (card: HTMLElement) => Update;

const all = <T extends Element = SVGElement>(card: HTMLElement, sel: string) => Array.from(card.querySelectorAll<T>(sel));

/** Lights items one by one as round(p × items) grows; `reveal` runs once per item. */
function stepper(count: number, reveal: (i: number) => void, done?: () => void): Update {
  let lit = 0;
  return (p) => {
    const n = Math.round(p * count);
    for (; lit < n; lit++) reveal(lit);
    if (lit === count && done) {
      done();
      done = undefined;
    }
  };
}

export const DRIVERS: Record<StatGlyph, Driver> = {
  ring(card) {
    const segs = all(card, '[data-seg]');
    const labels = all(card, '[data-ring-label]');
    const core = card.querySelector('[data-ring-core]');
    gsap.set(segs, { drawSVG: '0%' });
    gsap.set(core, { autoAlpha: 0, scale: 0.7, svgOrigin: `${RING.cx} ${RING.cy}` });
    labels.forEach((l) => l.removeAttribute('data-on'));
    return stepper(
      segs.length,
      (i) => {
        gsap.to(segs[i], { drawSVG: '100%', duration: 0.7, ease: 'expo' });
        labels[i].setAttribute('data-on', '');
      },
      () => gsap.to(core, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'expo', delay: 0.15 }),
    );
  },

  slabs(card) {
    const slabs = all(card, '[data-slab]');
    const caret = card.querySelector('[data-caret]');
    gsap.set(slabs, { y: (_: number, el: SVGElement) => Number(el.dataset.h) + 2 });
    gsap.set(caret, { autoAlpha: 0 });
    return stepper(
      slabs.length,
      (i) => gsap.to(slabs[i], { y: 0, duration: 1, ease: 'expo' }),
      () => gsap.to(caret, { autoAlpha: 1, duration: 0.3, delay: 0.5, clearProps: 'opacity,visibility' }),
    );
  },

  converge(card) {
    const lines = all(card, '[data-line]');
    const one = card.querySelector('[data-one]');
    const end = card.querySelector('[data-one-end]');
    gsap.set(lines, { drawSVG: '0%' });
    gsap.set(one, { drawSVG: '0%' });
    gsap.set(end, { autoAlpha: 0, scale: 0, svgOrigin: `226 ${MEET.y}` });
    return stepper(
      lines.length,
      (i) => gsap.to(lines[i], { drawSVG: '100%', duration: 0.8, ease: 'power2.inOut' }),
      () =>
        gsap
          .timeline({ delay: 0.5 })
          .to(one, { drawSVG: '100%', duration: 0.7, ease: 'power2.inOut' })
          .to(end, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(3)' }, '-=0.1'),
    );
  },

  reply(card) {
    const track = card.querySelector('[data-track]');
    const dot = card.querySelector('[data-dot]');
    const label = card.querySelector('[data-reply]');
    label?.removeAttribute('data-on');
    gsap.set(track, { drawSVG: '0%' });
    let arrived = false;
    return (p) => {
      gsap.set(track, { drawSVG: `0% ${p * 100}%` });
      gsap.set(dot, { attr: { cx: f(TRACK.x0 + (TRACK.x1 - TRACK.x0) * p) } });
      if (!arrived && p >= 1) {
        arrived = true;
        label?.setAttribute('data-on', '');
        gsap.fromTo(dot, { scale: 1 }, { scale: 1.6, duration: 0.25, yoyo: true, repeat: 1, svgOrigin: `${TRACK.x1} ${TRACK.y}`, ease: 'power2.out' });
      }
    };
  },

  grid(card) {
    const cells = all(card, '[data-cell]');
    cells.forEach((c) => c.removeAttribute('data-on'));
    return stepper(cells.length, (i) => cells[i].setAttribute('data-on', ''));
  },

  chart(card) {
    const line = card.querySelector<SVGPathElement>('[data-chart]')!;
    const dot = card.querySelector('[data-dot]');
    const reveal = card.querySelector('[data-reveal]');
    const len = line.getTotalLength();
    gsap.set(line, { drawSVG: '0%' });
    return (p) => {
      const pt = line.getPointAtLength(len * p);
      gsap.set(line, { drawSVG: `0% ${p * 100}%` });
      gsap.set(dot, { attr: { cx: f(pt.x), cy: f(pt.y) } });
      gsap.set(reveal, { attr: { width: f(pt.x) } });
    };
  },
};
