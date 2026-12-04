import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Demo: one loop around the head + hero buttons. On scroll the icons peel off, spiral down with the page and
// dock at their own section, where a ring expands as if the section were born from the icon.
const IC = {
  situations: <><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5l-2 5-5 2 2-5z" /></>,
  work: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18" /></>,
  clients: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.8a3.5 3.5 0 010 6.4M18 14.4c2 .7 3.5 2.5 3.5 5.6" /></>,
  trust: <><path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  contact: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
};
const ITEMS = ["situations", "work", "clients", "trust", "contact"];
const YEL = "#FACC15";
const ease = (t) => t * t * (3 - 2 * t);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const HeroOrbit = () => {
  const els = useRef([]), pulses = useRef([]), cv = useRef([]), backs = useRef([]);
  const [heroEl, setHeroEl] = useState(null);
  useEffect(() => { setHeroEl(document.querySelector(".hero-sec")); }, []);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = document.querySelector(".hero-sec");
    if (!hero) return;
    let raf = 0, vis = true;
    const hist = ITEMS.map(() => []);
    const st = ITEMS.map(() => ({ docked: false, hov: 0, hover: false }));
    const cache = ITEMS.map(() => ({ el: null }));
    const cs = cv.current, ctxs = cs.map((c) => c.getContext("2d"));
    const size = () => cs.forEach((c) => { c.width = window.innerWidth; c.height = window.innerHeight; });
    size(); window.addEventListener("resize", size);
    const enter = ITEMS.map((_, i) => () => { st[i].hover = true; });
    const leave = ITEMS.map((_, i) => () => { st[i].hover = false; });
    ITEMS.forEach((_, i) => { const e = els.current[i]; if (!e) return; e.addEventListener("mouseenter", enter[i]); e.addEventListener("mouseleave", leave[i]); });
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const vw = window.innerWidth, vh = window.innerHeight, s = window.scrollY;
      const hr = hero.getBoundingClientRect();
      const live = hr.bottom > -vh * 0.2 || st.some((x) => x.docked) || s > 0;
      ctxs.forEach((x) => x.clearRect(0, 0, vw, vh));
      const cx = vw / 2, cy = hr.top + Math.min(hr.height * 0.5, vh * 0.58);
      const rx = vw * 0.5, ry = Math.min(vh * 0.33, 280);
      const n = ITEMS.length;
      const push = [];
      window.__orbitPush = push;
      ITEMS.forEach((id, i) => {
        const e = els.current[i]; if (!e) return;
        const sec = document.getElementById(id);
        const sr = sec ? sec.getBoundingClientRect() : null;
        // ring position (scroll + idle drive the angle)
        const a = (i / n) * Math.PI * 2 + 0.5 + (reduce ? 0 : s * 0.0042 + now / 1000 * 0.1);
        const tilt = -0.07;
        const x0 = Math.cos(a) * rx, y0 = Math.sin(a) * ry;
        const rpx = cx + x0 * Math.cos(tilt) - y0 * Math.sin(tilt), rpy = cy + x0 * Math.sin(tilt) + y0 * Math.cos(tilt);
        // flight: ring -> row along the lower viewport (spiral) -> section anchor
        const p = ease(clamp((s - 60 - i * 70) / (vh * 0.7)));
        const left = i % 2 === 0, laneX = left ? vw * 0.06 : vw * 0.94, rowX = laneX, rowY = vh * (0.82 - 0.17 * Math.floor(i / 2));
                const fx = rowX, fy0 = rowY;
        const anchorY = sr ? sr.top + 56 : 1e5;
        const d = ease(clamp((rowY - anchorY) / (vh * 0.3)));
        const fy = fy0 + (anchorY - fy0) * d, fxx = fx + ((left ? vw * 0.06 + 28 : vw * 0.94 - 28) - fx) * d;
        const x = rpx + (fxx - rpx) * p, y = rpy + (fy - rpy) * p;
        const dep = p > 0.25 ? 1 : (1 - p * 4) * (Math.sin(a) + 1) / 2 + p * 4;
        const sc0 = p < 0.25 ? (0.5 + dep * 0.8) * (1 - p * 4) + p * 4 : 1;
        if (p < 0.6) push.push([x, y]);
        const o = st[i];
        o.hov += ((o.hover ? 1 : 0) - o.hov) * 0.18;
        const fade = sr ? clamp((anchorY - vh * 0.1) / (vh * 0.25)) : 1;
        const op = (0.3 + dep * 0.7) * fade;
        e.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${sc0 * (1 + o.hov * 0.7)})`;
        e.style.opacity = String(op);
        const bl = ((1 - dep) * 3.2 * (1 - clamp(p * 4))).toFixed(2);
        e.style.filter = bl > 0.05 ? `blur(${bl}px)` : "none";
        const back = p < 0.05 && dep < 0.5, b = backs.current[i];
        if (b) {
          b.style.transform = `translate3d(${x - hr.left}px, ${y - hr.top}px, 0) translate(-50%, -50%) scale(${sc0})`;
          b.style.opacity = back ? String(op) : "0"; b.style.filter = e.style.filter;
        }
        if (back) { e.style.opacity = "0"; e.style.pointerEvents = "none"; }
        e.style.pointerEvents = op > 0.3 ? "auto" : "none";
        if (p < 0.05 && dep < 0.5) { e.style.opacity = "0"; e.style.pointerEvents = "none"; }
        e.style.zIndex = String(o.hover ? 60 : 50);
        const docked = d >= 0.98;
        if (docked && !o.docked && pulses.current[i]) {
          pulses.current[i].style.left = x + "px"; pulses.current[i].style.top = y + "px";
          pulses.current[i].animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 0.7 }, { transform: "translate(-50%,-50%) scale(14)", opacity: 0 }], { duration: 1100, easing: "cubic-bezier(.2,.7,.2,1)" });
        }
        if (!docked && o.docked && pulses.current[i]) {
          pulses.current[i].style.left = x + "px"; pulses.current[i].style.top = y + "px";
          pulses.current[i].animate([{ transform: "translate(-50%,-50%) scale(14)", opacity: 0 }, { transform: "translate(-50%,-50%) scale(1)", opacity: 0.7 }], { duration: 450, easing: "ease-in" });
        }
        o.docked = docked;
        // liquid trail
        const h = hist[i]; h.push([x, y, op, dep]); if (h.length > 46) h.shift();
        if (!docked && vis) {
          for (let k = 0; k < h.length; k++) {
            const f = k / h.length, [tx, ty, to, td] = h[k];
            const ctx = ctxs[td < 0.5 ? 0 : 1];
            const r = (3 + f * 10) * (0.7 + td * 0.4), g = ctx.createRadialGradient(tx, ty, 0, tx, ty, r);
            g.addColorStop(0, `rgba(250,204,21,${(0.12 + f * 0.6) * to * (0.35 + td * 0.65)})`); g.addColorStop(1, "rgba(250,204,21,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tx, ty, r, 0, 6.2832); ctx.fill();
          }
        }
      });
    };
    raf = requestAnimationFrame(frame);
    return () => { window.__orbitPush = []; cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, []);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return ([createPortal(
    <div aria-hidden="true" className="hidden md:block fixed inset-0 pointer-events-none" style={{ zIndex: 40 }}>
      <svg width="0" height="0" className="absolute"><filter id="orbit-goo"><feGaussianBlur stdDeviation="5" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" /></filter><filter id="orbit-goo-far"><feGaussianBlur stdDeviation="9" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 9 -3" /></filter></svg>
      <canvas ref={(e) => (cv.current[0] = e)} className="absolute inset-0 w-full h-full" style={{ filter: "url(#orbit-goo-far)", opacity: 0.6 }} />
      <canvas ref={(e) => (cv.current[1] = e)} className="absolute inset-0 w-full h-full" style={{ filter: "url(#orbit-goo)" }} />
      {ITEMS.map((id, i) => (
        <span key={id} ref={(e) => (pulses.current[i] = e)} className="absolute w-[44px] h-[44px] rounded-full border border-[#FACC15] opacity-0" />
      ))}
      {ITEMS.map((id, i) => (
        <button key={id} type="button" tabIndex={-1} onClick={() => go(id)} ref={(e) => (els.current[i] = e)} className="absolute left-0 top-0 grid place-items-center w-[44px] h-[44px] rounded-full bg-[#FAFAFA] border border-gray-900 text-gray-900 shadow-[2px_2px_0_0_rgba(17,24,39,1)] will-change-transform cursor-pointer">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{IC[id]}</svg>
        </button>
      ))}
    </div>,
    document.body, "front"
  ),
  heroEl && createPortal(
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none hidden md:block" style={{ zIndex: -1 }}>
      {ITEMS.map((id, i) => (
        <span key={id} ref={(e) => (backs.current[i] = e)} className="absolute left-0 top-0 grid place-items-center w-[44px] h-[44px] rounded-full bg-[#FAFAFA] border border-gray-900 text-gray-900 opacity-0">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{IC[id]}</svg>
        </span>
      ))}
    </div>,
    heroEl, "back"
  )]);
};

export default HeroOrbit;
