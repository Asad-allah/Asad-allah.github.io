import { useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { meetingScene } from "@/data/meetingScene";
import scene from "@/assets/builder/meeting-scene.webp";
import doc1 from "@/assets/builder/docs/doc-1.webp";
import doc2 from "@/assets/builder/docs/doc-2.webp";
import doc3 from "@/assets/builder/docs/doc-3.webp";
import doc4 from "@/assets/builder/docs/doc-4.webp";
import doc5 from "@/assets/builder/docs/doc-5.webp";
import doc6 from "@/assets/builder/docs/doc-6.webp";

// "Understand" scene. The picture (people, chairs, board, him) is a still AI illustration. Only the ideas move,
// driven by the scroll: a thought bubble opens over a listener, the document inside it flies along a curved trail
// and tilts into the board's perspective as it lands (real projective transform, fitted to the board in the picture).
// The six documents settle, straighten, merge into one document, and that document is the way in.
// Motion: transform, opacity and stroke-dashoffset only. Reduced motion: final state, no pin.

const INK = "#111827";
const SW = 1429, SH = 804; // stage size in px, scaled to fit
const BW = 420, BH = 600; // board plane units

// The white face of the board in the picture (inset a little), corners TL, TR, BR, BL
const QUAD = [[776, 118], [978, 86], [950, 452], [734, 460]];

// ---- projective math -------------------------------------------------------------------------
const solveH = (src, dst) => {
  const A = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i], [X, Y] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -X * x, -X * y, X]);
    A.push([0, 0, 0, x, y, 1, -Y * x, -Y * y, Y]);
  }
  for (let c = 0; c < 8; c++) {
    let m = c;
    for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[m][c])) m = r;
    [A[c], A[m]] = [A[m], A[c]];
    for (let r = 0; r < 8; r++) {
      if (r === c) continue;
      const f = A[r][c] / A[c][c];
      for (let k = c; k < 9; k++) A[r][k] -= f * A[c][k];
    }
  }
  const h = A.map((row, i) => row[8] / row[i]);
  return [[h[0], h[1], h[2]], [h[3], h[4], h[5]], [h[6], h[7], 1]];
};
const mul = (A, B) => A.map((_, i) => B[0].map((__, j) => A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j]));
const T = (x, y) => [[1, 0, x], [0, 1, y], [0, 0, 1]];
const S = (s) => [[s, 0, 0], [0, s, 0], [0, 0, 1]];
const R = (deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
const norm = (M) => M.map((r) => r.map((v) => v / M[2][2]));
const lerpM = (A, B, t) => A.map((r, i) => r.map((v, j) => v + (B[i][j] - v) * t));
const css = (M) => {
  const n = norm(M);
  return `matrix3d(${n[0][0]},${n[1][0]},0,${n[2][0]},${n[0][1]},${n[1][1]},0,${n[2][1]},0,0,1,0,${n[0][2]},${n[1][2]},0,1)`;
};
const project = (H, x, y) => { const w = H[2][0] * x + H[2][1] * y + H[2][2]; return [(H[0][0] * x + H[0][1] * y + H[0][2]) / w, (H[1][0] * x + H[1][1] * y + H[1][2]) / w]; };

const H = solveH([[0, 0], [BW, 0], [BW, BH], [0, BH]], QUAD);
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

// ---- the story ---------------------------------------------------------------------------------
const DW = 120; // document width on the board, plane units
const IMG = 300; // natural document image width
const DOCS = [doc1, doc2, doc3, doc4, doc5, doc6];
const SLOTS = [[50, 14], [240, 14], [50, 204], [240, 204], [50, 394], [240, 394]];
const ROT = [-3, 2.5, 2, -2.5, -2, 3];
const HEIGHTS = [452, 434, 410, 469, 450, 425].map((h) => (h / IMG) * DW);
// order they arrive, who it comes from (bubble position over the listener), and the scroll range of the flight
const FLIGHTS = [
  { doc: 1, from: [570, 165], head: [490, 245], range: [0.19, 0.34] }, // gray-suit man
  { doc: 0, from: [405, 150], head: [270, 235], range: [0.28, 0.43] }, // woman
  { doc: 2, from: [330, 62], head: [185, 85], range: [0.37, 0.52] }, // standing man
  { doc: 4, from: [625, 112], head: [490, 245], range: [0.47, 0.62] },
  { doc: 3, from: [440, 100], head: [270, 235], range: [0.56, 0.7] },
  { doc: 5, from: [305, 112], head: [185, 85], range: [0.64, 0.75] },
];

const backOut = (t) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const arrive = (fl) => fl.range[0] + (fl.range[1] - fl.range[0]) * 0.62; // the wave reaches the board

const docPose = (fl, p) => {
  const [, b] = fl.range;
  const m = arrive(fl);
  const t = clamp01((p - m) / (b - m));
  const [sx, sy] = SLOTS[fl.doc];
  const settle = clamp01((p - 0.76) / 0.06); // straighten up
  const rot = ROT[fl.doc] * (1 - settle) - (1 - t) * 38; // pulled in with a twist
  const h = HEIGHTS[fl.doc];
  const k = DW / IMG;
  const sc = Math.max(0.001, backOut(t));
  let fin = mul(H, mul(T(sx + DW / 2, sy + h / 2), mul(R(rot), mul(S(k * sc), T(-IMG / 2, -(h / k) / 2)))));
  // merge: slide to the board centre and shrink
  const mg = ease(clamp01((p - 0.8) / 0.08));
  if (mg > 0) {
    const merged = mul(H, mul(T(BW / 2, BH / 2), mul(S(k * 0.55), T(-IMG / 2, -(h / k) / 2))));
    fin = lerpM(norm(fin), norm(merged), mg);
  }
  return css(fin);
};

const trailPath = (fl) => {
  const [sx, sy] = SLOTS[fl.doc];
  const h = HEIGHTS[fl.doc];
  const [ex, ey] = project(H, sx + DW / 2, sy + h / 2);
  const [bx, by] = fl.from;
  const cx = (bx + ex) / 2, cy = Math.min(by, ey) - 150;
  return `M${bx} ${by} Q${cx} ${cy} ${ex} ${ey}`;
};

const Doc = ({ p, fl }) => {
  const [, b] = fl.range;
  const m = arrive(fl);
  const transform = useTransform(p, (v) => docPose(fl, v));
  const opacity = useTransform(p, [m - 0.001, m + 0.012, 0.8, 0.88], [0, 1, 1, 0]);
  void b;
  return (
    <motion.img
      src={DOCS[fl.doc]}
      alt=""
      draggable={false}
      style={{ position: "absolute", left: 0, top: 0, width: IMG, transformOrigin: "0 0", transform, opacity, filter: "drop-shadow(0 6px 8px rgba(17,24,39,0.18))", willChange: "transform", pointerEvents: "none" }}
    />
  );
};

// the ripple that carries the idea out of the bubble
const Ripples = ({ p, fl }) => {
  const [a] = fl.range;
  const [x, y] = fl.from;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 0.014, 0.028].map((off, j) => <Ring key={j} p={p} at={a - 0.005 + off} />)}
    </g>
  );
};
const Ring = ({ p, at }) => {
  const opacity = useTransform(p, [at, at + 0.005, at + 0.06], [0, 0.85, 0]);
  const scale = useTransform(p, [at, at + 0.06], [0.5, 2.8]);
  return <motion.ellipse cx="0" cy="0" rx="40" ry="34" fill="none" stroke={INK} strokeWidth="1.6" style={{ opacity, scale, transformBox: "fill-box", transformOrigin: "center" }} />;
};

// the pull: rings close in on the spot of the board where the piece gets drawn, in the board's perspective
const Suction = ({ p, fl }) => {
  const [, b] = fl.range;
  const m = arrive(fl);
  const [sx, sy] = SLOTS[fl.doc];
  const cx = sx + DW / 2, cy = sy + HEIGHTS[fl.doc] / 2;
  const mk = (off) => (v) => {
    const t = clamp01((v - (m - 0.035 + off)) / (b - m + 0.04));
    const sc = 1.7 - 1.45 * t;
    return css(mul(H, mul(T(cx, cy), mul(S(sc), T(-70, -70)))));
  };
  const t1 = useTransform(p, mk(0)), t2 = useTransform(p, mk(0.02));
  const o1 = useTransform(p, [m - 0.035, m - 0.015, b + 0.005, b + 0.02], [0, 0.9, 0.5, 0]);
  const o2 = useTransform(p, [m - 0.015, m + 0.005, b + 0.005, b + 0.02], [0, 0.7, 0.4, 0]);
  const ring = { position: "absolute", left: 0, top: 0, width: 140, height: 140, borderRadius: "50%", transformOrigin: "0 0", pointerEvents: "none" };
  return (
    <>
      <motion.div style={{ ...ring, transform: t1, opacity: o1, border: "3px solid #FDE047", boxShadow: "0 0 0 1.5px #111827 inset" }} />
      <motion.div style={{ ...ring, transform: t2, opacity: o2, border: "2px solid #111827" }} />
    </>
  );
};

const Bubble = ({ p, fl }) => {
  const [a] = fl.range;
  const opacity = useTransform(p, [a - 0.07, a - 0.05, a - 0.005, a + 0.025], [0, 1, 1, 0]);
  const scale = useTransform(p, [a - 0.07, a - 0.045, a + 0.025], [0.2, 1, 1.15]);
  const [x, y] = fl.from;
  const [hx, hy] = fl.head;
  const dx = hx - x, dy = hy - y, len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const th = HEIGHTS[fl.doc] / DW; // height / width of the document
  return (
    <motion.g style={{ opacity, scale, transformBox: "fill-box", transformOrigin: "center" }}>
      <circle cx={x + ux * 60} cy={y + uy * 60} r="5" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <circle cx={x + ux * 46} cy={y + uy * 46} r="8" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx={x} cy={y} rx="40" ry="34" fill="#fff" stroke={INK} strokeWidth="2.6" />
      <image href={DOCS[fl.doc]} x={x - 17} y={y - 17 * th} width="34" height={34 * th} />
    </motion.g>
  );
};

// A question from him, or an answer from a listener that does not become a document
const CHATS = [
  { kind: "q", at: [0.02, 0.1], pos: [1085, 62], head: [1190, 105] },
  { kind: "a", at: [0.06, 0.16], pos: [575, 160], head: [490, 245] },
  { kind: "q", at: [0.4, 0.5], pos: [1085, 62], head: [1190, 105] },
  { kind: "a", at: [0.44, 0.54], pos: [410, 150], head: [270, 235] },
];
const Chat = ({ p, c }) => {
  const [a, b] = c.at;
  const opacity = useTransform(p, [a, a + 0.025, b - 0.025, b], [0, 1, 1, 0]);
  const scale = useTransform(p, [a, a + 0.03], [0.25, 1]);
  const [x, y] = c.pos;
  const dx = c.head[0] - x, dy = c.head[1] - y, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
  return (
    <motion.g style={{ opacity, scale, transformBox: "fill-box", transformOrigin: "center" }}>
      <circle cx={x + ux * 60} cy={y + uy * 60} r="5" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <circle cx={x + ux * 46} cy={y + uy * 46} r="8" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <ellipse cx={x} cy={y} rx="40" ry="34" fill="#fff" stroke={INK} strokeWidth="2.6" />
      {c.kind === "q" ? (
        <g fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${x - 11} ${y - 8} q0 -14 11 -14 q12 0 12 11 q0 8 -9 12 q-3 2 -3 8`} />
          <circle cx={x} cy={y + 20} r="2.6" fill={INK} stroke="none" />
        </g>
      ) : (
        <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d={`M${x - 20} ${y - 10} h40 M${x - 20} ${y + 1} h32 M${x - 20} ${y + 12} h22`} />
          <path d={`M${x + 12} ${y + 12} l5 5 l10 -12`} stroke="#6E8FE0" strokeWidth="4" />
        </g>
      )}
    </motion.g>
  );
};

const Trail = ({ p, fl }) => {
  const [a] = fl.range;
  const m = arrive(fl);
  const head = useTransform(p, [a, m], [0, 1]);
  const start = useTransform(head, (v) => Math.max(0, v - 0.32));
  const len = useTransform([head, start], ([h, s]) => Math.max(0.001, h - s));
  const opacity = useTransform(p, [a, a + 0.01, m - 0.01, m + 0.025], [0, 1, 1, 0]);
  const d = trailPath(fl);
  return (
    <motion.g style={{ opacity }}>
      <motion.path d={d} fill="none" stroke="#FDE047" strokeWidth="7" strokeLinecap="round" style={{ pathLength: len, pathOffset: start }} />
      <motion.path d={d} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" style={{ pathLength: len, pathOffset: start }} />
    </motion.g>
  );
};

const Spark = ({ p, fl }) => {
  const b = fl.range[1];
  const [sx, sy] = SLOTS[fl.doc];
  const [x, y] = project(H, sx + DW / 2, sy + HEIGHTS[fl.doc] / 2);
  const opacity = useTransform(p, [b - 0.01, b + 0.01, b + 0.07], [0, 1, 0]);
  const scale = useTransform(p, [b - 0.01, b + 0.02, b + 0.07], [0.2, 1.3, 0.5]);
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.path d="M0 -16 L4.5 -4.5 L16 0 L4.5 4.5 L0 16 L-4.5 4.5 L-16 0 L-4.5 -4.5Z" fill="#FDE047" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" style={{ opacity, scale, transformBox: "fill-box", transformOrigin: "center" }} />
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

const MeetingScene = ({ onOpenDocs }) => {
  const { lang } = useLang();
  const C = meetingScene[lang] || meetingScene.en;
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

  // the final document: one sheet on the board, with an arrow, is the way in
  const finalTransform = useTransform(p, (v) => {
    const e = ease(clamp01((v - 0.86) / 0.08));
    const kk = (DW * 2.15) / IMG;
    const hh = (452 / IMG) * DW * 2.15;
    const M = mul(H, mul(T(BW / 2 - (DW * 2.15) / 2, BH / 2 - hh / 2 - 6 * (1 - e)), mul(S(kk * (0.6 + 0.4 * e)), T(IMG / 2 * (1 - (0.6 + 0.4 * e)) / (0.6 + 0.4 * e), 0))));
    return css(M);
  });
  const finalOpacity = useTransform(p, [0.86, 0.92], [0, 1]);
  const btnOpacity = useTransform(p, [0.9, 0.96], [0, 1]);
  const btnY = useTransform(p, [0.9, 0.96], [18, 0]);

  const tabR = [[0, 0.01, 0.15, 0.17], [0.15, 0.17, 0.73, 0.75], [0.75, 0.77, 0.82, 0.84], [0.84, 0.86, 1, 1.01]];
  const capR = [[0, 0, 0.15, 0.17], [0.15, 0.17, 0.73, 0.75], [0.75, 0.77, 0.82, 0.84], [0.84, 0.86, 1, 1]];

  return (
    <div ref={pin} className="relative" style={reduce ? undefined : { height: "360svh" }}>
      <div className={reduce ? "" : "sticky top-0 h-[100svh] flex items-center md:pt-14 overflow-hidden"}>
        <div className="w-full flex flex-col md:flex-row items-center gap-5 md:gap-10 lg:gap-14">
          <div className="w-full md:w-[64%] shrink-0" style={{ maxWidth: "min(100%, calc((100svh - 140px) * 1.78))" }}>
            <div ref={wrap} role="img" aria-label={C.alt} className="relative w-full select-none" style={{ aspectRatio: `${SW} / ${SH}`, overflow: "hidden", mixBlendMode: "multiply" }}>
              <div style={{ width: SW, height: SH, transform: `scale(${k})`, transformOrigin: "0 0", position: "absolute", left: 0, top: 0 }}>
                <img src={scene} alt="" draggable={false} style={{ position: "absolute", inset: 0, width: SW, height: SH }} />
                <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
                  {FLIGHTS.map((fl, i) => <Ripples key={`r${i}`} p={p} fl={fl} />)}
                  {FLIGHTS.map((fl, i) => <Trail key={`t${i}`} p={p} fl={fl} />)}
                  {FLIGHTS.map((fl, i) => <Bubble key={`b${i}`} p={p} fl={fl} />)}
                  {CHATS.map((c, i) => <Chat key={`c${i}`} p={p} c={c} />)}
                </svg>
                {FLIGHTS.map((fl, i) => <Suction key={`u${i}`} p={p} fl={fl} />)}
                {FLIGHTS.map((fl, i) => <Doc key={i} p={p} fl={fl} />)}
                <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
                  {FLIGHTS.map((fl, i) => <Spark key={`s${i}`} p={p} fl={fl} />)}
                </svg>
                <motion.div
                  aria-hidden="true"
                  onClick={ready ? onOpenDocs : undefined}
                  style={{ position: "absolute", left: 0, top: 0, width: IMG, transformOrigin: "0 0", transform: finalTransform, opacity: finalOpacity, cursor: ready ? "pointer" : "default", pointerEvents: ready ? "auto" : "none", filter: "drop-shadow(0 8px 10px rgba(17,24,39,0.22))" }}
                >
                  <img src={doc1} alt="" draggable={false} style={{ width: IMG, display: "block" }} />
                  <svg viewBox="0 0 60 60" width="90" height="90" style={{ position: "absolute", right: 14, bottom: 14 }}>
                    <circle cx="30" cy="30" r="26" fill="#FDE047" stroke={INK} strokeWidth="3" />
                    <path d="M18 30 H40 M31 20 L41 30 L31 40" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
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
                onClick={onOpenDocs}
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

export default MeetingScene;
