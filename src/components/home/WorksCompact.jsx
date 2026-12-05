import { motion as Motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { shell, workHome } from "@/data/innerContent";
import { caseFilesEn } from "@/data/caseFilesEn";
import { caseFilesAr } from "@/data/caseFilesAr";
import MaskTitle from "@/components/ui/MaskTitle";
import Slide from "@/components/ui/Slide";
import BuilderScene from "./BuilderScene";
import WorksPinned from "./WorksPinned";
import { builderScenes } from "@/data/builderScenes";

// Compact selected work: real product visuals, two lines each, click-through to the case file.
const PRODUCT_IDS = ["vocabmaster", "sheikh", "backup-pos", "neonradar", "clinics"];
const CLIENT_IDS = ["governorate", "wafa", "bayvero"];

const WorksCompact = ({ onOpenCase, onOpenAllCases }) => {
  const { lang } = useLang();
  const C = workHome[lang] || workHome.en;
  const S = shell[lang] || shell.en;
  const isAr = lang === "ar";
  const cases = isAr ? caseFilesAr : caseFilesEn;
  const byId = (id) => cases.find((c) => c.id === id);

  return (
    <>
    <Slide id="work" className="py-16 md:pt-28 md:pb-0">
      <div className="max-w-6xl lg:max-w-7xl 2xl:max-w-[1500px] mx-auto px-6 md:px-12">
        <span className="block text-[10px] md:text-[13px] font-mono font-bold uppercase tracking-[0.3em] text-gray-500 mb-6">{C.label}</span>
        <MaskTitle className="font-serif italic text-3xl md:text-6xl text-gray-900 mb-4 md:mb-6">{C.title}</MaskTitle>
        <p className="text-gray-600 text-sm md:text-2xl leading-[1.6] mb-10 md:mb-14">{C.intro}</p>

        <div className="mb-14 md:mb-20">
          <BuilderScene src={builderScenes.build.src} under={builderScenes.build.under} line={builderScenes.build.line} flip />
        </div>

      </div>

      {/* My products — pinned scroll sequence on desktop (the previous site's fixed-scroll feel) */}
      <WorksPinned productIds={PRODUCT_IDS} onOpenCase={onOpenCase} />

      <div className="max-w-6xl lg:max-w-7xl 2xl:max-w-[1500px] mx-auto px-6 md:px-12">
        {/* My products — sticky stacking cards on phones: each card slides over the previous as you scroll */}
        <h3 className="md:hidden text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-gray-900 border-b border-gray-900 pb-3 mb-8">{C.productsTitle}</h3>
        <div className="md:hidden pb-[4svh]">
          {PRODUCT_IDS.map((id, i) => {
            const c = byId(id);
            if (!c) return null;
            return (
              <div
                key={id}
                className="stack-item mb-10"
                style={{ top: "72px", zIndex: i + 1 }}
              >
              <button
                type="button"
                onClick={() => onOpenCase(id)}
                className="group relative w-full text-start bg-white border border-gray-200 shadow-[0_-10px_24px_rgba(17,24,39,0.10)] transition-all duration-300 hover:border-gray-900 overflow-hidden"
              >
                <span className="absolute top-3 end-3 z-10 text-[9px] font-mono font-bold tracking-[0.2em] text-gray-400 bg-white/85 backdrop-blur-sm px-2 py-1 border border-gray-100">
                  {String(i + 1).padStart(2, "0")} / {String(PRODUCT_IDS.length).padStart(2, "0")}
                </span>
                {c.image && (
                  <div className="border-b border-gray-200 overflow-hidden">
                    <img
                      src={`${import.meta.env.BASE_URL}${c.image}`}
                      alt={c.title}
                      className={`w-full h-40 object-cover ${id === "sheikh" ? "object-center" : "object-top"} transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  </div>
                )}
                <div className="p-4 md:p-5">
                  <span className="block text-[9px] font-mono font-bold uppercase tracking-[0.25em] text-gray-400 mb-2">
                    {S.caseFile} {c.no} · {c.status}
                  </span>
                  <span className="block font-serif italic text-lg md:text-xl text-gray-900 leading-snug mb-2">{c.title.split("—")[0].trim()}</span>
                  <span className="block text-gray-600 text-[13px] leading-[1.7] line-clamp-2 mb-3">{c.summary}</span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-900 border-b-2 border-yellow-300 pb-0.5 group-hover:border-gray-900 transition-colors">
                    {S.readCta}
                    <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                  </span>
                </div>
              </button>
              </div>
            );
          })}
        </div>

      </div>
    </Slide>

    <Slide id="clients" className="pt-4 pb-16 md:pt-6 md:pb-14">
      <div className="max-w-6xl md:max-w-4xl lg:max-w-5xl mx-auto px-6 md:px-10">
        {/* Client work — typographic rows, no invented imagery */}
        <Motion.h3 initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.6, delay: 0, ease: [0.22, 1, 0.36, 1] }} className="text-[11px] md:text-[15px] font-mono font-bold uppercase tracking-[0.3em] text-gray-900 border-b border-gray-900 pb-3 md:pb-4 mb-2">{C.clientsTitle}</Motion.h3>
        <div className="divide-y divide-gray-200 border-b border-gray-200 mb-10 md:mb-14">
          {CLIENT_IDS.map((id, ci) => {
            const c = byId(id);
            if (!c) return null;
            return (
              <Motion.button
                key={id}
                type="button"
                onClick={() => onOpenCase(id)}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.6, delay: 0.12 * (ci + 1), ease: [0.22, 1, 0.36, 1] }}
                className="group w-full text-start flex items-center gap-4 md:gap-8 py-5 md:py-5 px-2 md:px-4 transition-colors hover:bg-white"
              >
                <span className="font-serif italic text-2xl md:text-4xl text-gray-500 group-hover:text-yellow-400 transition-colors shrink-0">{c.no}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif italic text-lg md:text-2xl text-gray-900 leading-snug md:leading-tight md:whitespace-normal truncate">{c.title}</span>
                  <span className="block text-gray-800 text-[13px] md:text-lg font-medium mt-1 md:mt-2 truncate">
                    <span className="[background:linear-gradient(transparent_74%,rgba(253,224,71,0.55)_74%)]">{c.highlight}</span>
                  </span>
                </span>
                <ArrowUpRight size={20} className="shrink-0 md:w-6 md:h-6 text-gray-500 transition-all group-hover:text-gray-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
              </Motion.button>
            );
          })}
        </div>

        <Motion.button
          type="button"
          onClick={onOpenAllCases}
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="group inline-flex items-center gap-3 px-8 py-4 md:px-8 md:py-4 bg-gray-900 text-white text-[12px] md:text-[13px] font-mono font-bold uppercase tracking-[0.25em] border border-gray-900 hover:bg-yellow-300 hover:text-black hover:border-yellow-300 transition-colors"
        >
          {C.allCases}
          <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{isAr ? "←" : "→"}</span>
        </Motion.button>
      </div>
    </Slide>
    </>
  );
};

export default WorksCompact;
