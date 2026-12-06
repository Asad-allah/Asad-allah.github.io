import { useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { meetingScene } from "@/data/meetingScene";
import himRaised from "@/assets/builder/him-raised.webp";

// "Understand" scene. The people are still drawings. Only the ideas move, and they move with the scroll:
// a question, an answer, then three written sketches fly from the listeners' heads onto his board,
// get connected, and merge into one document that is also the button to the documents.
// Only transform, opacity and stroke-dashoffset (pathLength) are animated. Reduced motion: final state, no pin.

const INK = "#111827";
const SKIN = "#F1C9A5";
const FLOOR = 490;
const BOARD = { x: 440, y: 70, w: 200, h: 270 };
const CENTER = [540, 205];

const Person = ({ children }) => <g strokeLinejoin="round" strokeLinecap="round">{children}</g>;

const Face = ({ cx, cy }) => (
  <g>
    <circle cx={cx} cy={cy} r="25" fill={SKIN} stroke={INK} strokeWidth="2.5" />
    <path d={`M${cx - 26} ${cy - 4} C${cx - 28} ${cy - 32} ${cx + 22} ${cy - 36} ${cx + 26} ${cy - 6} C${cx + 14} ${cy - 18} ${cx - 8} ${cy - 20} ${cx - 26} ${cy - 4}Z`} fill={INK} />
    <circle cx={cx + 6} cy={cy} r="2.2" fill={INK} />
    <circle cx={cx + 17} cy={cy} r="2.2" fill={INK} />
    <path d={`M${cx + 4} ${cy + 11} Q${cx + 12} ${cy + 18} ${cx + 20} ${cy + 10}`} fill="none" stroke={INK} strokeWidth="2.2" />
  </g>
);

const Standing = ({ cx, fill }) => (
  <Person>
    <rect x={cx - 20} y="380" width="19" height={FLOOR - 380} rx="6" fill={INK} stroke={INK} strokeWidth="2" />
    <rect x={cx + 2} y="380" width="19" height={FLOOR - 380} rx="6" fill={INK} stroke={INK} strokeWidth="2" />
    <ellipse cx={cx - 12} cy={FLOOR} rx="18" ry="6" fill={INK} />
    <ellipse cx={cx + 14} cy={FLOOR} rx="18" ry="6" fill={INK} />
    <rect x={cx - 28} y="272" width="56" height="116" rx="16" fill={fill} stroke={INK} strokeWidth="2.5" />
    <path d={`M${cx + 24} 290 C${cx + 44} 280 ${cx + 52} 262 ${cx + 52} 240`} fill="none" stroke={INK} strokeWidth="19" />
    <path d={`M${cx + 24} 290 C${cx + 44} 280 ${cx + 52} 262 ${cx + 52} 240`} fill="none" stroke={fill} strokeWidth="14" />
    <circle cx={cx + 52} cy="230" r="10" fill={SKIN} stroke={INK} strokeWidth="2.2" />
    <Face cx={cx} cy={240} />
  </Person>
);

const Seated = ({ cx, fill }) => (
  <Person>
    <path d={`M${cx - 38} 350 V430 H${cx + 34} M${cx - 34} 430 V${FLOOR} M${cx + 30} 430 V${FLOOR}`} fill="none" stroke={INK} strokeWidth="5" />
    <rect x={cx - 26} y="322" width="50" height="108" rx="14" fill={fill} stroke={INK} strokeWidth="2.5" />
    <rect x={cx - 20} y="410" width="72" height="22" rx="10" fill={INK} />
    <rect x={cx + 38} y="410" width="20" height={FLOOR - 410} rx="8" fill={INK} />
    <ellipse cx={cx + 52} cy={FLOOR} rx="20" ry="6" fill={INK} />
    <path d={`M${cx + 16} 352 L${cx + 54} 372`} fill="none" stroke={INK} strokeWidth="19" />
    <path d={`M${cx + 16} 352 L${cx + 54} 372`} fill="none" stroke={fill} strokeWidth="14" />
    <circle cx={cx + 60} cy="375" r="9" fill={SKIN} stroke={INK} strokeWidth="2.2" />
    <Face cx={cx} cy={290} />
  </Person>
);

// A written piece: sketchy lines, one variant per document
const Sketch = ({ kind }) => (
  <g fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {kind === 0 && (<>
      <path d="M8 26 q4 -5 8 0 t8 0 t8 0 t8 0 t8 0" />
      <path d="M8 38 q4 -5 8 0 t8 0 t8 0 t8 0" />
      <path d="M8 50 q4 -5 8 0 t8 0 t8 0 t8 0 t8 0" />
      <path d="M8 62 q4 -5 8 0 t8 0" />
    </>)}
    {kind === 1 && (<>
      <path d="M10 62 V44 M22 62 V32 M34 62 V40 M46 62 V24" strokeWidth="5" stroke="#FACC15" />
      <path d="M6 64 H52" />
      <path d="M8 26 q4 -5 8 0 t8 0 t8 0" />
    </>)}
    {kind === 2 && (<>
      <path d="M8 28 l4 4 l7 -9" />
      <path d="M25 28 q4 -5 8 0 t8 0" />
      <path d="M8 44 l4 4 l7 -9" />
      <path d="M25 44 q4 -5 8 0 t8 0" />
      <rect x="8" y="55" width="9" height="9" rx="1.5" />
      <path d="M25 60 q4 -5 8 0 t8 0" />
    </>)}
  </g>
);

const Sheet = ({ kind, w = 58, h = 74 }) => (
  <g>
    <rect x="3" y="4" width={w} height={h} rx="4" fill={INK} opacity="0.12" />
    <rect x="0" y="0" width={w} height={h} rx="4" fill="#fff" stroke={INK} strokeWidth="2.5" />
    <path d={`M0 12 V4 Q0 0 4 0 H${w - 4} Q${w} 0 ${w} 4 V12Z`} fill="#FDE047" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    <Sketch kind={kind} />
  </g>
);

const Star = ({ x, y, size = 1, at, p }) => {
  const opacity = useTransform(p, [at - 0.01, at + 0.02, at + 0.09], [0, 1, 0]);
  const scale = useTransform(p, [at - 0.01, at + 0.03, at + 0.09], [0.2, 1.15 * size, 0.6 * size]);
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.path d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3Z" fill="#FDE047" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" style={{ opacity, scale, transformBox: "fill-box", transformOrigin: "center" }} />
    </g>
  );
};

const FlyDoc = ({ p, from, slot, rot, range: [a, b], kind }) => {
  const x0 = from[0] - slot[0];
  const y0 = from[1] - slot[1];
  const m = a + (b - a) * 0.55;
  const x = useTransform(p, [a, m, b], [x0, x0 * 0.4, 0]);
  const y = useTransform(p, [a, m, b], [y0, -50, 0]);
  const scale = useTransform(p, [a, b], [0.3, 1]);
  const rotate = useTransform(p, [a, b], [-24, rot]);
  const opacity = useTransform(p, [a, a + 0.03], [0, 1]);
  return (
    <g transform={`translate(${slot[0]} ${slot[1]})`}>
      <motion.g style={{ x, y, scale, rotate, opacity, transformBox: "fill-box", transformOrigin: "center" }}>
        <Sheet kind={kind} />
      </motion.g>
    </g>
  );
};

const Bubble = ({ p, x, y, range, fade, children }) => {
  const [a, b] = range;
  const opacity = useTransform(p, [a, b, fade[0], fade[1]], [0, 1, 1, 0]);
  const scale = useTransform(p, [a, b], [0.4, 1]);
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g style={{ opacity, scale, transformBox: "fill-box", transformOrigin: "50% 100%" }}>
        <rect x="0" y="0" width="84" height="54" rx="16" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <path d="M30 53 L26 68 L46 53" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M31 52 L47 52" stroke="#fff" strokeWidth="4" />
        {children}
      </motion.g>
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
  const { scrollYProgress } = useScroll({ target: pin, offset: ["start start", "end end"] });
  const still = useMotionValue(1);
  const p = reduce ? still : scrollYProgress;
  const [ready, setReady] = useState(!!reduce);
  useMotionValueEvent(p, "change", (v) => setReady(v > 0.88));

  const docsOpacity = useTransform(p, [0.74, 0.84], [1, 0]);
  const docsScale = useTransform(p, [0.74, 0.84], [1, 0.3]);
  const linkLen = useTransform(p, [0.64, 0.74], [0, 1]);
  const linkOp = useTransform(p, [0.64, 0.65], [0, 1]);
  const finalOpacity = useTransform(p, [0.8, 0.88], [0, 1]);
  const finalScale = useTransform(p, [0.8, 0.9], [0.4, 1]);
  const finalY = useTransform(p, [0.8, 0.9], [14, 0]);
  const btnOpacity = useTransform(p, [0.86, 0.94], [0, 1]);
  const btnY = useTransform(p, [0.86, 0.94], [18, 0]);
  const sparkOp = useTransform(p, [0.8, 0.84], [0, 1]);

  const heads = { A: [70, 214], B: [190, 264], C: [320, 264] };
  const slots = [[462, 100], [552, 100], [507, 200]];
    const R = [[0, 0, 0.14, 0.16], [0.16, 0.18, 0.66, 0.68], [0.68, 0.7, 0.81, 0.83], [0.83, 0.85, 1, 1]];
  const tabR = [[0, 0.01, 0.15, 0.19], [0.15, 0.19, 0.68, 0.72], [0.68, 0.72, 0.82, 0.86], [0.82, 0.86, 1, 1.01]];

  return (
    <div ref={pin} className="relative" style={reduce ? undefined : { height: "320svh" }}>
      <div className={reduce ? "" : "sticky top-0 h-[100svh] flex items-center md:pt-14 overflow-hidden"}>
        <div className="w-full flex flex-col md:flex-row items-center gap-5 md:gap-10 lg:gap-14">
          <div className="w-full md:w-[63%] shrink-0" style={{ maxWidth: "min(100%, calc((100svh - 140px) * 1.85))" }}>
            <svg viewBox="0 0 960 520" className="w-full h-auto select-none" role="img" aria-label={C.alt}>
              <line x1="20" y1={FLOOR + 2} x2="940" y2={FLOOR + 2} stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
              {/* board on an easel */}
              <path d={`M480 ${BOARD.y + BOARD.h} L460 ${FLOOR} M600 ${BOARD.y + BOARD.h} L620 ${FLOOR}`} stroke={INK} strokeWidth="5" strokeLinecap="round" />
              <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx="6" fill="#fff" stroke={INK} strokeWidth="4" />
              <rect x={BOARD.x + 14} y={BOARD.y + 12} width="72" height="9" rx="4" fill="#FDE047" stroke={INK} strokeWidth="2" />
              <rect x={BOARD.x - 6} y={BOARD.y + BOARD.h - 4} width={BOARD.w + 12} height="9" rx="3" fill="#fff" stroke={INK} strokeWidth="3" />

              <Standing cx={70} fill="#FDE047" />
              <Seated cx={190} fill="#E5E7EB" />
              <Seated cx={320} fill="#fff" />
              <image href={himRaised} x="662" y="40" width="289" height="450" preserveAspectRatio="xMidYMax meet" />

              {/* question and answer */}
              <Bubble p={p} x={28} y={118} range={[0.02, 0.08]} fade={[0.16, 0.2]}>
                <circle cx="42" cy="27" r="15" fill="#FDE047" stroke={INK} strokeWidth="2" />
                <path d="M36 22 q0 -8 7 -8 q8 0 8 7 q0 5 -6 8 q-2 1 -2 5" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
                <circle cx="43" cy="39" r="1.9" fill={INK} />
              </Bubble>
              <Bubble p={p} x={148} y={176} range={[0.08, 0.14]} fade={[0.2, 0.24]}>
                <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round">
                  <path d="M14 20 q5 -6 10 0 t10 0 t10 0 t10 0" />
                  <path d="M14 34 q5 -6 10 0 t10 0 t10 0" />
                </g>
              </Bubble>

              {/* documents arrive one after another */}
              <motion.g style={{ opacity: docsOpacity, scale: docsScale, transformBox: "view-box", transformOrigin: `${CENTER[0]}px ${CENTER[1]}px` }}>
                <motion.path d="M491 178 Q491 192 520 202" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: linkLen, opacity: linkOp }} />
                <motion.path d="M581 178 Q581 192 560 202" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: linkLen, opacity: linkOp }} />
                <FlyDoc p={p} from={heads.B} slot={slots[0]} rot={-4} range={[0.16, 0.34]} kind={0} />
                <FlyDoc p={p} from={heads.C} slot={slots[1]} rot={3} range={[0.3, 0.48]} kind={1} />
                <FlyDoc p={p} from={heads.A} slot={slots[2]} rot={-2} range={[0.44, 0.62]} kind={2} />
              </motion.g>
              <Star p={p} x={455} y={96} at={0.33} />
              <Star p={p} x={630} y={96} at={0.47} size={0.8} />
              <Star p={p} x={575} y={286} at={0.61} />

              {/* the merged document, which is also the way in */}
              <g transform={`translate(${CENTER[0] - 50} ${CENTER[1] - 66})`}>
                <motion.g
                  style={{ opacity: finalOpacity, scale: finalScale, y: finalY, transformBox: "fill-box", transformOrigin: "center", cursor: ready ? "pointer" : "default" }}
                  onClick={ready ? onOpenDocs : undefined}
                  aria-hidden="true"
                >
                  <Sheet kind={0} w={100} h={132} />
                  <path d="M38 78 H62 M52 68 L63 78 L52 88" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 106 q6 -6 12 0 t12 0 t12 0 t12 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
                </motion.g>
              </g>
              <motion.g style={{ opacity: sparkOp }}>
                <Star p={p} x={478} y={110} at={0.86} />
                <Star p={p} x={604} y={130} at={0.88} size={0.8} />
                <Star p={p} x={596} y={300} at={0.9} size={0.9} />
              </motion.g>
            </svg>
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
                {C.steps.map((s, i) => <Caption key={i} p={p} i={i} range={R[i]}>{s.d}</Caption>)}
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
