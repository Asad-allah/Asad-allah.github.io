import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { ACTIONS, parseReply } from "./actions";

const ENDPOINT = import.meta.env.VITE_ASSISTANT_URL || "https://asad-assistant.hapepgaffar.workers.dev";
const MAX_CHARS = 2000;

const TEXT = {
  en: {
    title: "Ask about Assad Allah",
    sub: "Automated assistant. Answers only from his published work.",
    hello: "Hi, I am an automated assistant, not Assad Allah himself. Ask me about his work, services or background.",
    placeholder: "Type your question",
    send: "Send",
    close: "Close",
    busy: "The assistant is busy right now. Please try again in a minute, or email him at contact@asad-allah.com.",
    fail: "I could not answer just now. You can email contact@asad-allah.com.",
    note: "Your messages stay in this tab only.",
    source: "Source",
    prompts: ["What does he do?", "What are his main projects?", "How can I contact him?", "Does he have a CV?"],
  },
  ar: {
    title: "اسأل عن أسد الله",
    sub: "مساعد آلي. يجيب فقط من أعماله المنشورة.",
    hello: "أهلاً، أنا مساعد آلي ولست أسد الله نفسه. اسألني عن أعماله أو خدماته أو خبرته.",
    placeholder: "اكتب سؤالك",
    send: "إرسال",
    close: "إغلاق",
    busy: "المساعد مشغول الآن. جرّب بعد دقيقة، أو راسله على contact@asad-allah.com.",
    fail: "ما قدرت أجاوب هلق. فيك تراسله على contact@asad-allah.com.",
    note: "رسائلك تبقى في هذه الصفحة فقط.",
    source: "المصدر",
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
    const FALL = ["link_email", "link_whatsapp"];
    const EMAIL = "\n[[ACTIONS: " + FALL.join(",") + "]]";      // every failure still hands the visitor the contact buttons
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST", signal: ctl.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-8).map((m) => ({ role: m.role, content: m.content })), section: currentSection(), greeted: true }),
      });
      if (!res.ok || !res.body) { setLast((res.status === 429 || res.status === 503 ? tx.busy : tx.fail) + EMAIL); return; }
      const rd = res.body.getReader(), dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await rd.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setLast(acc); onPhase && onPhase("talking");
      }
      if (!acc.trim()) setLast(tx.busy + EMAIL);
      else if (!/\[\[/.test(acc) && /contact@asad-allah\.com|wa\.me/i.test(acc)) setLast(acc.replace(/\s*$/, "") + "\n[[ACTIONS: link_email,link_whatsapp]]");
      else if (!/\[\[ACTIONS/i.test(acc) && /\[\[SRC:\s*none/i.test(acc)) setLast(acc.replace(/\s*$/, "") + "\n[[ACTIONS: " + FALL.join(",") + "]]");
    } catch (e) {
      if (e.name !== "AbortError") setLast(tx.fail + EMAIL);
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
      className="fixed z-[65] bottom-0 inset-x-0 md:inset-x-auto md:bottom-[150px] md:end-6 md:w-[380px] max-h-[75vh] md:max-h-[70vh] flex flex-col bg-white text-[#111827] border border-[#111827] md:border-2 shadow-[0_-10px_30px_rgba(17,24,39,0.35)] md:shadow-[10px_10px_0_rgba(17,24,39,0.16),0_22px_48px_rgba(17,24,39,0.38)]"
      style={{ fontFamily: lang === "ar" ? '"IBM Plex Sans Arabic", sans-serif' : undefined }}
    >
      <div className="flex items-start justify-between gap-3 px-4 pt-4 pb-2">
        <div>
          <div className="font-mono font-bold text-sm tracking-widest uppercase leading-tight"><span className="bg-[#FDE047] px-1">{tx.title}</span></div>
          <div className="text-xs text-gray-500 mt-1">{tx.sub}</div>
        </div>
        <button type="button" onClick={onClose} aria-label={tx.close} className="p-2 -m-2 font-mono text-gray-500 hover:text-[#111827]">✕</button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2 min-h-[120px]" aria-live="polite">
        <Bubble who="assistant">{tx.hello}</Bubble>
        {msgs.map((m, i) => {
          if (m.role === "user") return <Bubble key={i} who="user">{m.content}</Bubble>;
          const r = parseReply(m.content);
          const acts = r.actions;
          return (
            <div key={i} className="space-y-1.5">
              <Bubble who="assistant">{r.text || "…"}</Bubble>
              {acts.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {acts.map((id) => (
                    <button key={id} type="button" onClick={() => ACTIONS[id].run()} className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider px-3 py-2 bg-[#111827] text-white hover:bg-[#1D4ED8]">
                      <span aria-hidden>{ACTIONS[id].icon}</span>{ACTIONS[id].label[lang === "ar" ? "ar" : "en"]}
                    </button>
                  ))}
                </div>
              )}
              {r.src && r.src !== "none" && <div className="font-mono text-[10px] uppercase tracking-wider text-gray-400 px-1">{tx.source}: {r.src}</div>}
            </div>
          );
        })}
        {showPrompts && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tx.prompts.map((p) => (
              <button key={p} type="button" onClick={() => ask(p)} className="font-mono text-xs uppercase tracking-wider px-3 py-1.5 border border-[#111827] hover:bg-[#111827] hover:text-white">{p}</button>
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
          className="flex-1 min-w-0 rounded-none border border-[#111827] px-3 py-2 text-base outline-none focus:bg-[#FDE047]/20"
        />
        <button type="submit" disabled={busy || !text.trim()} className="px-4 py-2 rounded-none bg-[#111827] text-[#FDE047] font-mono text-xs uppercase tracking-wider disabled:opacity-30">{tx.send}</button>
      </form>
      <div className="px-4 pb-3 font-mono text-[10px] uppercase tracking-wider text-gray-400">{tx.note}</div>
    </div>
  );
}

function Bubble({ who, children }) {
  const mine = who === "user";
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[88%] whitespace-pre-wrap break-words px-3 py-2 text-[15px] leading-snug ${mine ? "bg-[#111827] text-white" : "bg-white border border-gray-300"}`}>{children}</div>
    </div>
  );
}
