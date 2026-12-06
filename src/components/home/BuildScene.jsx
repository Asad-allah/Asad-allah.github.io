import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { buildScene } from "@/data/buildScene";
import him from "@/assets/build/him.webp";
import himTop from "@/assets/build/him-top.webp";
import base from "@/assets/build/base.webp";
import colL from "@/assets/build/colL.webp";
import colR from "@/assets/build/colR.webp";
import roof from "@/assets/build/roof.webp";
import flag from "@/assets/build/flag.webp";
import dims from "@/assets/build/dims.webp";
import iconBulb from "@/assets/build/icon-bulb.webp";
import iconDb from "@/assets/build/icon-db.webp";
import iconShield from "@/assets/build/icon-shield.webp";
import iconChart from "@/assets/build/icon-chart.webp";

// "Build" scene. Him (kneeling, ruler) is a still illustration. The house is cut into pieces, and every piece
// arrives on its own, one after another, falling in from the top of the screen (they come from the meeting
// scene above), each with its own character: base slides in from the left, walls stack row by row, roof opens from the ridge, flag ripples, ideas flash,
// the database drops disc by disc, the shield closes from its edges, the chart grows bar by bar. The dimension lines are drawn like a pen stroke.
// Motion: transform, opacity and stroke-dashoffset only. Reduced motion: final state, no pin.

const INK = "#111827";
const SW = 1000, SH = 928; // stage in px, scaled to fit
const FALL = 760; // how far above its place a piece starts
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const outBack = (t) => { const c1 = 0.8, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

// pieces: x, y, w, h in stage px (cut from the house drawing, same position as in the drawing)
const PIECES = { base: [465, 810, 476, 52], colL: [516, 482, 203, 328], colR: [719, 482, 185, 328], roof: [519, 352, 385, 130], flag: [712, 254, 249, 98], dims: [501, 345, 496, 581] };
const SRC = { base, colL, colR, roof, flag, dims };
// icons: centre in the room, size
const ICONS = {
  bulb: { src: iconBulb, c: [629, 562], w: 98, h: 103 },
  db: { src: iconDb, c: [801, 566], w: 76, h: 95 },
  shield: { src: iconShield, c: [636, 733], w: 87, h: 103 },
  chart: { src: iconChart, c: [799, 738], w: 104, h: 97 },
};
const iconBox = (n) => { const { c, w, h } = ICONS[n]; return [c[0] - w / 2, c[1] - h / 2, w, h]; };
// scroll windows of each piece: [start, end]
const T = {
  base: [0.04, 0.13], colL: [0.12, 0.21], colR: [0.18, 0.27],
  bulb: [0.27, 0.36], db: [0.32, 0.41], shield: [0.37, 0.46], chart: [0.42, 0.51],
  roof: [0.53, 0.63], flag: [0.63, 0.71],
  d1: [0.72, 0.77], d2: [0.75, 0.83], d3: [0.81, 0.88],
};
const tt = (v, [a, b]) => clamp01((v - a) / (b - a));

// A piece arrives as a wave: it is cut into strips (columns or rows) and each strip flies in from the top
// of the screen a little after the one before it. `order` says which strip leads. Smooth, eased, no bounce.
const Strip = ({ p, src, box, n, i, orient, d, win, dx0 = 0, grow, wave, origin, z }) => {
  const [x, y, w, h] = box;
  const span = win[1] - win[0];
  const dur = span * 0.55;
  const start = win[0] + (span - dur) * d;
  const yy = useTransform(p, (v) => {
    const t = clamp01((v - start) / dur);
    let off = -FALL * (1 - outBack(t));
    if (wave && t >= 1) off += Math.sin(v * 60 - i * 0.9) * wave;
    return off;
  });
  const xx = useTransform(p, (v) => dx0 * (1 - outBack(clamp01((v - start) / dur))));
  const opacity = useTransform(p, (v) => clamp01((v - start) / (dur * 0.25)));
  const scaleY = useTransform(p, (v) => {
    if (!grow) return 1;
    const g = clamp01((v - (win[1] + 0.005 + i * 0.012)) / 0.05);
    return 0.2 + 0.8 * (1 - Math.pow(1 - g, 3));
  });
  const sw = orient === "v" ? w / n : w;
  const sh = orient === "h" ? h / n : h;
  const l = orient === "v" ? Math.max(0, i * sw - 0.6) : 0;
  const r = orient === "v" ? Math.max(0, w - (i + 1) * sw - 0.6) : 0;
  const tp = orient === "h" ? Math.max(0, i * sh - 0.6) : 0;
  const bt = orient === "h" ? Math.max(0, h - (i + 1) * sh - 0.6) : 0;
  return (
    <motion.img
      src={src}
      alt=""
      draggable={false}
      style={{ position: "absolute", left: x, top: y, width: w, height: h, x: xx, y: yy, opacity, scaleY, transformOrigin: origin || `${(orient === "v" ? (i + 0.5) * sw : w / 2)}px 100%`, clipPath: `inset(${tp}px ${r}px ${bt}px ${l}px)`, pointerEvents: "none", zIndex: z, willChange: "transform" }}
    />
  );
};
// order functions: strip index -> 0..1 (0 leads)
const ltr = (i, n) => i / (n - 1);
const centerOut = (i, n) => Math.abs(i - (n - 1) / 2) / ((n - 1) / 2);
const edgesIn = (i, n) => 1 - centerOut(i, n);
const Strips = ({ p, name, icon, n, orient = "v", order = ltr, dx0, grow, wave, origin, z = 1 }) => {
  const box = icon ? iconBox(name) : PIECES[name];
  const src = icon ? ICONS[name].src : SRC[name];
  const win = T[name];
  return Array.from({ length: n }, (_, i) => <Strip key={i} p={p} src={src} box={box} n={n} i={i} orient={orient} d={order(i, n)} win={win} dx0={dx0} grow={grow} wave={wave} origin={origin} z={z} />);
};

// ideas flash: a yellow ring opens when the bulb has landed
const Ring = ({ p }) => {
  const [c0, c1] = ICONS.bulb.c;
  const w = T.bulb;
  const a = w[1] - 0.005;
  const opacity = useTransform(p, [a, a + 0.01, a + 0.06], [0, 0.9, 0]);
  const scale = useTransform(p, [a, a + 0.06], [0.5, 2.2]);
  return <motion.div aria-hidden="true" style={{ position: "absolute", left: c0 - 60, top: c1 - 60, width: 120, height: 120, borderRadius: "50%", border: "4px solid #FDE047", boxShadow: "0 0 0 1.5px #111827 inset", opacity, scale, pointerEvents: "none", zIndex: 3 }} />;
};

// the dimension lines: drawn like pen strokes through a mask, revealing the picture
const Dims = ({ p }) => {
  const [x, y, w, h] = PIECES.dims;
  const l1 = useTransform(p, (v) => Math.max(0.001, tt(v, T.d1)));
  const l2 = useTransform(p, (v) => Math.max(0.001, tt(v, T.d2)));
  const l3 = useTransform(p, (v) => Math.max(0.001, tt(v, T.d3)));
  return (
    <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 4 }}>
      <defs>
        <mask id="bs-dims" maskUnits="userSpaceOnUse" x="0" y="0" width={SW} height={SH}>
          <motion.path d="M738 356 L985 356" stroke="#fff" strokeWidth="46" fill="none" style={{ pathLength: l1 }} />
          <motion.path d="M956 340 L956 826" stroke="#fff" strokeWidth="130" fill="none" style={{ pathLength: l2 }} />
          <motion.path d="M500 892 L915 892" stroke="#fff" strokeWidth="130" fill="none" style={{ pathLength: l3 }} />
        </mask>
      </defs>
      <image href={dims} x={x} y={y} width={w} height={h} mask="url(#bs-dims)" />
    </svg>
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
  useMotionValueEvent(p, "change", (v) => setReady(v > 0.9));

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const fit = () => setK(el.clientWidth / SW);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const btnOpacity = useTransform(p, [0.9, 0.96], [0, 1]);
  const btnY = useTransform(p, [0.9, 0.96], [18, 0]);
  const tabR = [[0, 0.01, 0.25, 0.27], [0.25, 0.27, 0.51, 0.53], [0.51, 0.53, 0.71, 0.73], [0.71, 0.73, 1, 1.01]];
  const capR = [[0, 0, 0.25, 0.27], [0.25, 0.27, 0.51, 0.53], [0.51, 0.53, 0.71, 0.73], [0.71, 0.73, 1, 1]];

  return (
    <div ref={pin} className="relative" style={reduce ? undefined : { height: "360svh" }}>
      <div className={reduce ? "" : "sticky top-0 h-[100svh] flex items-center md:pt-14 overflow-hidden"}>
        <div className="w-full flex flex-col md:flex-row-reverse items-center gap-5 md:gap-10 lg:gap-14">
          <div className="w-full md:w-[52%] shrink-0" style={{ maxWidth: "min(100%, calc((100svh - 150px) * 1.078))" }}>
            <div ref={wrap} role="img" aria-label={C.alt} className="relative w-full select-none" style={{ aspectRatio: `${SW} / ${SH}`, overflow: "hidden" }}>
              <div style={{ width: SW, height: SH, transform: `scale(${k})`, transformOrigin: "0 0", position: "absolute", left: 0, top: 0 }}>
                <img src={him} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: SW, height: SH, zIndex: 0 }} />
                <Strips p={p} name="base" n={8} order={ltr} dx0={-160} />
                <Strips p={p} name="colL" n={6} orient="h" order={(i, n) => 1 - i / (n - 1)} dx0={30} z={1} />
                <Strips p={p} name="colR" n={6} orient="h" order={(i, n) => 1 - i / (n - 1)} dx0={-30} z={1} />
                <Strips p={p} icon name="bulb" n={5} order={centerOut} z={3} />
                <Ring p={p} />
                <Strips p={p} icon name="db" n={3} orient="h" order={(i, n) => 1 - i / (n - 1)} z={3} />
                <Strips p={p} icon name="shield" n={5} order={edgesIn} z={3} />
                <Strips p={p} icon name="chart" n={5} order={ltr} grow z={3} />
                <Strips p={p} name="roof" n={8} order={centerOut} z={2} />
                <Strips p={p} name="flag" n={6} order={ltr} wave={3} z={2} />
                <Dims p={p} />
                {/* the hand and ruler stay in front of the roof */}
                <img src={himTop} alt="" draggable={false} style={{ position: "absolute", left: 0, top: 0, width: SW, height: 470, zIndex: 5 }} />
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
