import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { shell, servicesContent } from "@/data/innerContent";
import ViewShell from "./ViewShell";
import Diagram from "./Diagrams";

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -8% 0px" },
  transition: { duration: 0.55, ease: "easeOut" },
};

// Staggered item reveal: slide from the reading side, delay by index.
const item = (i, x = 0) => ({
  initial: { opacity: 0, y: 24, x },
  whileInView: { opacity: 1, y: 0, x: 0 },
  viewport: { once: true, margin: "0px 0px -6% 0px" },
  transition: { duration: 0.55, delay: Math.min(i, 6) * 0.09, ease: [0.22, 1, 0.36, 1] },
});


// Enter and exit with the scroll: rises and fades in as it comes up the screen, fades and lifts out as it leaves the top.
const OutcomeCard = ({ o, i }) => {
  const ref = useRef(null);
  // Plain scroll listener writing inline styles: no framer, no CSS scroll timelines, and it does not
  // look at prefers-reduced-motion, so it works the same on every phone.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      // p: 0 when the card's top is at the bottom of the screen, 1 when its bottom reaches the top.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      let op, ty, sc;
      if (p < 0.22) { const t = ease(p / 0.22); op = t; ty = 56 * (1 - t); sc = 0.95 + 0.05 * t; }
      else if (p > 0.8) { const t = (p - 0.8) / 0.2; op = 1 - t; ty = -40 * t; sc = 1 - 0.03 * t; }
      else { op = 1; ty = 0; sc = 1; }
      el.style.opacity = String(op);
      el.style.transform = `translate3d(0,${ty}px,0) scale(${sc})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <li
      ref={ref}
      style={{ opacity: 0, willChange: "transform, opacity" }}
      className="group relative flex flex-col gap-3 bg-white border border-gray-200 px-5 md:px-7 py-6 md:py-8 hover:border-gray-900 hover:shadow-[6px_6px_0_0_#FDE047] transition-[border-color,box-shadow] duration-300"
    >
      <span className="w-10 h-10 flex items-center justify-center bg-yellow-300 text-gray-900 text-[14px] font-mono font-bold">{String(i + 1).padStart(2, "0")}</span>
      <h4 className="text-[21px] md:text-[24px] leading-snug font-bold text-gray-900">{o.title}</h4>
      <p className="text-[16px] md:text-[17px] leading-[1.7] text-gray-600">{o.text}</p>
    </li>
  );
};

const ServicesView = ({ onClose }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const C = servicesContent[lang] || servicesContent.en;

  return (
    <ViewShell title={S.services} onClose={onClose}>
      <div className="px-4 md:px-12 max-w-4xl mx-auto pb-16 md:pb-24">
        <header className="pt-10 md:pt-16 pb-10 md:pb-14">
          <motion.span {...item(0)} className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">{S.services}</motion.span>
          <motion.h2 {...item(1)} className="font-serif italic text-3xl md:text-5xl text-gray-900 leading-tight max-w-[24ch]">{C.intro}</motion.h2>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
            style={{ transformOrigin: lang === "ar" ? "right" : "left" }}
            className="block h-[3px] w-24 bg-yellow-300 mt-6"
          />
        </header>

        {/* How I can help */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">01</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-8">{C.helpTitle}</h3>
          <div className="space-y-4">
            {C.help.map((x, i) => (
              <motion.div key={i} {...item(i, lang === "ar" ? 30 : -30)} className="group flex items-start gap-4 md:gap-6 bg-white border border-gray-200 px-5 md:px-7 py-5 transition-all duration-300 hover:border-gray-900 hover:shadow-[6px_6px_0_0_#FDE047] hover:-translate-y-0.5">
                <span className="font-serif italic text-2xl md:text-3xl text-gray-300 group-hover:text-yellow-400 transition-colors">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-gray-700 text-[15px] md:text-[17px] leading-[1.8]">{x}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Real value */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">02</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-8">{C.valueTitle}</h3>
          <div className="space-y-4">
            {C.value.map((x, i) => (
              <motion.div key={i} {...item(i)} className="flex items-start gap-4 px-1">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 380, damping: 18, delay: Math.min(i, 6) * 0.09 + 0.2 }}
                  className="mt-1 flex items-center justify-center w-6 h-6 bg-yellow-300 text-gray-900 text-xs font-bold shrink-0"
                >✓</motion.span>
                <p className="text-gray-700 text-[15px] md:text-[17px] leading-[1.8]">{x}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* How a project runs — the growth-steps visual */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">03</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-8">{C.phasesTitle}</h3>
          <div className="bg-white border border-gray-200 px-4 md:px-8 py-6 md:py-8 mb-6">
            <Diagram kind="growth" labels={C.phases} />
          </div>
          <p className="text-gray-500 text-sm md:text-base">{C.packages}</p>
        </motion.section>

        {/* Why AI doesn't replace me */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">04</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-6">{C.aiTitle}</h3>
          <motion.p
            initial={{ backgroundSize: "0% 100%" }}
            whileInView={{ backgroundSize: "100% 100%" }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            style={{ backgroundImage: "linear-gradient(transparent 74%, rgba(253,224,71,0.55) 74%)", backgroundRepeat: "no-repeat", backgroundPosition: lang === "ar" ? "right" : "left" }}
            className="font-serif italic text-xl md:text-2xl text-gray-900 mb-5 inline-block"
          >{C.aiKey}</motion.p>
          <p className="text-gray-700 text-[15px] md:text-[17px] leading-[1.9] max-w-[62ch]">{C.aiBody}</p>
        </motion.section>

        {/* What you get */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">05</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-8">{C.listTitle}</h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 list-none">
            {C.outcomes.map((o, i) => (
              <OutcomeCard key={o.title} o={o} i={i} />
            ))}
          </ol>
          <p className="mt-6 text-[15px] md:text-base text-gray-500 border-s-2 border-yellow-300 ps-4">{C.outcomesNote}</p>
        </motion.section>

        {/* CTA */}
        <motion.section {...fade} className="py-12 md:py-16 border-t border-gray-900 text-center">
          <h3 className="font-serif italic text-3xl md:text-5xl text-gray-900 mb-3">{C.cta}</h3>
          <p className="text-gray-500 mb-8">{C.ctaSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/963992397741"
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="px-8 py-4 bg-gray-900 text-white text-[12px] font-mono font-bold uppercase tracking-[0.25em] border border-gray-900 hover:bg-yellow-300 hover:text-black hover:border-yellow-300 transition-colors"
            >
              WhatsApp +963 992397741
            </a>
            <a
              href="mailto:contact@asad-allah.com"
              dir="ltr"
              className="px-8 py-4 bg-transparent text-gray-900 text-[12px] font-mono font-bold uppercase tracking-[0.25em] border border-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
            >
              contact@asad-allah.com
            </a>
          </div>
        </motion.section>
      </div>
    </ViewShell>
  );
};

export default ServicesView;
