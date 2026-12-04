import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Target, UserRound, Search, Route, TrendingUp, ArrowUpRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { shell } from "@/data/innerContent";
import Diagram from "./Diagrams";
import CaseTitle from "./CaseTitle";

const sectionIcons = [Target, UserRound, Search, Route, TrendingUp];

// **...** marks the bold, yellow-lit moments (same grammar as the published case studies).
const RichText = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part
    )}
  </>
);

const diagramLabels = {
  en: {
    migration: ["Old system", "no source code", "Reverse", "engineering", "New system", "zero downtime ✓"],
    kiosk: ["Arrive", "Identify", "Serve", "Done", "12-STEP SELF-SERVICE JOURNEY"],
    sync: ["POS down", "network outage", "Phone keeps selling", "Sales sync back", "nothing lost"],
    clicks: ["26 clicks before", "14 clicks after"],
  },
  ar: {
    migration: ["نظام قديم", "بلا سورس كود", "هندسة", "عكسية", "نظام جديد", "صفر توقف ✓"],
    kiosk: ["الوصول", "التحقق", "الخدمة", "الإنهاء", "رحلة خدمة ذاتية من 12 خطوة"],
    sync: ["النظام واقف", "انقطاع شبكة", "الجوال يسجّل البيع", "المبيعات ترجع للنظام", "ولا عملية ضاعت"],
    clicks: ["26 نقرة قبل", "14 نقرة بعد"],
  },
};

// Before / after. Scroll-driven: "before" reads first, then the highlight passes to "after".
// Stacked on phones with large text, side by side from md.
const TransformStrip = ({ transform }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const isAr = lang === "ar";
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const [after, setAfter] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setAfter(v > 0.5));
  return (
    <div ref={ref} className="flex flex-col md:grid md:grid-cols-[1fr_auto_1fr] md:items-stretch gap-3 md:gap-0 border-y border-gray-900 py-5 md:py-0 my-2">
      <div className={`p-5 md:p-6 border-2 border-dashed md:m-5 transition-all duration-500 ${after ? "border-gray-200 bg-gray-50" : "border-gray-900 bg-white"}`}>
        <span className={`block text-[14px] md:text-[14px] font-mono font-bold uppercase tracking-[0.2em] mb-2 transition-colors duration-500 ${after ? "text-gray-500" : "text-gray-900"}`}>{S.before}</span>
        <p className={`font-serif italic text-[19px] md:text-2xl leading-relaxed transition-colors duration-500 ${after ? "text-gray-400" : "text-gray-900"}`}>{transform.before}</p>
      </div>
      <div className="self-center text-gray-900 text-2xl md:px-2 md:text-2xl">
        <span className="md:hidden">↓</span>
        <span className="hidden md:inline">{isAr ? "←" : "→"}</span>
      </div>
      <div className={`p-5 md:p-6 border-2 md:m-5 transition-all duration-500 ${after ? "border-gray-900 bg-yellow-300 shadow-[4px_4px_0_0_#111827] md:scale-[1.02]" : "border-gray-300 bg-white"}`}>
        <span className="block text-[14px] md:text-[14px] font-mono font-bold uppercase tracking-[0.2em] text-gray-900 mb-2">{S.after}</span>
        <p className="font-serif italic text-[19px] md:text-2xl text-gray-900 leading-relaxed font-semibold">{transform.after}</p>
      </div>
    </div>
  );
};

const CaseFileReader = ({ c }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [minutes, setMinutes] = useState(null);

  useEffect(() => {
    const words = (rootRef.current?.textContent || "").trim().split(/\s+/).length;
    setMinutes(Math.max(1, Math.round(words / 200)));
  }, [c.id]);

  useEffect(() => {
    const update = () => {
      const root = rootRef.current;
      if (!root) return;
      const rect = root.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.6;
      const done = Math.min(Math.max(-rect.top + window.innerHeight * 0.3, 0), total);
      setProgress(total > 0 ? done / total : 0);
      let current = 0;
      c.sections.forEach((_, i) => {
        const el = document.getElementById(`cf-${c.id}-section-${i}`);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = i;
      });
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [c]);

  const goTo = useCallback(
    (i) => {
      const el = document.getElementById(`cf-${c.id}-section-${i}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [c.id]
  );

  return (
    <div ref={rootRef} className="pb-10 md:pb-20">
      {/* Case-file head */}
      <header className="px-4 md:px-14 pt-8 md:pt-14 pb-8 md:pb-12 max-w-5xl md:max-w-none mx-auto">
        <div className="flex items-center justify-between gap-x-4 border-y border-gray-900 py-2 md:py-3 mb-8 md:mb-12 text-[12px] md:text-[13px] font-mono font-bold uppercase tracking-[0.15em] md:tracking-[0.25em] text-gray-900">
          <span>{S.caseFile} / No. {c.no}</span>
          <span className="text-gray-700">
            {c.sections.length} {S.sectionsWord}
            {minutes ? ` / ~${minutes} ${S.minRead}` : ""}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <span
            className={`text-[12px] md:text-[13px] font-mono font-bold uppercase tracking-[0.15em] md:tracking-[0.25em] px-3 py-1.5 ${
              c.statusTone === "yellow" ? "bg-yellow-300 text-gray-900" : "bg-gray-900 text-white"
            }`}
          >
            {c.status}
          </span>
          {c.tags.map((t) => (
            <span key={t} className="text-[12px] md:text-[13px] font-mono uppercase tracking-[0.12em] md:tracking-[0.2em] px-3 py-1.5 border border-gray-400 text-gray-700">
              {t}
            </span>
          ))}
        </div>
        <h2 className="font-serif italic text-3xl md:text-6xl text-gray-900 leading-tight max-w-[26ch] mb-4 md:mb-6"><CaseTitle title={c.title} /></h2>
        <p className="text-gray-800 text-base md:text-2xl leading-[1.8] max-w-[70ch] border-s-2 border-yellow-300 ps-4 mb-8 md:mb-12">{c.summary}</p>

        {/* Highlight stat — the number is the hero */}
        <motion.div className="mb-8 md:mb-12" initial={{ opacity: 0, y: 28, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: false, margin: "0px 0px -15% 0px" }} transition={{ duration: 0.7, ease: "easeOut" }}>
          <span className="inline-block font-serif italic text-4xl md:text-7xl text-gray-900 leading-none [background:linear-gradient(transparent_74%,rgba(253,224,71,0.6)_74%)]">
            {c.highlight}
          </span>
        </motion.div>

        {c.image && (
          <motion.div initial={{ opacity: 0, y: 40, clipPath: "inset(0 0 100% 0)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} viewport={{ once: false, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.9, ease: "easeOut" }} className="border border-gray-200 bg-white p-2 md:p-3 mb-8 md:mb-12 shadow-[8px_8px_0_0_rgba(17,24,39,0.08)]">
            <img src={`${import.meta.env.BASE_URL}${c.image}`} alt={c.title} className="w-full h-auto" loading="lazy" />
          </motion.div>
        )}

        {c.diagram && (
          <div className="border border-gray-200 bg-white px-4 md:px-8 py-6 md:py-8 mb-8 md:mb-12">
            <Diagram kind={c.diagram} labels={diagramLabels[lang === "ar" ? "ar" : "en"][c.diagram]} />
          </div>
        )}

        {c.transform && <TransformStrip transform={c.transform} />}

        {c.link && (
          <a
            href={c.link}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 mt-6 text-[13px] md:text-[14px] font-mono font-bold uppercase tracking-[0.25em] text-gray-900 border-b-2 border-yellow-300 pb-1 hover:border-gray-900 transition-colors"
          >
            {S.viewCode} <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
          </a>
        )}
      </header>

      {/* Body: sticky index + sections */}
      <div className="px-4 md:px-14 max-w-5xl md:max-w-none mx-auto md:grid md:grid-cols-[280px_minmax(0,1fr)] md:gap-16">
        <aside className="hidden md:block">
          <nav className="sticky top-24 pt-10" aria-label="Case sections">
            <span className="block text-[13px] font-mono font-bold text-gray-700 uppercase tracking-[0.3em] mb-5">{S.contents}</span>
            <ol className="relative border-s border-gray-300">
              <span className="absolute -start-px top-0 w-[2px] bg-yellow-300 transition-[height] duration-150" style={{ height: `${progress * 100}%` }} />
              {c.sections.map((section, i) => (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className={`flex items-baseline gap-3 w-full text-start ps-4 py-3 text-[14px] font-mono uppercase tracking-wider transition-colors ${
                      active === i ? "text-gray-900 font-bold" : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {section.label}
                  </button>
                </li>
              ))}
            </ol>
            <span className="block mt-5 text-[13px] font-mono text-gray-600 uppercase tracking-widest">
              {S.fileRead}: {Math.round(progress * 100)}%
            </span>
          </nav>
        </aside>

        <div>
          {c.sections.map((section, i) => {
            const Icon = sectionIcons[i] || Target;
            return (
              <motion.section
                key={i}
                id={`cf-${c.id}-section-${i}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative scroll-mt-20 py-8 md:py-14 border-t border-gray-200 first:border-t-0"
              >
                <span aria-hidden="true" className="hidden md:block pointer-events-none select-none absolute end-0 top-8 font-serif italic text-9xl leading-none text-gray-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative flex items-center gap-3 md:gap-4 mb-3 md:mb-6">
                  <span className="flex items-center justify-center w-10 h-10 border border-gray-200 bg-white text-gray-900">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <span className="text-[12px] md:text-[13px] font-mono font-bold text-gray-700 uppercase tracking-[0.15em] md:tracking-[0.3em]">
                    &sect; {String(i + 1).padStart(2, "0")} / {section.label}
                  </span>
                </span>
                <h3 className="relative text-[23px] md:text-5xl font-serif italic text-gray-900 leading-snug mb-3 md:mb-8 max-w-[30ch]">{section.heading}</h3>
                <div className="relative space-y-3 md:space-y-5 text-[17px] md:text-[21px] text-gray-800 leading-[1.85] max-w-[72ch] [&_strong]:font-semibold [&_strong]:text-gray-900 [&_strong]:[background:linear-gradient(transparent_74%,rgba(253,224,71,0.55)_74%)]">
                  {section.blocks.every((b) => b.li !== undefined) ? (
                    <ul className="space-y-4 list-none">
                      {section.blocks.map((b, bi) => (
                        <li key={bi} className="border-s-2 border-gray-100 ps-4">
                          <RichText text={b.li} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    section.blocks.map((b, bi) => (
                      <p key={bi}>
                        <RichText text={b.p} />
                      </p>
                    ))
                  )}
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CaseFileReader;
