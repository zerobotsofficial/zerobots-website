"use client";


import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useScrollScene } from "@/lib/useScrollScene";

/**
 * Small robotics animations that live in the empty space between sections.
 * Each one is driven by scroll: it moves only while you scroll past it.
 *
 * It takes up no layout space (negative margins), sits behind content,
 * and is drawn on a wide 1200×160 canvas cropped to the screen, so the
 * interesting part is always in the middle (x 400–800) for phones.
 */
export type BridgeVariant = "trace" | "peek" | "gears" | "signal";

const W = 1200;
const H = 160;

export function SectionBridge({ variant }: { variant: BridgeVariant }) {
  const root = useRef<HTMLDivElement>(null);

  useScrollScene(root, ({ el, q }) => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
    });
    BUILD[variant](tl, q);
  });

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="section-bridge pointer-events-none relative z-0 -my-[70px] h-[140px] md:-my-[80px] md:h-[160px] w-full overflow-hidden"
    >
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-y-0 left-1/2 h-full w-full -translate-x-1/2 md:max-w-[1200px]">
        {ART[variant]}
      </svg>
    </div>
  );
}

type Q = ReturnType<typeof gsap.utils.selector>;
const BUILD: Record<BridgeVariant, (tl: gsap.core.Timeline, q: Q) => void> = {
  // A signal trace draws itself, pulses run along it, the chip in the middle wakes up.
  trace(tl, q) {
    tl.fromTo(q(".br-draw"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.45 }, 0)
      .fromTo(q(".br-pulse"), { strokeDashoffset: 0 }, { strokeDashoffset: -1, duration: 1, stagger: 0.12 }, 0)
      .fromTo(q(".br-pad"), { opacity: 0.15 }, { opacity: 1, duration: 0.08, stagger: 0.06 }, 0.2)
      .fromTo(q(".br-led"), { opacity: 0.15 }, { opacity: 1, duration: 0.1 }, 0.45)
      .to(q(".br-led"), { opacity: 0.3, duration: 0.1 }, 0.85);
  },
  peek(tl, q) {
    tl.fromTo(q(".br-dot"), { opacity: 0.12 }, { opacity: 0.9, duration: 0.12, stagger: { each: 0.02, from: "center" } }, 0.05);
  },
  // Three meshed gears turn against each other; a ruler slides beneath them.
  gears(tl, q) {
    tl.fromTo(q(".br-gear-a"), { rotation: 0 }, { rotation: 240, svgOrigin: "600 78", duration: 1 }, 0)
      .fromTo(q(".br-gear-b"), { rotation: 0 }, { rotation: -240 * (24 / 16), svgOrigin: "684 64", duration: 1 }, 0)
      .fromTo(q(".br-gear-c"), { rotation: 0 }, { rotation: -240 * (24 / 12), svgOrigin: "532 104", duration: 1 }, 0)
      .fromTo(q(".br-ruler"), { x: -60 }, { x: 60, duration: 1 }, 0);
  },
  // A noisy line settles into a clean wave, and the antenna sends rings outward.
  signal(tl, q) {
    const wave = q(".br-wave")[0] as Element | undefined;
    const state = { p: 0 };
    tl.to(state, {
      p: 1,
      duration: 1,
      onUpdate: () => wave?.setAttribute("d", wavePath(state.p)),
    }, 0);
    tl.fromTo(
      q(".br-ring"),
      { scale: 0.2, opacity: 0.9 },
      { scale: 1.6, opacity: 0, transformOrigin: "50% 50%", duration: 0.35, stagger: 0.16 },
      0.15
    ).fromTo(q(".br-tip"), { opacity: 0.2 }, { opacity: 1, duration: 0.05, yoyo: true, repeat: 7 }, 0.15);
  },
};

/* ── Artwork ─────────────────────────────────────────────── */

const TRACE = `M0,92 H250 L280,62 H470 L490,80 H548 M652,80 H712 L736,104 H930 L958,74 H${W}`;

function gearPath(cx: number, cy: number, teeth: number, r: number) {
  const out = r, inn = r - 7, step = (Math.PI * 2) / teeth;
  let d = "";
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [inn, a], [out, a + step * 0.18], [out, a + step * 0.48], [inn, a + step * 0.66],
    ];
    pts.forEach(([rr, aa], j) => {
      const x = (cx + rr * Math.cos(aa)).toFixed(1), y = (cy + rr * Math.sin(aa)).toFixed(1);
      d += (i === 0 && j === 0 ? "M" : "L") + x + "," + y;
    });
  }
  return d + "Z";
}

function Gear({ cls, cx, cy, teeth, r }: { cls: string; cx: number; cy: number; teeth: number; r: number }) {
  return (
    <g className={cls}>
      <path d={gearPath(cx, cy, teeth, r)} className="zb-metal" />
      <path d={gearPath(cx, cy, teeth, r)} className="zb-edge" />
      <circle cx={cx} cy={cy} r={r * 0.42} className="zb-edge" />
      <circle cx={cx} cy={cy} r={r * 0.16} className="zb-accent-s" strokeWidth={1.4} />
      <line x1={cx} y1={cy - r * 0.42} x2={cx} y2={cy - r + 9} className="zb-line" strokeWidth={1.4} />
    </g>
  );
}

function wavePath(p: number) {
  // p 0 → jittery noise, p 1 → steady wave
  let d = "";
  for (let x = 0; x <= W; x += 8) {
    const clean = Math.sin(x / 38 + p * 6) * 18 * (0.3 + 0.7 * p);
    const noise = Math.sin(x * 1.7 + p * 40) * Math.cos(x * 0.53) * 14 * (1 - p);
    // calm near the antenna in the middle
    const fade = Math.min(1, Math.abs(x - 600) / 140);
    d += (x === 0 ? "M" : "L") + x + "," + (92 + (clean + noise) * fade).toFixed(1);
  }
  return d;
}

const ART: Record<BridgeVariant, React.ReactNode> = {
  trace: (
    <>
      <path d={TRACE} className="zb-line" strokeWidth={1.2} />
      <path d={TRACE} pathLength={1} strokeDasharray="1 1" className="br-draw zb-accent-s" strokeWidth={1.4} opacity={0.55} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={TRACE} pathLength={1} strokeDasharray="0.035 0.965" className="br-pulse zb-accent-s" strokeWidth={3} strokeLinecap="round" />
      ))}
      {[[250, 92], [280, 62], [470, 62], [736, 104], [930, 104], [958, 74]].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r={4} className="br-pad zb-accent-f" />
      ))}
      {/* The chip the signal runs through */}
      <rect x={548} y={44} width={104} height={72} rx={8} className="zb-metal" />
      <rect x={548} y={44} width={104} height={72} rx={8} className="zb-edge" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} className="zb-line" strokeWidth={1.6}>
          <line x1={566 + i * 17} y1={44} x2={566 + i * 17} y2={34} />
          <line x1={566 + i * 17} y1={116} x2={566 + i * 17} y2={126} />
        </g>
      ))}
      <rect x={578} y={62} width={44} height={36} rx={4} className="zb-lens" />
      <circle cx={600} cy={80} r={6} className="br-led zb-accent-f" />
      <text x={600} y={146} textAnchor="middle" className="zb-callout-text" fontSize={10} letterSpacing={3}>SIGNAL · ROUTED</text>
    </>
  ),
  peek: (
    <>
      {/* horizon */}
      <line x1={0} y1={124} x2={W} y2={124} className="zb-line" strokeWidth={1.2} />
      {Array.from({ length: 17 }, (_, i) => 360 + i * 30).map((x) => (
        <circle key={x} cx={x} cy={124} r={2.2} className="br-dot zb-accent-f" />
      ))}
    </>
  ),
  gears: (
    <>
      <g className="br-ruler">
        <line x1={-80} y1={138} x2={W + 80} y2={138} className="zb-line" strokeWidth={1.2} />
        {Array.from({ length: 70 }, (_, i) => -80 + i * 20).map((x, i) => (
          <line key={x} x1={x} y1={138} x2={x} y2={i % 5 === 0 ? 124 : 131} className="zb-line" strokeWidth={1.2} />
        ))}
      </g>
      <Gear cls="br-gear-a" cx={600} cy={78} teeth={24} r={46} />
      <Gear cls="br-gear-b" cx={684} cy={64} teeth={16} r={31} />
      <Gear cls="br-gear-c" cx={532} cy={104} teeth={12} r={24} />
    </>
  ),
  signal: (
    <>
      {[40, 66, 92, 118, 144].map((y) => (
        <line key={y} x1={0} y1={y} x2={W} y2={y} className="zb-line" strokeWidth={0.8} strokeDasharray="2 10" />
      ))}
      <path d={wavePath(1)} className="br-wave zb-accent-s" strokeWidth={1.6} opacity={0.75} />
      {/* antenna */}
      <path d="M582,150 L600,96 L618,150 M588,132 H612" className="zb-edge" strokeWidth={1.6} />
      <line x1={600} y1={96} x2={600} y2={74} className="zb-edge" strokeWidth={1.6} />
      <circle cx={600} cy={70} r={5} className="br-tip zb-accent-f" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={600} cy={70} r={38} className="br-ring zb-accent-s" strokeWidth={1.4} style={{ transformBox: "fill-box" }} />
      ))}
    </>
  ),
};
