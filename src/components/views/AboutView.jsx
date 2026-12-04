import { useLang } from "@/i18n/LanguageContext";
import { shell } from "@/data/innerContent";
import Localized from "@/i18n/Localized";
import ViewShell from "./ViewShell";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Education from "@/components/Education";
import SkillsMatrix from "@/components/SkillsMatrix";
import BusinessAnalysis from "@/components/BusinessAnalysis";

// The four detailed sections stacked one under another, in the original portfolio's order,
// each keeping the scroll effects of its original component.
const AboutView = ({ onClose }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  return (
    <ViewShell title={S.about} onClose={onClose}>
      <Localized section="experience"><ExperienceTimeline /></Localized>
      <Localized section="education"><Education /></Localized>
      <Localized section="skills"><SkillsMatrix /></Localized>
      <Localized section="blueprint"><BusinessAnalysis /></Localized>
    </ViewShell>
  );
};

export default AboutView;
