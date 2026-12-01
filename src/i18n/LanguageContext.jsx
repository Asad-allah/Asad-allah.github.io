import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "./en";
import ar from "./ar";

const dictionaries = { en, ar };
const STORAGE_KEY = "lang";

const LanguageContext = createContext({
  lang: "en",
  dir: "ltr",
  setLang: () => {},
  toggleLang: () => {},
  t: (key) => key,
});

// Order: ?lang= in the URL (so a link can open in Arabic), then the saved choice, then English.
function readInitialLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    /* storage can be blocked, fall through to English */
  }
  return "en";
}

// Looks up "section.key" in the active dictionary, falls back to English, then to the key itself.
function lookup(dict, key) {
  return key.split(".").reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang);
  const dir = lang === "ar" ? "rtl" : "ltr";

  const setLang = useCallback((next) => {
    if (next !== "ar" && next !== "en") return;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleLang = useCallback(() => setLang(lang === "ar" ? "en" : "ar"), [lang, setLang]);

  // <html lang> and <html dir> are never touched: the page stays exactly as the English site.
  // Arabic styling, fonts and direction apply only inside <Localized> wrappers of sections
  // whose translation has been approved and is switched on in ready.js.
  useEffect(() => {
    document.documentElement.dataset.siteLang = lang;
  }, [lang]);

  const t = useCallback(
    (key) => {
      const value = lookup(dictionaries[lang], key);
      if (typeof value === "string" || Array.isArray(value)) return value;
      const fallback = lookup(dictionaries.en, key);
      return fallback ?? key;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, dir, setLang, toggleLang, t }), [lang, dir, setLang, toggleLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  return useContext(LanguageContext);
}
