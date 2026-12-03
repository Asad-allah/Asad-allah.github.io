import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { situations } from "@/data/innerContent";
import BuilderScene from "./BuilderScene";
import { builderScenes } from "@/data/builderScenes";

// The value statement + "how I help, by where you stand". Few words, generous air.
const Situations = () => {
  const { lang } = useLang();
  const C = situations[lang] || situations.en;

  return (
    <section id="situations" className="px-6 md:px-12 py-16 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-5xl mx-auto">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-8 md:mb-12"
        >
          {C.label}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-gray-900 leading-[1.25] max-w-[26ch] mb-14 md:mb-24"
        >
          {C.statement}
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-gray-900 mb-8 md:mb-10 border-b border-gray-900 pb-3"
        >
          {C.title}
        </motion.h3>

        <div className="mb-14 md:mb-24">
          <BuilderScene src={builderScenes.understand.src} line={builderScenes.understand.line} />
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {C.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: "easeOut" }}
              className="group bg-white border border-gray-200 p-6 md:p-8 transition-all duration-300 hover:border-gray-900 hover:shadow-[8px_8px_0_0_#FDE047] hover:-translate-y-1"
            >
              <span className="block font-serif italic text-2xl text-gray-300 group-hover:text-yellow-400 transition-colors mb-4">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-serif italic text-lg md:text-xl text-gray-900 leading-snug mb-3">«{item.q}»</p>
              <p className="text-gray-600 text-[15px] leading-[1.8]">{item.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Situations;
