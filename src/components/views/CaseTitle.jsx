import { useLang } from "@/i18n/LanguageContext";

// "Name — description". In Arabic the dash sits between a Latin name and Arabic text, which
// the bidi algorithm scrambles at line breaks (stray leading dash). So in Arabic the name is
// its own isolated line and the description follows without the dash.
const CaseTitle = ({ title }) => {
  const { lang } = useLang();
  const parts = title.split(/\s+[—–]\s+/);
  if (lang !== "ar" || parts.length < 2) return <>{title}</>;
  return (
    <>
      <bdi dir="ltr" className="block text-[0.62em] not-italic font-mono font-bold uppercase tracking-[0.12em] text-gray-500 mb-2">{parts[0]}</bdi>
      <bdi>{parts.slice(1).join(" — ")}</bdi>
    </>
  );
};

export default CaseTitle;
