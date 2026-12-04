import { useCallback } from "react";
import { useLang } from "./LanguageContext";
import en from "./en";
import ar from "./ar";
import { arReady } from "./ready";

// In English (or while a section is not translated yet) this renders its children untouched,
// adding no element, class or attribute. In Arabic it wraps a ready section in an RTL scope.
const Localized = ({ section, children }) => {
  const { lang } = useLang();
  if (lang !== "ar" || !arReady[section]) return children;
  return (
    <div lang="ar" dir="rtl" className="ar-scope contents">
      {children}
    </div>
  );
};

export default Localized;

const get = (dict, key) => key.split(".").reduce((n, k) => (n == null ? undefined : n[k]), dict);

// Text lookup for one section. Gives Arabic only when the page is in Arabic AND the section is ready,
// otherwise the original English. Arabic replaces the English in place, the two are never shown together.
// eslint-disable-next-line react-refresh/only-export-components
export function useT(section) {
  const { lang } = useLang();
  const active = lang === "ar" && !!arReady[section];
  const t = useCallback((key) => (active ? get(ar, key) ?? get(en, key) : get(en, key)) ?? key, [active]);
  return { t, isAr: active };
}
