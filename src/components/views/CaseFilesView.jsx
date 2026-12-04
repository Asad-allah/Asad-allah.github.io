import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { shell } from "@/data/innerContent";
import { caseFilesEn } from "@/data/caseFilesEn";
import { caseFilesAr } from "@/data/caseFilesAr";
import ViewShell from "./ViewShell";
import CaseFileReader from "./CaseFileReader";

// All case files behind one click-through view. Tabs pick the file; the reader renders it.
const CaseFilesView = ({ initialId, onClose }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const cases = lang === "ar" ? caseFilesAr : caseFilesEn;
  const [activeId, setActiveId] = useState(initialId || cases[0].id);
  const active = cases.find((c) => c.id === activeId) || cases[0];

  useEffect(() => {
    if (initialId) setActiveId(initialId);
  }, [initialId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeId]);

  return (
    <ViewShell title={S.caseFiles} onClose={onClose}>
      <div className="px-4 md:px-12 pt-8 md:pt-12 max-w-6xl mx-auto">
        <p className="text-gray-500 text-sm md:text-base mb-6 md:mb-8">{S.caseFilesIntro}</p>

        {/* Case tabs: horizontal chips on mobile, numbered rail on desktop */}
        <div className="md:grid md:grid-cols-[260px_minmax(0,1fr)] md:gap-10">
          <div className="md:border-e md:border-gray-200 md:pe-6 mb-8 md:mb-0">
            <div className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-2 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:sticky md:top-24">
              {cases.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveId(c.id)}
                  className={`shrink-0 md:shrink text-start flex items-baseline gap-3 px-3 py-2.5 border text-[13px] md:text-[11px] font-mono uppercase tracking-widest transition-all duration-200 ${
                    activeId === c.id
                      ? "bg-gray-900 text-white border-gray-900 md:translate-x-1 rtl:md:-translate-x-1 shadow-[4px_4px_0_0_#FDE047]"
                      : "text-gray-500 border-gray-200 hover:border-gray-900 hover:text-gray-900 bg-white"
                  }`}
                >
                  <span className={activeId === c.id ? "text-yellow-300" : "text-gray-300"}>{c.no}</span>
                  <span className="truncate md:whitespace-normal md:leading-snug">{c.title.split("—")[0].trim()}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0 bg-white border border-gray-200 shadow-[10px_10px_0_0_rgba(17,24,39,0.06)]">
            <CaseFileReader key={active.id} c={active} />
          </div>
        </div>
      </div>
    </ViewShell>
  );
};

export default CaseFilesView;
