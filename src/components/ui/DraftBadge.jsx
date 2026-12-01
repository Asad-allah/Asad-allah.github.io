import { useLang } from "@/i18n/LanguageContext";

// Preview builds only (VITE_PREVIEW=1): marks the Arabic text as a draft waiting for review.
// Not rendered in English and not rendered in a production build.
const DraftBadge = () => {
  const { lang } = useLang();
  if (!import.meta.env.VITE_PREVIEW || lang !== "ar") return null;
  return (
    <div
      lang="ar"
      dir="rtl"
      className="fixed bottom-3 z-[70] border border-black bg-yellow-400 px-3 py-2 text-sm font-bold text-black"
      style={{ insetInlineStart: "0.75rem", fontFamily: '"IBM Plex Sans Arabic", sans-serif' }}
    >
      مسودة للمراجعة
    </div>
  );
};

export default DraftBadge;
