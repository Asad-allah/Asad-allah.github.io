import { useLang } from "@/i18n/LanguageContext";

// Quiet one-tap pill switch. Light grey track, white slider, grey letters, no border, no yellow.
// Tapping anywhere on it flips the language. Top of the page only (scrolls away with it).
const LanguageToggle = () => {
  const { lang, toggleLang, t } = useLang();
  const ar = lang === "ar";

  return (
    <>
    <button
      type="button"
      role="switch"
      aria-checked={ar}
      aria-label={t("ui.toggleLabel")}
      onClick={toggleLang}
      dir="ltr"
      className="lang-toggle md:hidden absolute top-2 z-[70] p-2 select-none"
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
      <div
        dir="ltr"
        role="group"
        aria-label={t("ui.toggleLabel")}
        className="lang-toggle-desk hidden md:flex absolute top-[10px] z-[70] items-stretch h-[36px] border-2 border-gray-900 bg-[#FAFAFA] select-none"
        style={ar ? { left: "1.5rem" } : { right: "1.5rem" }}
      >
        {[["en", "EN"], ["ar", "ع"]].map(([k, label], i) => {
          const on = lang === k;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={on}
              lang={k}
              onClick={() => { if (!on) toggleLang(); }}
              className={`px-4 min-w-[48px] flex items-center justify-center leading-none transition-colors ${i === 1 ? "border-l-2 border-gray-900" : ""} ${on ? "bg-gray-900 text-yellow-300" : "text-gray-800 hover:bg-yellow-200"} ${k === "en" ? "font-mono font-extrabold text-[15px] tracking-[0.2em]" : "font-black text-[20px]"}`}
              style={k === "ar" ? { fontFamily: '"IBM Plex Sans Arabic", sans-serif' } : undefined}
            >
              {label}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default LanguageToggle;
