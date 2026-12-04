import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { shell, servicesContent } from "@/data/innerContent";
import ViewShell from "./ViewShell";
import Diagram from "./Diagrams";
import ScrollCard from "@/components/ui/ScrollCard";
import { ReadingCards } from "@/components/home/Situations";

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


// Desktop: same staggered reveal the home Situations cards use.
const OutcomeCard = ({ o, i }) => (
  <ScrollCard
    i={i}
    className="group relative flex flex-col gap-3 bg-white border border-gray-200 px-5 md:px-7 py-6 md:py-8 hover:border-gray-900 hover:shadow-[6px_6px_0_0_#FDE047] transition-[border-color,box-shadow] duration-300"
  >
    <span className="w-10 h-10 md:w-12 md:h-12 md:text-lg flex items-center justify-center bg-yellow-300 text-gray-900 text-[14px] font-mono font-bold">{String(i + 1).padStart(2, "0")}</span>
    <h4 className="text-[21px] md:text-[30px] leading-snug font-bold text-gray-900">{o.title}</h4>
    <p className="text-[16px] md:text-[21px] leading-[1.7] text-gray-700">{o.text}</p>
  </ScrollCard>
);

const ServicesView = ({ onClose }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const C = servicesContent[lang] || servicesContent.en;

  return (
    <ViewShell title={S.services} onClose={onClose}>
      <div className="px-4 md:px-12 max-w-4xl md:max-w-6xl mx-auto pb-16 md:pb-24">
        <header className="pt-10 md:pt-16 pb-10 md:pb-14">
          <motion.span {...item(0)} className="block text-[10px] md:text-[14px] font-mono font-bold uppercase tracking-[0.3em] text-gray-600 mb-4">{S.services}</motion.span>
          <motion.h2 {...item(1)} className="font-serif italic text-3xl md:text-6xl text-gray-900 leading-tight max-w-[28ch]">{C.intro}</motion.h2>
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
          <span className="block text-[10px] md:text-[14px] font-mono font-bold uppercase tracking-[0.3em] text-gray-600 mb-6">01</span>
          <h3 className="font-serif italic text-2xl md:text-5xl text-gray-900 mb-8">{C.helpTitle}</h3>
          <div className="space-y-4">
            {C.help.map((x, i) => (
              <ScrollCard key={i} i={i} fallback={item(i, lang === "ar" ? 30 : -30)} className="group flex items-start gap-4 md:gap-6 bg-white border border-gray-200 px-5 md:px-10 py-5 md:py-8 transition-all duration-300 hover:border-gray-900 hover:shadow-[6px_6px_0_0_#FDE047] hover:-translate-y-0.5">
                <span className="font-serif italic text-2xl md:text-5xl text-gray-500 group-hover:text-yellow-400 transition-colors">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-gray-800 text-[15px] md:text-2xl leading-[1.75]">{x}</p>
              </ScrollCard>
            ))}
          </div>
        </motion.section>

        {/* Real value */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] md:text-[14px] font-mono font-bold uppercase tracking-[0.3em] text-gray-600 mb-6">02</span>
          <h3 className="font-serif italic text-2xl md:text-5xl text-gray-900 mb-8">{C.valueTitle}</h3>
          <div className="space-y-4">
            {C.value.map((x, i) => (
              <ScrollCard key={i} i={i} fallback={item(i)} className="flex items-start gap-4 md:gap-6 px-1">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 380, damping: 18, delay: Math.min(i, 6) * 0.09 + 0.2 }}
                  className="mt-1 flex items-center justify-center w-6 h-6 md:w-9 md:h-9 md:text-lg bg-yellow-300 text-gray-900 text-xs font-bold shrink-0"
                >✓</motion.span>
                <p className="text-gray-800 text-[15px] md:text-2xl leading-[1.75]">{x}</p>
              </ScrollCard>
            ))}
          </div>
        </motion.section>

        {/* How a project runs — the growth-steps visual */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] md:text-[14px] font-mono font-bold uppercase tracking-[0.3em] text-gray-600 mb-6">03</span>
          <h3 className="font-serif italic text-2xl md:text-5xl text-gray-900 mb-8">{C.phasesTitle}</h3>
          <div className="bg-white border border-gray-200 px-4 md:px-8 py-6 md:py-8 mb-6">
            <Diagram kind="growth" labels={C.phases} />
          </div>
          <p className="text-gray-700 text-sm md:text-xl">{C.packages}</p>
        </motion.section>

        {/* Why AI doesn't replace me */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] md:text-[14px] font-mono font-bold uppercase tracking-[0.3em] text-gray-600 mb-6">04</span>
          <h3 className="font-serif italic text-2xl md:text-5xl text-gray-900 mb-6">{C.aiTitle}</h3>
          <motion.p
            initial={{ backgroundSize: "0% 100%" }}
            whileInView={{ backgroundSize: "100% 100%" }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            style={{ backgroundImage: "linear-gradient(transparent 74%, rgba(253,224,71,0.55) 74%)", backgroundRepeat: "no-repeat", backgroundPosition: lang === "ar" ? "right" : "left" }}
            className="font-serif italic text-xl md:text-4xl text-gray-900 mb-5 inline-block"
          >{C.aiKey}</motion.p>
          <p className="text-gray-800 text-[15px] md:text-2xl leading-[1.9] max-w-[72ch]">{C.aiBody}</p>
        </motion.section>

        {/* What you get */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] md:text-[14px] font-mono font-bold uppercase tracking-[0.3em] text-gray-600 mb-6">05</span>
          <h3 className="font-serif italic text-2xl md:text-5xl text-gray-900 mb-8">{C.listTitle}</h3>
          <ReadingCards quote={false} icons={false} items={C.outcomes.map((o) => ({ q: o.title, a: o.text }))} />
          <ol className="hidden md:grid grid-cols-2 gap-5 list-none">
            {C.outcomes.map((o, i) => (
              <OutcomeCard key={o.title} o={o} i={i} />
            ))}
          </ol>
          <p className="mt-6 text-[15px] md:text-xl text-gray-700 border-s-2 border-yellow-300 ps-4">{C.outcomesNote}</p>
        </motion.section>

        {/* CTA */}
        <motion.section {...fade} className="py-12 md:py-16 border-t border-gray-900 text-center">
          <h3 className="font-serif italic text-3xl md:text-6xl text-gray-900 mb-3">{C.cta}</h3>
          <p className="text-gray-700 md:text-2xl mb-8">{C.ctaSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/963992397741"
              target="_blank"
              rel="noreferrer"
              dir="ltr"
              className="px-8 py-4 md:px-12 md:py-6 bg-gray-900 text-white text-[12px] md:text-[16px] font-mono font-bold uppercase tracking-[0.25em] border border-gray-900 hover:bg-yellow-300 hover:text-black hover:border-yellow-300 transition-colors"
            >
              WhatsApp +963 992397741
            </a>
            <a
              href="mailto:contact@asad-allah.com"
              dir="ltr"
              className="px-8 py-4 md:px-12 md:py-6 bg-transparent text-gray-900 text-[12px] md:text-[16px] font-mono font-bold uppercase tracking-[0.25em] border border-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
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
