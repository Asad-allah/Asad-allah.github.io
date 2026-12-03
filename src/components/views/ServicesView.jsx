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

const ServicesView = ({ onClose }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const C = servicesContent[lang] || servicesContent.en;

  return (
    <ViewShell title={S.services} onClose={onClose}>
      <div className="px-4 md:px-12 max-w-4xl mx-auto pb-16 md:pb-24">
        <header className="pt-10 md:pt-16 pb-10 md:pb-14">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">{S.services}</span>
          <h2 className="font-serif italic text-3xl md:text-5xl text-gray-900 leading-tight max-w-[24ch]">{C.intro}</h2>
        </header>

        {/* How I can help */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">01</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-8">{C.helpTitle}</h3>
          <div className="space-y-4">
            {C.help.map((x, i) => (
              <div key={i} className="group flex items-start gap-4 md:gap-6 bg-white border border-gray-200 px-5 md:px-7 py-5 transition-all duration-300 hover:border-gray-900 hover:shadow-[6px_6px_0_0_#FDE047] hover:-translate-y-0.5">
                <span className="font-serif italic text-2xl md:text-3xl text-gray-300 group-hover:text-yellow-400 transition-colors">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-gray-700 text-[15px] md:text-[17px] leading-[1.8]">{x}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Real value */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">02</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-8">{C.valueTitle}</h3>
          <div className="space-y-4">
            {C.value.map((x, i) => (
              <div key={i} className="flex items-start gap-4 px-1">
                <span className="mt-1 flex items-center justify-center w-6 h-6 bg-yellow-300 text-gray-900 text-xs font-bold shrink-0">✓</span>
                <p className="text-gray-700 text-[15px] md:text-[17px] leading-[1.8]">{x}</p>
              </div>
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
          <p className="font-serif italic text-xl md:text-2xl text-gray-900 mb-5 [background:linear-gradient(transparent_74%,rgba(253,224,71,0.55)_74%)] inline-block">{C.aiKey}</p>
          <p className="text-gray-700 text-[15px] md:text-[17px] leading-[1.9] max-w-[62ch]">{C.aiBody}</p>
        </motion.section>

        {/* What you get */}
        <motion.section {...fade} className="py-10 md:py-14 border-t border-gray-200">
          <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">05</span>
          <h3 className="font-serif italic text-2xl md:text-4xl text-gray-900 mb-8">{C.listTitle}</h3>
          <div className="flex flex-wrap gap-2.5">
            {C.list.map((x) => (
              <span key={x} className="text-[12px] md:text-[13px] font-mono px-4 py-2 bg-white border border-gray-200 text-gray-700 hover:border-gray-900 hover:text-gray-900 transition-colors">
                {x}
              </span>
            ))}
          </div>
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
              WhatsApp 0992397741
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
