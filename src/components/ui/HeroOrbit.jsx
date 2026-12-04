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
IC.cases = <><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path d="M3 11h18" /></>;
IC.services = <path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />;
IC.about = <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>;
const ITEMS = ["situations", "work", "cases", "clients", "services", "trust", "about", "contact"];
// icons for the pages that open as views dock at the matching home section, and open the view on click
const META = { cases: { sec: "work", off: 190, nav: "Case Studies" }, services: { sec: "situations", off: 190, nav: "Services" }, about: { sec: "trust", off: 190, nav: "About" } };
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
      const rx = vw * 0.465, ry = Math.min(vh * 0.33, 280);
      const n = ITEMS.length;
      const push = [];
      window.__orbitPush = push;
      ITEMS.forEach((id, i) => {
        const e = els.current[i]; if (!e) return;
        const sec = document.getElementById(META[id]?.sec || id);
        const sr = sec ? sec.getBoundingClientRect() : null;
        // helix: the ring slides down the viewport with the scroll, icons stay on it until their section comes
        const g = ease(clamp(s / (vh * 0.9)));
        const cy0 = hr.top + s + Math.min(hr.height * 0.5, vh * 0.58) - s;
        const cyR = cy0 + (vh * 0.78 - cy0) * g, ryR = ry * (1 - 0.45 * g);
        const a0 = (i / n) * Math.PI * 2 + 0.5 + (reduce ? 0 : s * 0.0055 + now / 1000 * 0.24);
        // single exit at the right end of the loop, one icon after another; icons behind speed up to reach it
        const xt = ease(clamp((s - vh * (0.08 + 0.085 * i)) / (vh * 0.35)));
        if (xt === 0) st[i].A = null; else if (st[i].A == null) st[i].A = Math.ceil(a0 / (Math.PI * 2)) * Math.PI * 2;
        const A = st[i].A == null ? a0 : st[i].A;
        const a = a0 + (A - a0) * xt;
        const tilt = -0.07;
        const x0 = Math.cos(a) * rx, y0 = Math.sin(a) * ryR;
        const rpx = cx + x0 * Math.cos(tilt) - y0 * Math.sin(tilt), rpy = cyR + x0 * Math.sin(tilt) + y0 * Math.cos(tilt);
        // the flock: all on the right side, slowly circling each other
        const tt = now / 1000, ph = tt * 0.3 + (i / n) * Math.PI * 2;
        const gpx = vw - 36 + Math.cos(ph) * 12, gpy = vh * 0.55 + Math.sin(ph) * vh * 0.2;
        const gl = ease(clamp((xt - 0.6) / 0.4));
        const fpx = rpx + (gpx - rpx) * gl, fpy = rpy + (gpy - rpy) * gl;
        const anchorY = sr ? sr.top + 56 + (META[id]?.off || 0) : 1e5;
        const e2 = ease(clamp((vh * 0.95 - anchorY) / (vh * 0.45)));
        const wob = reduce ? 0 : e2 * (1 - e2) * 4;
        const x = fpx + ((vw - 30) - fpx) * e2 + wob * Math.sin(tt * 2.2 + i) * 22;
        const y = fpy + (anchorY - fpy) * e2 + wob * Math.cos(tt * 1.9 + i) * 16;
        const farness = (1 - e2) * (gl > 0 ? (1 - Math.sin(ph)) / 2 * gl : 0);
        const depRing = (Math.sin(a) + 1) / 2;
        const dep = st[i].hover ? 1 : ((1 - e2) * (depRing * (1 - gl) + (1 - farness * 0.8) * gl) + e2);
        const sc0 = (0.5 + depRing * 0.8) * (1 - gl) * (1 - e2) + (0.8 + 0.2 * (1 - farness)) * gl * (1 - e2) + e2;
        const d = e2;
        if (e2 < 0.6) push.push([x, y]);
        const o = st[i];
        o.hov += ((o.hover ? 1 : 0) - o.hov) * 0.18;
        const fade = sr ? clamp((anchorY - vh * 0.1) / (vh * 0.25)) : 1;
        const mid = 1 - 0.6 * g * (1 - e2) * (1 - gl) * (1 - Math.abs(x - cx) / (vw * 0.5));
        const op = (0.3 + dep * 0.7) * fade * mid;
        e.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${sc0 * (1 + o.hov * 0.7)})`;
        e.style.opacity = String(op);
        const bl = (st[i].hover ? 0 : (1 - dep) * 3.2).toFixed(2);
        e.style.filter = bl > 0.05 ? `blur(${bl}px)` : "none";
        const back = e2 < 0.01 && gl === 0 && g < 0.2 && dep < 0.5 && !st[i].hover, b = backs.current[i];
        if (b) {
          b.style.transform = `translate3d(${x - hr.left}px, ${y - hr.top}px, 0) translate(-50%, -50%) scale(${sc0})`;
          b.style.opacity = back ? String(op) : "0"; b.style.filter = e.style.filter;
        }
        if (back) { e.style.opacity = "0"; e.style.pointerEvents = "none"; }
        e.style.pointerEvents = op > 0.3 ? "auto" : "none";
        if (back) { e.style.opacity = "0"; e.style.pointerEvents = "none"; }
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
          for (let k = 1; k < h.length; k++) {
            const f = k / h.length, [tx, ty, to, td] = h[k], [px, py] = h[k - 1];
            const ctx = ctxs[td < 0.5 ? 0 : 1];
            const dist = Math.hypot(tx - px, ty - py), steps = Math.min(40, Math.max(1, Math.ceil(dist / 5)));
            const r = (2 + f * 7) * (0.7 + td * 0.4), al = (0.1 + f * 0.5) * to * (0.35 + td * 0.65);
            for (let m = 1; m <= steps; m++) {
              const bx = px + (tx - px) * m / steps, by = py + (ty - py) * m / steps;
              const g = ctx.createRadialGradient(bx, by, 0, bx, by, r);
              g.addColorStop(0, `rgba(250,204,21,${al})`); g.addColorStop(1, "rgba(250,204,21,0)");
              ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, r, 0, 6.2832); ctx.fill();
            }
          }
        }
      });
    };
    raf = requestAnimationFrame(frame);
    return () => { window.__orbitPush = []; cancelAnimationFrame(raf); window.removeEventListener("resize", size); };
  }, []);
  const go = (id) => {
    const m = META[id];
    if (m) {
      const b = [...document.querySelectorAll("nav button, nav a, header button, header a")].find((e) => e.textContent.trim().toLowerCase() === m.nav.toLowerCase());
      if (b) { b.click(); return; }
    }
    document.getElementById(m?.sec || id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return ([createPortal(
    <div aria-hidden="true" className="hidden md:block fixed inset-0 pointer-events-none" style={{ zIndex: 40 }}>
      <svg width="0" height="0" className="absolute"><filter id="orbit-goo"><feGaussianBlur stdDeviation="5" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" /></filter><filter id="orbit-goo-far"><feGaussianBlur stdDeviation="9" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 9 -3" /></filter></svg>
      <canvas ref={(e) => (cv.current[0] = e)} className="absolute inset-0 w-full h-full" style={{ filter: "url(#orbit-goo-far)", opacity: 0.6 }} />
      <canvas ref={(e) => (cv.current[1] = e)} className="absolute inset-0 w-full h-full" style={{ filter: "url(#orbit-goo)" }} />
      {ITEMS.map((id, i) => (
        <span key={id} ref={(e) => (pulses.current[i] = e)} className="absolute w-[44px] h-[44px] rounded-full border border-[#FACC15] opacity-0" />
      ))}
      {ITEMS.map((id, i) => (
        <button key={id} type="button" tabIndex={-1} onClick={() => go(id)} ref={(e) => (els.current[i] = e)} className="absolute left-0 top-0 grid place-items-center w-[44px] h-[44px] rounded-full bg-[#FAFAFA] border border-gray-900 text-gray-900 shadow-[2px_2px_0_0_rgba(17,24,39,1)] cursor-pointer">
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
