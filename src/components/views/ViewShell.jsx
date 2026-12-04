import { useLang } from "@/i18n/LanguageContext";
import { shell } from "@/data/innerContent";

// Full-page inner view: sticky top bar with a back button, content below.
// Rendered in the normal document flow (window scroll), so every scroll animation keeps working.
const ViewShell = ({ title, onClose, children }) => {
  const { lang } = useLang();
  const S = shell[lang] || shell.en;
  const isAr = lang === "ar";
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div dir={isAr ? "rtl" : "ltr"} className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur border-b border-gray-200 py-3 flex items-center justify-between gap-4 px-4 md:px-12"
        style={isAr ? { paddingLeft: "84px" } : { paddingRight: "84px" }}>
        <button
          type="button"
          onClick={onClose}
          className="group inline-flex items-center gap-2 text-[13px] md:text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-gray-900 border border-gray-900 px-4 py-2 hover:bg-yellow-300 transition-colors"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1">{isAr ? "→" : "←"}</span>
          {S.back}
        </button>
        <span className="hidden md:block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400">{title}</span>
      </div>
      {children}
    </div>
  );
};

export default ViewShell;
