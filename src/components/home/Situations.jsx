import { useMemo, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { situations } from "@/data/innerContent";
import Slide from "@/components/ui/Slide";
import SituationIcon from "./SituationIcon";
import BuilderScene from "./BuilderScene";
import { builderScenes } from "@/data/builderScenes";

// Split the statement into words, marking the ones a highlight phrase covers.
const splitStatement = (text, highlights = []) => {
  const ranges = [];
  const lower = text.toLowerCase();
  for (const h of highlights) {
    const needle = h.toLowerCase();
    let idx = lower.indexOf(needle);
    while (idx !== -1) {
      ranges.push([idx, idx + needle.length]);
      idx = lower.indexOf(needle, idx + 1);
    }
  }
  let pos = 0;
  return text.split(" ").map((w) => {
    const start = pos;
    const end = pos + w.length;
    pos = end + 1;
    return { text: w, hl: ranges.some(([a, b]) => start < b && end > a) };
  });
};

// One word of the statement: fills in as scroll progresses, yellow marker wipe on key words.
const StatementWord = ({ progress, range, highlighted, rtl, children }) => {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const markerScale = useTransform(progress, [range[0], Math.min(range[0] + 0.05, 1)], [0, 1]);
  return (
    <span className="relative inline-block">
      {highlighted && (
        <motion.span
          aria-hidden="true"
          style={{ scaleX: markerScale, transformOrigin: rtl ? "right" : "left" }}
          className="absolute -inset-x-1 inset-y-0 [background:linear-gradient(transparent_76%,rgba(253,224,71,0.55)_76%)]"
        />
      )}
      <motion.span style={{ opacity }} className="relative">
        {children}
      </motion.span>
    </span>
  );
};

// The value statement: progressive word-by-word scroll reveal with yellow marker on key words.
const StatementReveal = ({ text, highlights, rtl }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.3"] });
  const words = useMemo(() => splitStatement(text, highlights), [text, highlights]);
  return (
    <h2
      ref={ref}
      className="font-serif italic text-3xl md:text-6xl lg:text-7xl text-gray-900 leading-[1.25] max-w-[26ch] lg:max-w-[30ch] mb-14 md:mb-24"
    >
      {words.map((w, i) => (
        <span key={i}>
          <StatementWord
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
            highlighted={w.hl}
            rtl={rtl}
          >
            {w.text}
          </StatementWord>{" "}
        </span>
      ))}
    </h2>
  );
};


// Mobile reading effect: the four situations are pinned one card at a time.
// Each card takes the screen in turn (fade + slight rise), the others are hidden until their turn.
export const ReadingCard = ({ item, i, n, progress, quote = true, icons = true }) => {
  const seg = 1 / n;
  const a = i * seg;
  const b = (i + 1) * seg;
  const first = i === 0;
  const last = i === n - 1;
  const opacity = useTransform(
    progress,
    [a - 0.05, a + 0.03, b - 0.06, b + 0.01],
    [first ? 1 : 0, 1, 1, last ? 1 : 0]
  );
  const y = useTransform(
    progress,
    [a - 0.05, a + 0.03, b - 0.06, b + 0.01],
    [first ? 0 : 36, 0, 0, last ? 0 : -36]
  );
  return (
    <motion.div
      style={{ opacity, y }}
      className="col-start-1 row-start-1 bg-white border border-gray-900 shadow-[6px_6px_0_0_#FDE047] p-6 self-center"
    >
      <div className="flex items-start justify-between mb-5"><span className="block font-serif italic text-4xl text-gray-300">{String(i + 1).padStart(2, "0")}</span>{icons && <SituationIcon i={i} />}</div>
      <p className="font-serif italic text-2xl text-gray-900 leading-snug mb-4">{quote ? `«${item.q}»` : item.q}</p>
      <p className="text-gray-600 text-[16px] leading-[1.8]">{item.a}</p>
    </motion.div>
  );
};

const ReadingBar = ({ i, n, progress }) => {
  const seg = 1 / n;
  const opacity = useTransform(progress, [i * seg - 0.02, i * seg + 0.02, (i + 1) * seg - 0.02, (i + 1) * seg + 0.02], [i === 0 ? 1 : 0.25, 1, 1, i === n - 1 ? 1 : 0.25]);
  return <motion.span style={{ opacity }} className="h-[3px] w-8 bg-gray-900" />;
};

export const ReadingCards = ({ items, quote = true, icons = true }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = items.length;
  return (
    <div ref={ref} className="md:hidden relative" style={{ height: `calc(100svh * ${(n * 0.8 + 1).toFixed(1)})` }}>
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center">
        <div className="flex gap-2 mb-6">
          {items.map((_, i) => <ReadingBar key={i} i={i} n={n} progress={scrollYProgress} />)}
        </div>
        <div className="grid">
          {items.map((item, i) => <ReadingCard key={i} item={item} i={i} n={n} progress={scrollYProgress} quote={quote} icons={icons} />)}
        </div>
      </div>
    </div>
  );
};

// The value statement + "how I help, by where you stand". Few words, generous air.
const Situations = () => {
  const { lang } = useLang();
  const C = situations[lang] || situations.en;

  return (
    <Slide id="situations" z={2} className="px-6 md:px-12 py-16 md:py-32">
      <div className="max-w-5xl md:max-w-6xl lg:max-w-7xl 2xl:max-w-[1500px] mx-auto">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="block text-[10px] md:text-[13px] font-mono font-bold uppercase tracking-[0.3em] text-gray-500 mb-8 md:mb-12"
        >
          {C.label}
        </motion.span>

        <StatementReveal text={C.statement} highlights={C.statementHighlights} rtl={lang === "ar"} />

        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[11px] md:text-[15px] font-mono font-bold uppercase tracking-[0.3em] text-gray-900 mb-8 md:mb-10 border-b border-gray-900 pb-3"
        >
          {C.title}
        </motion.h3>

        <div className="mb-14 md:mb-24">
          <BuilderScene src={builderScenes.understand.src} line={builderScenes.understand.line} />
        </div>

        <ReadingCards items={C.items} />
        <div className="hidden md:grid md:grid-cols-2 gap-4 md:gap-8">
          {C.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
              className="group bg-white border border-gray-300 p-6 md:p-10 transition-all duration-300 hover:border-gray-900 hover:shadow-[8px_8px_0_0_#FDE047] hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="block font-serif italic text-2xl md:text-5xl text-gray-400 group-hover:text-yellow-400 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <SituationIcon i={i} />
              </div>
              <p className="font-serif italic text-lg md:text-3xl text-gray-900 leading-snug mb-4">«{item.q}»</p>
              <p className="text-gray-700 text-[15px] md:text-xl leading-[1.8]">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Slide>
  );
};

export default Situations;
