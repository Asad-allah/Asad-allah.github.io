import { useState } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { shell } from "@/data/innerContent";
import Localized from "@/i18n/Localized";
import ViewShell from "./ViewShell";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Education from "@/components/Education";
import SkillsMatrix from "@/components/SkillsMatrix";
import BusinessAnalysis from "@/components/BusinessAnalysis";

// The four detailed sections, kept complete — each behind its own tab.
const TABS = [
  { id: "journey", section: "experience", Component: ExperienceTimeline },
  { id: "education", section: "education", Component: Education },
  { id: "skills", section: "skills", Component: SkillsMatrix },
  { id: "blueprint", section: "blueprint", Component: BusinessAnalysis },
];

const AboutView = ({ onClose }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const [tab, setTab] = useState("journey");
  const activeTab = TABS.find((t) => t.id === tab);

  return (
    <ViewShell title={S.about} onClose={onClose}>
      <div className="sticky top-[53px] z-30 bg-[#FAFAFA]/95 backdrop-blur border-b border-gray-200 px-4 md:px-12">
        <div className="flex gap-1.5 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                window.scrollTo({ top: 0, behavior: "instant" });
              }}
              className={`shrink-0 px-4 py-2 text-[11px] font-mono font-bold uppercase tracking-[0.25em] border transition-all duration-200 ${
                tab === t.id
                  ? "bg-gray-900 text-white border-gray-900 shadow-[4px_4px_0_0_#FDE047]"
                  : "text-gray-500 border-gray-200 hover:border-gray-900 hover:text-gray-900 bg-white"
              }`}
            >
              {S.tabs[t.id]}
            </button>
          ))}
        </div>
      </div>

      <Localized section={activeTab.section}>
        <activeTab.Component />
      </Localized>
    </ViewShell>
  );
};

export default AboutView;
