import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { buildScene } from "@/data/buildScene";
import him from "@/assets/build/him.webp";
import himTop from "@/assets/build/him-top.webp";

// "Build" scene. Him (kneeling, ruler) is a still illustration. The house is real SVG, drawn in code in the same
// ink style (ink outline, light hatching, flat blue and yellow), so every edge is crisp. Every part arrives on its own,
// one after another, falling in from the top of the screen (they come from the meeting scene above). Parts are built
// from several components that cascade in, so nothing arrives as one solid block, and each has its own character:
// base planks slide in left to right, posts and beams drop in sequence, the rooms open, the ideas bulb opens and flashes,
// the database drops disc by disc, the shield lands and gets its keyhole stamped, the chart's bars fall in one by one and
// the line draws, the roof opens from the ridge, the flag pole grows and the cloth ripples, the dimension lines draw like pen strokes.
// Motion: transform, opacity and stroke-dashoffset only. Reduced motion: final state, no pin.

const INK = "#111827";
const BLUE = "#7FA0E8", BLUE_L = "#A9C0F2", NAVY = "#1E3A8A", ROOF = "#3B63C9", YEL = "#FDE047", PAPER = "#FAFAFA";
const SW = 1000, SH = 928; // stage in px, scaled to fit
const FALL = 520; // how far above its place a part starts
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const outBack = (t) => { const c1 = 0.7, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const tt = (v, [a, b]) => clamp01((v - a) / (b - a));
const w = (a, d) => [a, a + d];

// scroll windows [start, end] of each part
const T = {
  base: [0.04, 0.13],
  postL: w(0.12, 0.07), postM: w(0.145, 0.07), postR: w(0.17, 0.07),
  sill: w(0.19, 0.06), floor: w(0.215, 0.06), beam: w(0.24, 0.06),
  roomTL: w(0.26, 0.04), roomTR: w(0.28, 0.04), roomBL: w(0.3, 0.04), roomBR: w(0.32, 0.04),
  bulb: [0.35, 0.44], db: [0.4, 0.5], shield: [0.46, 0.55], chart: [0.51, 0.62],
  roof: [0.64, 0.73], pole: [0.73, 0.77], flag: [0.76, 0.82],
  d1: [0.84, 0.87], d2: [0.86, 0.91], d3: [0.9, 0.95],
};

// ---- motion building blocks -------------------------------------------------------------------
// a part that falls in from the top with a smooth ease and a very small overshoot
const Drop = ({ p, win, dx0 = 0, from = FALL, sway = 0, children }) => {
  const y = useTransform(p, (v) => -from * (1 - outBack(tt(v, win))));
  const x = useTransform(p, (v) => { const t = tt(v, win); return dx0 * (1 - outBack(t)) + sway * Math.sin(t * Math.PI * 2) * (1 - t); });
  const opacity = useTransform(p, (v) => clamp01(tt(v, win) / 0.25));
  return <motion.g style={{ x, y, opacity }}>{children}</motion.g>;
};
// a part that is cut into strips (a wave): each strip falls a little after the one before it
const Strips = ({ p, id, box, n, win, order, dx0, from, children }) => {
  const [x, y, bw, bh] = box;
  const span = win[1] - win[0], dur = span * 0.55;
  return Array.from({ length: n }, (_, i) => {
    const d = order(i, n);
    const st = win[0] + (span - dur) * d;
    return (
      <g key={i}>
        <clipPath id={`${id}-${i}`}><rect x={x + (i * bw) / n - 0.6} y={y - 4} width={bw / n + 1.2} height={bh + 8} /></clipPath>
        <Drop p={p} win={[st, st + dur]} dx0={dx0} from={from}><g clipPath={`url(#${id}-${i})`}>{children}</g></Drop>
      </g>
    );
  });
};
const ltr = (i, n) => i / (n - 1);
const centerOut = (i, n) => Math.abs(i - (n - 1) / 2) / ((n - 1) / 2);
// a part that opens in place (scale + opacity)
const Open = ({ p, win, cx, cy, children }) => {
  const scale = useTransform(p, (v) => 0.55 + 0.45 * outBack(tt(v, win)));
  const opacity = useTransform(p, (v) => clamp01(tt(v, win) / 0.5));
  return <motion.g style={{ scale, opacity, transformOrigin: `${cx}px ${cy}px` }}>{children}</motion.g>;
};
// a line that draws itself
const Line = ({ p, win, d, ...rest }) => {
  const pathLength = useTransform(p, (v) => Math.max(0.001, tt(v, win)));
  return <motion.path d={d} fill="none" style={{ pathLength }} {...rest} />;
};
const Fade = ({ p, win, children }) => {
  const opacity = useTransform(p, (v) => tt(v, win));
  return <motion.g style={{ opacity }}>{children}</motion.g>;
};

// ---- the house, in stage px -------------------------------------------------------------------
const XL = 540, XM = 711, XR = 889, PW = 14;
const ROOMS = { TL: [554, 479, 157, 143], TR: [725, 479, 164, 143], BL: [554, 636, 157, 175], BR: [725, 636, 164, 175] };
const Hatch = () => (
  <pattern id="bs-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
    <line x1="0" y1="0" x2="0" y2="5" stroke={INK} strokeWidth="0.9" opacity="0.38" />
  </pattern>
);

const Plate = () => (
  <g strokeLinejoin="round" stroke={INK} strokeWidth="3">
    <polygon points="486,811 924,811 940,826 468,826" fill="#F1F1F1" />
    <rect x="468" y="826" width="472" height="31" fill={PAPER} />
    <rect x="468" y="826" width="472" height="31" fill="url(#bs-hatch)" stroke="none" opacity="0.7" />
  </g>
);
const Post = ({ x }) => (
  <g stroke={INK} strokeWidth="2.6">
    <rect x={x} y="463" width={PW} height="356" fill={PAPER} />
    <rect x={x + 8} y="463" width={PW - 8} height="356" fill="url(#bs-hatch)" stroke="none" />
  </g>
);
const Beam = ({ x, y, bw, h = 14 }) => (
  <g stroke={INK} strokeWidth="2.6">
    <rect x={x} y={y} width={bw} height={h} fill={PAPER} />
    <rect x={x} y={y + h - 5} width={bw} height="5" fill="url(#bs-hatch)" stroke="none" />
  </g>
);
const Room = ({ r }) => {
  const [x, y, rw, rh] = r;
  const ix = 17, iy = 15;
  return (
    <g stroke={INK} strokeWidth="1.8" strokeLinejoin="round">
      <rect x={x} y={y} width={rw} height={rh} fill={PAPER} stroke="none" />
      <polygon points={`${x},${y} ${x + ix},${y + iy} ${x + ix},${y + rh - iy} ${x},${y + rh}`} fill="url(#bs-hatch)" />
      <polygon points={`${x + rw},${y} ${x + rw - ix},${y + iy} ${x + rw - ix},${y + rh - iy} ${x + rw},${y + rh}`} fill="url(#bs-hatch)" />
      <polygon points={`${x},${y} ${x + rw},${y} ${x + rw - ix},${y + iy} ${x + ix},${y + iy}`} fill="#EDEDED" />
      <polygon points={`${x},${y + rh} ${x + rw},${y + rh} ${x + rw - ix},${y + rh - iy} ${x + ix},${y + rh - iy}`} fill="#F4F4F4" />
      <rect x={x + ix} y={y + iy} width={rw - 2 * ix} height={rh - 2 * iy} fill="none" />
    </g>
  );
};
const Roof = () => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <polygon points="540,463 716,372 716,463" fill="url(#bs-hatch)" opacity="0.75" />
    <polygon points="728,372 906,463 728,463" fill="url(#bs-hatch)" opacity="0.75" />
    <rect x="718" y="372" width="9" height="92" fill={PAPER} stroke={INK} strokeWidth="2.2" />
    <polyline points="534,468 722,368 910,468" fill="none" stroke={INK} strokeWidth="2.4" />
    <polyline points="518,466 722,356 926,466" fill="none" stroke={ROOF} strokeWidth="7" />
    <polyline points="518,462 722,352 926,462" fill="none" stroke={INK} strokeWidth="3.2" />
    <polyline points="518,470 722,360 926,470" fill="none" stroke={INK} strokeWidth="2" />
    <rect x="713" y="346" width="18" height="12" fill={PAPER} stroke={INK} strokeWidth="2.4" />
  </g>
);
const FlagCloth = () => <path d="M726 265 C742 257 756 277 786 267 L774 281 L786 291 C758 299 742 279 726 287 Z" fill={YEL} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />;

// ---- the four parts, drawn around (0,0) ----------------------------------------------------------
const BulbGlass = () => (
  <g strokeLinejoin="round" strokeLinecap="round" stroke={INK}>
    <path d="M0 -34 C-22 -34 -34 -18 -34 -2 C-34 12 -24 20 -18 30 L18 30 C24 20 34 12 34 -2 C34 -18 22 -34 0 -34Z" fill={YEL} strokeWidth="3" />
    <path d="M-6 24 L-6 8 C-6 -2 6 -2 6 8 L6 24" fill="none" strokeWidth="2.4" />
    <rect x="-15" y="30" width="30" height="7" fill={BLUE} strokeWidth="2.2" />
    <rect x="-13" y="37" width="26" height="7" fill={BLUE} strokeWidth="2.2" />
    <rect x="-8" y="44" width="16" height="6" fill={BLUE} strokeWidth="2.2" />
  </g>
);
const RAYS = [[-90], [-135], [-45], [-172], [-8]].map(([a]) => { const r = (a * Math.PI) / 180; return [Math.cos(r) * 47, Math.sin(r) * 47, Math.cos(r) * 60, Math.sin(r) * 60]; });
const Disc = ({ y }) => (
  <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round">
    <path d={`M-34 ${y} v26 a34 11 0 0 0 68 0 v-26`} fill={BLUE} />
    <ellipse cx="0" cy={y} rx="34" ry="11" fill={BLUE_L} />
    <circle cx="21" cy={y + 18} r="3.4" fill={YEL} strokeWidth="1.8" />
  </g>
);
const ShieldBody = () => (
  <g strokeLinejoin="round">
    <path d="M0 -44 L38 -30 L38 6 C38 30 19 44 0 52 C-19 44 -38 30 -38 6 L-38 -30Z" fill="#BFD3F5" stroke={NAVY} strokeWidth="3.6" />
    <path d="M0 -34 L29 -23 L29 5 C29 24 15 35 0 41 C-15 35 -29 24 -29 5 L-29 -23Z" fill="none" stroke={NAVY} strokeWidth="1.8" />
  </g>
);
const Keyhole = () => (
  <g fill={NAVY}>
    <circle cx="0" cy="-4" r="8.5" />
    <path d="M-5.5 2 L5.5 2 L9 25 L-9 25Z" strokeLinejoin="round" stroke={NAVY} strokeWidth="1.5" />
  </g>
);
const BARS = [[-40, 22], [-18, 36], [4, 52], [26, 70]];
const POLY = "M-32 10 L-10 -6 L12 4 L40 -30";

// ---- the part groups --------------------------------------------------------------------------------
const Bulb = ({ p, c }) => {
  const rays = useTransform(p, (v) => tt(v, w(T.bulb[1] - 0.005, 0.04)));
  const raysS = useTransform(p, (v) => 0.6 + 0.4 * easeOut(tt(v, w(T.bulb[1] - 0.005, 0.04))));
  const ringO = useTransform(p, (v) => { const t = tt(v, w(T.bulb[1] - 0.005, 0.06)); return t <= 0 || t >= 1 ? 0 : 0.9 * (1 - t); });
  const ringS = useTransform(p, (v) => 0.5 + 1.8 * tt(v, w(T.bulb[1] - 0.005, 0.06)));
  return (
    <g transform={`translate(${c[0]} ${c[1] - 4}) scale(1.05)`}>
      <motion.circle cx="0" cy="0" r="52" fill="none" stroke={YEL} strokeWidth="5" style={{ opacity: ringO, scale: ringS, transformOrigin: "0px 0px" }} />
      <Drop p={p} win={T.bulb}><BulbGlass /></Drop>
      <motion.g style={{ opacity: rays, scale: raysS, transformOrigin: "0px -6px" }} stroke={YEL} strokeWidth="4" strokeLinecap="round">
        {RAYS.map((r, i) => <line key={i} x1={r[0]} y1={r[1] - 6} x2={r[2]} y2={r[3] - 6} />)}
      </motion.g>
    </g>
  );
};
const Database = ({ p, c }) => {
  const [a, b] = T.db, s = (b - a) * 0.3;
  return (
    <g transform={`translate(${c[0]} ${c[1] + 2}) scale(1.1)`}>
      <Drop p={p} win={[a, b - 2 * s * 0.5 - 0.02]}><Disc y={22} /></Drop>
      <Drop p={p} win={[a + s * 0.8, b - s * 0.4]}><Disc y={-6} /></Drop>
      <Drop p={p} win={[a + s * 1.6, b]}><Disc y={-34} /></Drop>
    </g>
  );
};
const Shield = ({ p, c }) => {
  const [a, b] = T.shield;
  const kh = [b - 0.01, b + 0.03];
  const ks = useTransform(p, (v) => 1 + 1.1 * (1 - easeOut(tt(v, kh))));
  const ko = useTransform(p, (v) => clamp01(tt(v, kh) / 0.4));
  return (
    <g transform={`translate(${c[0]} ${c[1] - 6}) scale(1.3)`}>
      <Drop p={p} win={[a, b]} sway={5}><ShieldBody /></Drop>
      <motion.g style={{ opacity: ko, scale: ks, transformOrigin: "0px 6px" }}><Keyhole /></motion.g>
    </g>
  );
};
const Chart = ({ p, c }) => {
  const [a, b] = T.chart;
  const span = (b - a) * 0.5;
  const arr = useTransform(p, (v) => tt(v, [b + 0.015, b + 0.03]));
  return (
    <g transform={`translate(${c[0]} ${c[1] + 2}) scale(1.3)`}>
      <Drop p={p} win={[a, a + span]}><line x1="-48" y1="40" x2="52" y2="40" stroke={INK} strokeWidth="2.6" strokeLinecap="round" /></Drop>
      {BARS.map(([x, h], i) => (
        <Drop key={i} p={p} win={[a + 0.02 + i * 0.012, a + 0.02 + i * 0.012 + span * 1.1]} sway={3}>
          <rect x={x} y={40 - h} width="16" height={h} fill={BLUE} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        </Drop>
      ))}
      <Line p={p} win={[b - 0.005, b + 0.03]} d={POLY} stroke={INK} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      <Line p={p} win={[b - 0.005, b + 0.03]} d={POLY} stroke={YEL} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <motion.polygon points="49,-28.9 52,-42 39.8,-36.5" fill={YEL} stroke={INK} strokeWidth="2" strokeLinejoin="round" style={{ opacity: arr }} />
    </g>
  );
};

// the dimension lines, drawn like pen strokes
const Dims = ({ p }) => {
  const ah = (x, y, up) => `M${x - 6} ${y + (up ? 16 : -16)} L${x} ${y} L${x + 6} ${y + (up ? 16 : -16)} Z`;
  return (
    <g stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round">
      <Line p={p} win={T.d1} d="M738 356 L985 356" strokeDasharray="0" stroke={INK} strokeWidth="1.8" />
      <Line p={p} win={T.d2} d="M958 356 L958 816" stroke={INK} strokeWidth="2.2" />
      <Line p={p} win={T.d3} d="M508 892 L905 892" stroke={INK} strokeWidth="2.2" />
      <Fade p={p} win={[T.d2[1] - 0.01, T.d2[1] + 0.01]}>
        <path d={ah(958, 356, true)} fill={INK} stroke={INK} strokeWidth="1" />
        <path d={ah(958, 816, false)} fill={INK} stroke={INK} strokeWidth="1" />
        <path d="M944 816 L985 816 M950 466 L968 466 M959 457 L959 475 M950 629 L968 629 M959 620 L959 638" strokeWidth="1.8" />
      </Fade>
      <Fade p={p} win={[T.d3[1] - 0.012, T.d3[1] + 0.008]}>
        <path d="M508 892 L524 886 L524 898 Z M905 892 L889 886 L889 898 Z" fill={INK} strokeWidth="1" />
        <path d="M508 860 L508 922 M905 860 L905 922" strokeWidth="1.8" strokeDasharray="7 6" />
      </Fade>
    </g>
  );
};

const Caption = ({ p, i, range, children }) => {
  const opacity = useTransform(p, range, i === 0 ? [1, 1, 0, 0] : i === 3 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  return <motion.p style={{ opacity }} className="col-start-1 row-start-1 text-gray-700 text-[15px] md:text-lg leading-[1.7]">{children}</motion.p>;
};

const Tab = ({ p, n, t, range }) => {
  const opacity = useTransform(p, range, [0.35, 1, 1, 0.35]);
  return (
    <motion.li style={{ opacity }} className="flex items-baseline gap-2 font-mono text-[11px] md:text-[13px] font-bold uppercase tracking-[0.14em] text-gray-900">
      <span className="text-gray-400">{n}</span>
      <span className="border-b-2 border-[#FDE047]">{t}</span>
    </motion.li>
  );
};

const BuildScene = ({ onOpenCases }) => {
  const { lang } = useLang();
  const C = buildScene[lang] || buildScene.en;
  const reduce = useReducedMotion();
  const pin = useRef(null);
  const wrap = useRef(null);
  const [k, setK] = useState(0.4);
  const { scrollYProgress } = useScroll({ target: pin, offset: ["start start", "end end"] });
  const still = useMotionValue(1);
  const p = reduce ? still : scrollYProgress;
  const [ready, setReady] = useState(!!reduce);
  useMotionValueEvent(p, "change", (v) => setReady(v > 0.93));

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const fit = () => setK(el.clientWidth / SW);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const btnOpacity = useTransform(p, [0.93, 0.98], [0, 1]);
  const btnY = useTransform(p, [0.93, 0.98], [18, 0]);
  const tabR = [[0, 0.01, 0.23, 0.25], [0.23, 0.25, 0.62, 0.64], [0.62, 0.64, 0.82, 0.84], [0.82, 0.84, 1, 1.01]];
  const capR = [[0, 0, 0.23, 0.25], [0.23, 0.25, 0.62, 0.64], [0.62, 0.64, 0.82, 0.84], [0.82, 0.84, 1, 1]];
  const room = (key) => { const r = ROOMS[key]; return [r[0] + r[2] / 2, r[1] + r[3] / 2]; };

  return (
    <div ref={pin} className="relative" style={reduce ? undefined : { height: "421svh" }}>
      <div className={reduce ? "" : "sticky top-0 h-[100svh] flex items-center md:pt-14 overflow-hidden"}>
        <div className="w-full flex flex-col md:flex-row-reverse items-center gap-5 md:gap-10 lg:gap-14">
          <div className="w-full md:w-[52%] shrink-0" style={{ maxWidth: "min(100%, calc((100svh - 150px) * 1.078))" }}>
            <div ref={wrap} role="img" aria-label={C.alt} className="relative w-full select-none" style={{ aspectRatio: `${SW} / ${SH}`, overflow: "hidden" }}>
              <div style={{ width: SW, height: SH, transform: `scale(${k})`, transformOrigin: "0 0", position: "absolute", left: 0, top: 0 }}>
                <img src={him} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: SW, height: SH }} />
                <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
                  <defs><Hatch /></defs>
                  <Strips p={p} id="bs-plate" box={[468, 811, 472, 46]} n={6} win={T.base} order={ltr} dx0={-170}><Plate /></Strips>
                  <Drop p={p} win={T.postL}><Post x={XL} /></Drop>
                  <Drop p={p} win={T.postM}><Post x={XM} /></Drop>
                  <Drop p={p} win={T.postR}><Post x={XR} /></Drop>
                  <Drop p={p} win={T.sill} dx0={-60}><Beam x={534} y={811} bw={375} h={12} /></Drop>
                  <Drop p={p} win={T.floor} dx0={60}><Beam x={536} y={622} bw={371} /></Drop>
                  <Drop p={p} win={T.beam} dx0={-60}><Beam x={534} y={463} bw={375} h={16} /></Drop>
                  {Object.entries(ROOMS).map(([key, r]) => (
                    <Open key={key} p={p} win={T[`room${key}`]} cx={r[0] + r[2] / 2} cy={r[1] + r[3] / 2}><Room r={r} /></Open>
                  ))}
                  <Bulb p={p} c={room("TL")} />
                  <Database p={p} c={room("TR")} />
                  <Shield p={p} c={room("BL")} />
                  <Chart p={p} c={room("BR")} />
                  <Strips p={p} id="bs-roof" box={[518, 346, 408, 126]} n={8} win={T.roof} order={centerOut}><Roof /></Strips>
                  <Line p={p} win={T.pole} d="M722 346 L722 262" stroke={INK} strokeWidth="4" strokeLinecap="round" />
                  <Fade p={p} win={[T.pole[1] - 0.01, T.pole[1]]}><circle cx="722" cy="257" r="5.5" fill={PAPER} stroke={INK} strokeWidth="2.4" /></Fade>
                  <Strips p={p} id="bs-flag" box={[724, 252, 66, 50]} n={5} win={T.flag} order={ltr} from={260}><FlagCloth /></Strips>
                  <Dims p={p} />
                </svg>
                {/* the hand and ruler stay in front of the roof */}
                <img src={himTop} alt="" draggable={false} style={{ position: "absolute", left: 0, top: 0, width: SW, height: 470 }} />
              </div>
            </div>
          </div>

          <div className="w-full md:flex-1 flex flex-col items-center md:items-start gap-4 md:gap-6 text-center md:text-start">
            <p className="font-serif italic text-2xl md:text-4xl lg:text-5xl text-gray-900 leading-[1.25] max-w-[22ch]">
              <span className="[background:linear-gradient(transparent_76%,rgba(253,224,71,0.55)_76%)]">{C.kicker}</span>
            </p>
            <ul className="flex flex-wrap justify-center md:justify-start gap-x-4 gap-y-1">
              {C.steps.map((s, i) => <Tab key={i} p={p} n={s.n} t={s.t} range={tabR[i]} />)}
            </ul>
            {reduce ? (
              <ul className="space-y-2">{C.steps.map((s, i) => <li key={i} className="text-gray-700 text-[15px] md:text-lg leading-[1.7]">{s.d}</li>)}</ul>
            ) : (
              <div className="grid w-full min-h-[84px] md:min-h-[120px]">
                {C.steps.map((s, i) => <Caption key={i} p={p} i={i} range={capR[i]}>{s.d}</Caption>)}
              </div>
            )}
            <motion.div style={reduce ? undefined : { opacity: btnOpacity, y: btnY }} aria-hidden={!ready}>
              <button
                type="button"
                onClick={onOpenCases}
                tabIndex={ready ? 0 : -1}
                className="relative inline-flex items-center gap-3 bg-white text-black border-2 border-gray-900 pl-5 pr-7 py-4 font-mono font-extrabold uppercase tracking-[0.12em] text-xs md:text-sm shadow-[4px_4px_0_0_#FDE047] hover:shadow-[2px_2px_0_0_#FDE047] hover:translate-x-[2px] hover:translate-y-[2px] transition-[box-shadow,transform] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
              >
                <span aria-hidden="true" className="block w-3 h-4 bg-[#FDE047] border-2 border-gray-900" />
                {C.cta}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildScene;
