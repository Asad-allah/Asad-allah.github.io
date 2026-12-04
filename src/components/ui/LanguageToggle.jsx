import { useLang } from "@/i18n/LanguageContext";

// Quiet one-tap pill switch. Light grey track, white slider, grey letters, no border, no yellow.
// Tapping anywhere on it flips the language. Top of the page only (scrolls away with it).
const LanguageToggle = () => {
  const { lang, toggleLang, t } = useLang();
  const ar = lang === "ar";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={ar}
      aria-label={t("ui.toggleLabel")}
      onClick={toggleLang}
      dir="ltr"
      className="lang-toggle absolute top-2 md:top-4 z-[70] p-2 select-none"
      style={ar ? { left: "0.5rem" } : { right: "0.5rem" }}
    >
      <span className="relative flex w-[56px] h-[24px] rounded-full bg-[#EFF0F2]">
        <span
          className="absolute top-[2px] bottom-[2px] left-[2px] w-[26px] rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-transform duration-200 ease-out"
          style={{ transform: ar ? "translateX(26px)" : "translateX(0)" }}
        />
        <span className="relative z-10 flex-1 flex items-center justify-center font-mono font-bold text-[10px] tracking-wider leading-none transition-colors" style={{ color: ar ? "#B4B8BF" : "#6B7280" }}>EN</span>
        <span lang="ar" className="relative z-10 flex-1 flex items-center justify-center font-bold text-[13px] leading-none transition-colors" style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif', color: ar ? "#6B7280" : "#B4B8BF" }}>ع</span>
      </span>
    </button>
  );
};

export default LanguageToggle;
