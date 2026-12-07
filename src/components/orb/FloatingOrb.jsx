import { useEffect, useRef, useState } from "react";
import { motion as Motion, useMotionValue, useSpring } from "framer-motion";
import { GlowOrb } from "./GlowOrb";
import ChatPanel from "./ChatPanel";
import { useLang } from "@/i18n/LanguageContext";

const STATES = [
  { id: null, label: "Idle" },
  { id: "thinking", label: "Thinking" },
  { id: "listening", label: "Listening" },
  { id: "talking", label: "Talking" },
];

/**
 * Preview-only floating AI orb (opt-in via ?orb=1). No chat yet.
 * It looks toward the pointer or finger, trails the cursor around the page,
 * wakes up on hover, flashes and "talks" briefly on tap, and rests in the
 * bottom-right corner when nothing is happening. A small panel forces states.
 */
export default function FloatingOrb() {
  const initial = new URLSearchParams(window.location.search).get("orb");
  const forced = STATES.find((s) => s.id && s.id === initial);
  const [forceState, setForceState] = useState(forced ? forced.id : null);
  const [hover, setHover] = useState(false);
  const [burst, setBurst] = useState(false);
  const { lang } = useLang();
  const rtl = lang === "ar";
  const rtlRef = useRef(rtl);
  rtlRef.current = rtl;
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState(null);
  const openRef = useRef(false);
  const input = useRef({ lookX: 0, lookY: 0, tap: 0 });
  const box = useRef(null);
  const size = useRef(100);
  const home = useRef({ x: 0, y: 0 });
  const lastMove = useRef(0);
  const target = useRef(null);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 45, damping: 16 });
  const sy = useSpring(y, { stiffness: 45, damping: 16 });

  useEffect(() => {
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const place = (px, py) => {
      const s = size.current;
      x.set(clamp(px - s / 2, 4, window.innerWidth - s - 4));
      y.set(clamp(py - s / 2, 4, window.innerHeight - s - 4));
    };
    const setHome = () => {
      size.current = window.innerWidth < 768 ? 100 : 120;
      home.current = { x: rtlRef.current ? size.current / 2 + 8 : window.innerWidth - size.current / 2 - 8, y: window.innerHeight - size.current / 2 - 8 };
      if (!target.current) place(home.current.x, home.current.y);
    };
    setHome();
    const look = (cx, cy) => {
      const r = box.current && box.current.getBoundingClientRect();
      if (!r) return;
      const dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
      const m = Math.max(1, Math.hypot(dx, dy) / 140);
      input.current.lookX = Math.max(-1, Math.min(1, dx / 140 / Math.max(1, m)));
      input.current.lookY = Math.max(-1, Math.min(1, -dy / 140 / Math.max(1, m)));
    };
    const onMove = (e) => {
      if (openRef.current) return;
      lastMove.current = Date.now();
      look(e.clientX, e.clientY);
      if (e.pointerType === "mouse") {
        target.current = { x: e.clientX + 70, y: e.clientY + 70 };       // trails the cursor, never under it
        place(target.current.x, target.current.y);
      }
    };
    const onDown = (e) => {
      if (openRef.current) return;
      lastMove.current = Date.now();
      look(e.clientX, e.clientY);
      if (e.pointerType !== "mouse") {                                   // finger: glide next to the touch
        target.current = { x: e.clientX, y: e.clientY - 90 };
        place(target.current.x, target.current.y);
      }
    };
    const idle = setInterval(() => {
      if (target.current && Date.now() - lastMove.current > 4000) {       // rest in the corner, look at the page
        target.current = null;
        place(home.current.x, home.current.y);
        input.current.lookX = -0.4; input.current.lookY = 0.3;
      }
    }, 800);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", setHome);
    return () => {
      clearInterval(idle);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", setHome);
    };
  }, [x, y, rtl]);

  const onTap = () => {
    input.current.tap = 1;
    setBurst(true);
    setTimeout(() => setBurst(false), 900);
    toggle(!open);
  };
  const toggle = (v) => {
    openRef.current = v;
    setOpen(v);
    if (v) {                                    // park in the corner while chatting
      target.current = null;
      const s = size.current;
      x.set(rtlRef.current ? 8 : window.innerWidth - s - 8);
      y.set(window.innerHeight - s - 8);
      input.current.lookX = -0.4; input.current.lookY = 0.3;
    }
  };

  const state = forceState || phase || (burst ? "talking" : hover ? "listening" : null);

  return (
    <>
      <Motion.div
        ref={box}
        role="button"
        aria-label="Open assistant chat"
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onClick={onTap}
        style={{ x: sx, y: sy, touchAction: "manipulation" }}
        className="fixed top-0 left-0 z-[60] cursor-pointer w-[100px] h-[100px] md:w-[120px] md:h-[120px]"
      >
        <GlowOrb agentState={state} input={input} />
      </Motion.div>
      {open && <ChatPanel onClose={() => toggle(false)} onPhase={setPhase} />}
      {typeof window !== "undefined" && new URLSearchParams(window.location.search).has("orbdebug") && <div
        dir="ltr"
        className={`fixed bottom-2 md:bottom-6 z-[60] ${rtl ? "right-2 md:right-6" : "left-2 md:left-6"} rounded-xl bg-white/95 border border-gray-200 shadow-lg p-2 flex gap-1 text-xs font-mono`}
      >
        {STATES.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setForceState(forceState === s.id ? null : s.id)}
            className={`px-2 py-1 rounded-md ${forceState === s.id && s.id ? "bg-[#111827] text-white" : "bg-gray-100 text-[#111827]"}`}
          >
            {s.label}
          </button>
        ))}
      </div>}
    </>
  );
}
