import { useEffect, useState } from "react";
import { motion as Motion, useMotionValue, useSpring } from "framer-motion";
import { Orb } from "./Orb";

// Jacket blue + light blue. (Blue + yellow mixes to a muddy brown inside the shader; yellow stays on the glow/UI.)
const COLORS = ["#1D4ED8", "#93C5FD"];
const STATES = [
  { id: null, label: "Idle" },
  { id: "thinking", label: "Thinking" },
  { id: "listening", label: "Listening" },
  { id: "talking", label: "Talking" },
];

/**
 * Preview-only floating AI orb (opt-in via ?orb=1). No chat yet: a small panel
 * switches the orb between its states so the look can be reviewed.
 */
export default function FloatingOrb() {
  const initial = new URLSearchParams(window.location.search).get("orb");
  const forced = STATES.find((s) => s.id && s.id === initial);
  const [state, setState] = useState(forced ? forced.id : null);
  const [auto, setAuto] = useState(!forced);

  // Orb drifts: follows the cursor a little.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 40, damping: 18 });
  const sy = useSpring(my, { stiffness: 40, damping: 18 });

  useEffect(() => {
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * -16);
      my.set((e.clientY / window.innerHeight - 0.5) * -12);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  useEffect(() => {
    if (!auto) return;
    let i = 0;
    const t = setInterval(() => {
      i = (i + 1) % STATES.length;
      setState(STATES[i].id);
    }, 3500);
    return () => clearInterval(t);
  }, [auto]);

  return (
    <>
      <Motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="fixed bottom-2 right-1 md:bottom-3 md:right-2 z-[60] pointer-events-none"
      >
        <Motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="h-[96px] w-[96px] md:h-[120px] md:w-[120px]"
          style={{ filter: "drop-shadow(0 10px 30px rgba(29,78,216,.35)) drop-shadow(0 0 8px rgba(253,224,71,.55))" }}
        >
          <Orb colors={COLORS} seed={4242} agentState={state} />
        </Motion.div>
      </Motion.div>
      <div
        dir="ltr"
        className="fixed bottom-28 left-2 md:bottom-6 md:left-6 z-[60] rounded-xl bg-white/95 border border-gray-200 shadow-lg p-2 flex gap-1 text-xs font-mono"
      >
        {STATES.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => {
              setAuto(false);
              setState(s.id);
            }}
            className={`px-2 py-1 rounded-md ${state === s.id ? "bg-[#111827] text-white" : "bg-gray-100 text-[#111827]"}`}
          >
            {s.label}
          </button>
        ))}
        <button type="button" onClick={() => setAuto((a) => !a)} className="px-2 py-1 rounded-md bg-yellow-300 text-[#111827]">
          {auto ? "Auto: on" : "Auto: off"}
        </button>
      </div>
    </>
  );
}
