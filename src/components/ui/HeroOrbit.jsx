import { useEffect, useRef } from "react";

// Demo: two crossing tilted rings (magic-circle) around the whole hero. Icon badges travel the rings on scroll,
// passing in front of the figure and behind the hero boxes/buttons. The cursor pushes icons off their path
// (hover) or drags them (press), and a spring brings them back.
const IC = {
  roadmap: <path d="M5 21V4M5 4h11l-2 4 2 4H5" />,
  backlog: <path d="M8 6h12M8 12h12M8 18h12M3.5 6h.01M3.5 12h.01M3.5 18h.01" />,
  workflow: <><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M9 6h6a3 3 0 013 3v6" /></>,
  data: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  stories: <><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2h9" /></>,
  ai: <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />,
};
// [icon, ring index, phase]
const ITEMS = [
  ["roadmap", 0, 0.2], ["workflow", 0, 2.3], ["ai", 0, 4.3],
  ["backlog", 1, 1.1], ["data", 1, 3.2], ["stories", 1, 5.2],
];
const RINGS = [{ tilt: (-9 * Math.PI) / 180, ry: 0.085 }, { tilt: (9 * Math.PI) / 180, ry: 0.085 }];
const PER_PX = 0.0048;
const YEL = "#FACC15";
const CY = 0.3; // ring centre as a fraction of the photo height (hero boxes/buttons level)

const HeroOrbit = () => {
  const box = useRef(null), els = useRef([]), cv = useRef([]);
  useEffect(() => {
    const el = box.current; if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = performance.now(), vis = true, down = false;
    const mouse = { x: -9999, y: -9999 };
    const st = els.current.map(() => ({ ox: 0, oy: 0, vx: 0, vy: 0 }));
    const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { rootMargin: "50px" });
    io.observe(el);
    const dim = () => { const w = el.clientWidth, h = el.clientHeight; return { w, h, rx: w * 0.78, ry: h * 0.085 }; };
    const pos = (a, rx, ry, tilt) => {
      const x0 = Math.cos(a) * rx, y0 = Math.sin(a) * ry;
      return [x0 * Math.cos(tilt) - y0 * Math.sin(tilt), x0 * Math.sin(tilt) + y0 * Math.cos(tilt)];
    };
    const layout = () => {
      const { w, h } = dim();
      cv.current.forEach((c) => { if (c) { c.width = w; c.height = h; } });
    };
    const onMove = (e) => { const r = el.getBoundingClientRect(); mouse.x = e.clientX - r.left - r.width / 2; mouse.y = e.clientY - r.top - r.height * CY; };
    const onDown = () => { down = true; }, onUp = () => { down = false; };
    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (vis) {
        const { rx, ry } = dim();
        const sy = reduce ? 0 : Math.min(window.scrollY, 1600);
        const { w, h } = dim();
        const ctxs = cv.current.map((c) => c && c.getContext("2d"));
        ctxs.forEach((c) => c && c.clearRect(0, 0, w, h));
        const blob = (c, x, y, r, al) => {
          const g = c.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, `rgba(250,204,21,${al})`); g.addColorStop(1, "rgba(250,204,21,0)");
          c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill();
        };
        const idle = reduce ? 0 : now / 1000 * 0.12;
        els.current.forEach((c, i) => {
          if (!c) return;
          const [, ri, ph] = ITEMS[i], R = RINGS[ri];
          const a = ph + (ri ? -1 : 1) * (sy * PER_PX + idle);
          const [bx, by] = pos(a, rx, rx * 0 + ry, R.tilt);
          const s = st[i];
          // spring toward orbit (offset -> 0); cursor repels on hover, attracts while pressed
          let fx = -s.ox * 38, fy = -s.oy * 38;
          const dx = bx + s.ox - mouse.x, dy = by + s.oy - mouse.y, d = Math.hypot(dx, dy) || 1;
          if (down) { if (d < 220) { fx += (-dx / d) * Math.min(d, 160) * 9; fy += (-dy / d) * Math.min(d, 160) * 9; } }
          else if (d < 130) { const k = (130 - d) / 130; fx += (dx / d) * k * 2600; fy += (dy / d) * k * 2600; }
          s.vx = (s.vx + fx * dt) * Math.pow(0.012, dt); s.vy = (s.vy + fy * dt) * Math.pow(0.012, dt);
          s.ox += s.vx * dt; s.oy += s.vy * dt;
          const dir = ri ? -1 : 1;
          for (let k = 0; k < 46; k++) {
            const ak = a - dir * k * 0.02;
            const [tx, ty] = pos(ak, rx, ry, R.tilt);
            const wob = Math.sin(now / 420 + k * 0.35 + i) * 3.5 * (k / 46);
            const f = 1 - k / 46;
            const front = Math.sin(ak) > 0 ? 1 : 0;
            const cx = tx + (k ? 0 : s.ox) + w / 2, cy = ty + (k ? 0 : s.oy) + h * CY + wob;
            if (ctxs[front]) blob(ctxs[front], cx, cy, 4 + f * 13, 0.18 + f * 0.6);
          }
          const dep = (Math.sin(a) + 1) / 2;
          c.style.transform = `translate3d(${bx + s.ox}px, ${by + s.oy}px, 0) translate(-50%, -50%) scale(${0.78 + dep * 0.3})`;
          c.style.opacity = String(0.55 + dep * 0.45);
          c.style.zIndex = Math.sin(a) > 0 ? "20" : "0";
        });
      }
      raf = requestAnimationFrame(frame);
    };
    layout();
    window.addEventListener("resize", layout);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", layout); window.removeEventListener("mousemove", onMove); window.removeEventListener("mousedown", onDown); window.removeEventListener("mouseup", onUp); };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <svg width="0" height="0" className="absolute" aria-hidden="true"><filter id="orbit-goo"><feGaussianBlur stdDeviation="6" /><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" /></filter></svg>
      <canvas ref={(e) => (cv.current[0] = e)} className="absolute inset-0 w-full h-full" style={{ zIndex: 0, filter: "url(#orbit-goo)" }} />
      <canvas ref={(e) => (cv.current[1] = e)} className="absolute inset-0 w-full h-full" style={{ zIndex: 19, filter: "url(#orbit-goo)" }} />
      <div className="absolute left-1/2 w-0 h-0" style={{ top: `${CY * 100}%` }}>
        {ITEMS.map(([k], i) => (
          <span key={k} ref={(e) => (els.current[i] = e)} className="absolute left-0 top-0 grid place-items-center w-[44px] h-[44px] rounded-full bg-[#FAFAFA] border border-gray-900 text-gray-900 shadow-[2px_2px_0_0_rgba(17,24,39,1)] will-change-transform">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{IC[k]}</svg>
          </span>
        ))}
      </div>
    </div>
  );
};

export default HeroOrbit;
