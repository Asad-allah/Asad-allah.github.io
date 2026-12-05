import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";
import { trust } from "@/data/innerContent";
import MaskTitle from "@/components/ui/MaskTitle";
import Slide from "@/components/ui/Slide";
import ScrollCard from "@/components/ui/ScrollCard";
import BuilderScene from "./BuilderScene";
import { builderScenes } from "@/data/builderScenes";

const Trust = () => {
  const { lang } = useLang();
  const C = trust[lang] || trust.en;

  return (
    <Slide id="trust" fade={false} className="px-6 md:px-12 py-16 md:py-28">
      <div className="max-w-5xl md:max-w-6xl lg:max-w-7xl 2xl:max-w-[1500px] mx-auto">
        <span className="block text-[10px] md:text-[13px] font-mono font-bold uppercase tracking-[0.3em] text-gray-500 mb-6">{C.label}</span>
        <MaskTitle className="font-serif italic text-3xl md:text-6xl text-gray-900 mb-10 md:mb-14">{C.title}</MaskTitle>
        <div className="mb-12 md:mb-16">
          <BuilderScene src={builderScenes.trust.src} under={builderScenes.trust.under} line={builderScenes.trust.line} />
        </div>
        <div className="space-y-5 md:space-y-0 md:grid md:grid-cols-3 md:gap-6 lg:gap-8">
          {C.items.map((x, i) => (
            <ScrollCard
              key={i}
              i={i}
              fallback={{ initial: { opacity: 0, x: -16 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" }, transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" } }}
              className="flex items-start gap-4 md:flex-col md:gap-8 md:bg-white md:border md:border-gray-900 md:p-8 lg:p-10 md:shadow-[8px_8px_0_0_#FDE047]"
            >
              <span className="mt-0.5 flex items-center justify-center w-7 h-7 md:w-14 md:h-14 md:text-3xl bg-yellow-300 text-gray-900 text-sm font-bold shrink-0 shadow-[3px_3px_0_0_#111827]">✓</span>
              <p className="text-gray-800 text-lg md:text-2xl lg:text-3xl font-medium leading-[1.6]">{x}</p>
            </ScrollCard>
          ))}
        </div>
      </div>
    </Slide>
  );
};

export default Trust;
