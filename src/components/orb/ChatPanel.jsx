import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";

const ENDPOINT = import.meta.env.VITE_ASSISTANT_URL || "https://asad-assistant.hapepgaffar.workers.dev";
const MAX_CHARS = 600;

const TEXT = {
  en: {
    title: "Ask about Assad Allah",
    sub: "Automated assistant. Answers only from his published work.",
    hello: "Hi, I am an automated assistant, not Assad Allah himself. Ask me about his work, services or background.",
    placeholder: "Type your question",
    send: "Send",
    close: "Close",
    busy: "Too many questions right now. Please try again in a moment.",
    fail: "I could not answer just now. You can email contact@asad-allah.com.",
    note: "Your messages stay in this tab only.",
    prompts: ["What does he do?", "What are his main projects?", "How can I contact him?", "Does he have a CV?"],
  },
  ar: {
    title: "اسأل عن أسد الله",
    sub: "مساعد آلي. يجيب فقط من أعماله المنشورة.",
    hello: "أهلاً، أنا مساعد آلي ولست أسد الله نفسه. اسألني عن أعماله أو خدماته أو خبرته.",
    placeholder: "اكتب سؤالك",
    send: "إرسال",
    close: "إغلاق",
    busy: "عدد الأسئلة كبير الآن. جرّب بعد قليل.",
    fail: "ما قدرت أجاوب هلق. فيك تراسله على contact@asad-allah.com.",
    note: "رسائلك تبقى في هذه الصفحة فقط.",
    prompts: ["شو بيشتغل؟", "شو أهم مشاريعه؟", "كيف أتواصل معه؟", "عنده سيرة ذاتية؟"],
  },
};

// Which part of the page the visitor is looking at, in the names the Worker knows.
const MAP = { intro: "hero", work: "work", "case-studies": "case-studies", analysis: "services", experience: "about", education: "about", skills: "about", contact: "contact", ending: "contact" };
export function currentSection() {
  const mid = window.innerHeight / 2;
  for (const [id, name] of Object.entries(MAP)) {
    const el = document.getElementById(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.top <= mid && r.bottom >= mid) return name;
  }
  return "other";
}

export default function ChatPanel({ onClose, onPhase }) {
  const { lang } = useLang();
  const tx = TEXT[lang === "ar" ? "ar" : "en"];
  const dir = lang === "ar" ? "rtl" : "ltr";
  const [msgs, setMsgs] = useState([]);              // lives only in this component, gone on reload
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  const abort = useRef(null);

  useEffect(() => { end.current && end.current.scrollIntoView({ block: "end" }); }, [msgs]);
  useEffect(() => () => { abort.current && abort.current.abort(); onPhase && onPhase(null); }, []); // eslint-disable-line

  const ask = async (q) => {
    q = q.trim().slice(0, MAX_CHARS);
    if (!q || busy) return;
    const history = [...msgs, { role: "user", content: q }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setText(""); setBusy(true); onPhase && onPhase("thinking");
    const ctl = new AbortController(); abort.current = ctl;
    const setLast = (c) => setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content: c }]);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST", signal: ctl.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-8), section: currentSection() }),
      });
      if (!res.ok || !res.body) { setLast(res.status === 429 ? tx.busy : tx.fail); return; }
      const rd = res.body.getReader(), dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await rd.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setLast(acc); onPhase && onPhase("talking");
      }
      if (!acc.trim()) setLast(tx.fail);
    } catch (e) {
      if (e.name !== "AbortError") setLast(tx.fail);
    } finally {
      setBusy(false); onPhase && onPhase(null);
    }
  };

  const showPrompts = msgs.length === 0;
  return (
    <div
      dir={dir}
      role="dialog"
      aria-label={tx.title}
      className="fixed z-[65] bottom-0 inset-x-0 md:inset-x-auto md:bottom-[150px] md:end-6 md:w-[380px] max-h-[75vh] md:max-h-[70vh] flex flex-col bg-white text-[#111827] rounded-t-2xl md:rounded-2xl shadow-2xl border border-gray-200"
      style={{ fontFamily: lang === "ar" ? '"IBM Plex Sans Arabic", sans-serif' : undefined }}
    >
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-2">
        <div>
          <div className="font-bold text-base leading-tight">{tx.title}</div>
          <div className="text-xs text-gray-500 mt-0.5">{tx.sub}</div>
        </div>
        <button type="button" onClick={onClose} aria-label={tx.close} className="p-2 -m-2 text-gray-500 hover:text-[#111827]">✕</button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2 min-h-[120px]" aria-live="polite">
        <Bubble who="assistant">{tx.hello}</Bubble>
        {msgs.map((m, i) => (
          <Bubble key={i} who={m.role}>{m.content || "…"}</Bubble>
        ))}
        {showPrompts && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tx.prompts.map((p) => (
              <button key={p} type="button" onClick={() => ask(p)} className="text-sm px-3 py-1.5 rounded-full border border-gray-300 hover:border-[#1D4ED8] hover:text-[#1D4ED8]">{p}</button>
            ))}
          </div>
        )}
        <div ref={end} />
      </div>
      <form onSubmit={(e) => { e.preventDefault(); ask(text); }} className="flex gap-2 px-4 pt-2 pb-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => !busy && onPhase && onPhase("listening")}
          onBlur={() => !busy && onPhase && onPhase(null)}
          maxLength={MAX_CHARS}
          placeholder={tx.placeholder}
          className="flex-1 min-w-0 rounded-xl border border-gray-300 px-3 py-2 text-base outline-none focus:border-[#1D4ED8]"
        />
        <button type="submit" disabled={busy || !text.trim()} className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white font-medium disabled:opacity-40">{tx.send}</button>
      </form>
      <div className="px-4 pb-3 text-[11px] text-gray-400">{tx.note}</div>
    </div>
  );
}

function Bubble({ who, children }) {
  const mine = who === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-[15px] leading-snug ${mine ? "bg-[#1D4ED8] text-white" : "bg-gray-100"}`}>{children}</div>
    </div>
  );
}
