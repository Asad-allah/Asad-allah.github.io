import { useEffect, useRef } from "react";

// Demo: "How to build Assad Allah", a sticky-note story map that assembles behind the pinned hero on scroll.
// The photo steps back while the map builds, then returns. CSS transforms/opacity only, desktop only.
// All card text comes from the Services page content (what you get, outcomes).
const COLS = [
  { x: 0.14, act: "Analyze", steps: ["Business analysis", "SRS and story maps"], out: "You know exactly what you are getting" },
  { x: 0.38, act: "Rescue", steps: ["Stuck systems rescued", "Reverse engineering"], out: "A stuck project moves again" },
  { x: 0.62, act: "Build", steps: ["POS, retail, restaurants", "Websites, apps, ERPNext"], out: "A complete system, from idea to running" },
  { x: 0.86, act: "Quality and AI", steps: ["Testing and QA", "Automation and AI agents"], out: "Quality you can rely on" },
];
const COLW = 0.215, SUBW = 0.103;
const H = { act: 36, step: 46, story: 42, gap: 14 };
const ROT = [-1.4, 1.1, -0.7, 1.6, -1.2, 0.8, 1.3, -1, 0.6, -1.5, 1.2, -0.9, 1.4, -0.6, 0.9, -1.3];
const ease = (t) => 1 - Math.pow(1 - t, 3);
const clamp = (v) => Math.min(1, Math.max(0, v));

const Note = ({ kind, text, style, nref }) => (
  <div
    ref={nref}
    style={{ ...style, willChange: "transform, opacity", boxShadow: "0 7px 6px -6px rgba(17,24,39,0.5)" }}
    className={`absolute grid place-items-center text-center font-mono uppercase leading-tight px-2 opacity-0
      before:content-[''] before:absolute before:-top-[5px] before:left-1/2 before:-translate-x-1/2 before:w-8 before:h-[9px] before:bg-yellow-200/80 before:border-x before:border-gray-900/10
      after:content-[''] after:absolute after:right-0 after:bottom-0 after:w-4 after:h-4 after:[background:linear-gradient(135deg,transparent_50%,rgba(17,24,39,0.16)_50%)]
      ${kind === "act" ? "bg-yellow-300 border border-gray-900 text-gray-900 font-bold text-[12px] tracking-[0.18em] "
      : kind === "step" ? "bg-[#FFF3A8] border border-gray-900/60 text-gray-900 text-[10.5px] tracking-[0.08em] "
      : "bg-[#FAFAFA] border border-gray-900/40 text-gray-700 text-[10px] tracking-[0.06em] "}`}
  >
    {text}
  </div>
);

const StoryMap = ({ wrapRef }) => {
  const els = useRef([]), lines = useRef([]), title = useRef(null);
  const list = [];
  COLS.forEach((c, ci) => {
    list.push({ kind: "act", ci, text: c.act, x: c.x, w: COLW, row: 0 });
    c.steps.forEach((st, si) => list.push({ kind: "step", ci, text: st, x: c.x + (si ? 1 : -1) * (SUBW / 2 + 0.004), w: SUBW, row: 1 }));
    list.push({ kind: "story", ci, text: c.out, x: c.x, w: COLW, row: 2 });
  });
  useEffect(() => {
    const wrap = wrapRef.current; if (!wrap) return;
    const hero = wrap.querySelector(".hero-sec"), photo = wrap.querySelector(".hero-photo-inner");
    const force = new URLSearchParams(window.location.search).get("mapp");
    let raf = 0, wrapTop = 0, vw = window.innerWidth, vh = window.innerHeight;
    const layout = () => {
      vw = window.innerWidth; vh = window.innerHeight; wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
      const hr = hero.getBoundingClientRect();
      const names = [...hero.querySelectorAll("h1")];
      const nameBottom = Math.max(...names.map((h) => h.getBoundingClientRect().bottom)) - hr.top;
      const nameTop = Math.min(...names.map((h) => h.getBoundingClientRect().top)) - hr.top;
      const btn = hero.querySelector('a[href="#work"]');
      const boxTop = (btn ? btn.parentElement.getBoundingClientRect().top : hr.top + 480) - hr.top;
      const z0 = nameBottom + 12, z1 = boxTop - 12;
      const total = H.act + H.step + H.story + H.gap * 2;
      const off = Math.max(0, (z1 - z0 - total) / 2), top = z0 + off;
      const ys = [top + H.act / 2, top + H.act + H.gap + H.step / 2, top + H.act + H.step + H.gap * 2 + H.story / 2];
      list.forEach((n, i) => { const e = els.current[i]; if (!e) return; e.style.top = ys[n.row] + "px"; e.style.height = [H.act, H.step, H.story][n.row] + "px"; });
      const ly = [top + H.act + H.gap / 2 + 1, top + H.act + H.step + H.gap * 1.5 + 1];
      lines.current.forEach((l, i) => { if (l) l.parentElement.style.top = ly[i] + "px"; });
      if (title.current) { title.current.style.top = nameTop + 6 + "px"; }
    };
    const draw = () => {
      raf = 0;
            const p = force != null ? Number(force) : clamp((56 - (wrapTop - window.scrollY)) / (vh * 2.3));
      // photo steps back while the map builds, then lands back in the middle as the finished product
      const out = ease(clamp((p - 0.04) / 0.14)), back = clamp((p - 0.84) / 0.14);
      const backe = 1 + 2.2 * Math.pow(back - 1, 3) + 1.2 * Math.pow(back - 1, 2); // easeOutBack
      const ph = back > 0 ? 0.2 + 0.8 * clamp(backe) : 1 - 0.8 * out;
      const sc = back > 0 ? 0.9 + 0.1 * backe : 0.94 + 0.06 * (1 - out) + 0 * out;
      if (photo) { photo.style.opacity = String(ph); photo.style.transform = `translateY(${(1 - Math.min(1, backe)) * (back > 0 ? 50 : 0) + (back > 0 ? 0 : out * 40)}px) scale(${back > 0 ? sc : 0.94 + 0.06 * (1 - out)})`; photo.style.transformOrigin = "50% 100%"; }
      const dim = 1 - 0.62 * ease(back);
      list.forEach((nt, i) => {
        const el = els.current[i]; if (!el) return;
        const k = nt.ci * 5 + (nt.kind === "act" ? 0 : nt.kind === "step" ? 1 + (i % 4 === 2 ? 1 : 0) : 3);
        const t0 = 0.07 + (0.72 * k) / (COLS.length * 5), t = clamp((p - t0) / 0.095);
        // flies in from the camera (big, close), slaps onto the wall (squash), settles; shadow tightens
        const u = clamp(t / 0.7), e = u * u * (3 - 2 * u), q = clamp((t - 0.7) / 0.3);
        const scale = t <= 0 ? 2.6 : t < 0.7 ? 2.6 - 1.6 * e : 1 - 0.07 * Math.sin(Math.PI * Math.min(1, q / 0.5)) * (q < 0.5 ? 1 : 0.35 * (1 - q) / 0.5 * 2);
        const near = 1 - e, dx = (vw / 2 - nt.x * vw) * 0.25 * near, dy = (vh * 0.25) * near * -1;
        const rot = ROT[i % 16] * (1 + near * 2.5);
        el.style.opacity = String(clamp(t / 0.12) * dim);
        el.style.transform = `translate(-50%, -50%) translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${scale})`;
              });
      lines.current.forEach((l, i) => { if (!l) return; const t = clamp((p - (0.25 + i * 0.3)) / 0.18); l.style.transform = `scaleX(${t})`; l.style.opacity = String(t); });
      if (title.current) title.current.style.opacity = String(clamp((p - 0.06) / 0.08));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    layout(); draw();
    const rl = () => { layout(); on(); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", rl);
    const t1 = setTimeout(rl, 800), t2 = setTimeout(rl, 2500);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); window.removeEventListener("scroll", on); window.removeEventListener("resize", rl); };
  }, []);
  return (
    <div aria-hidden="true" className="hidden md:block absolute inset-0 z-[1] pointer-events-none overflow-hidden">
      <div ref={title} className="absolute left-[3%] font-mono text-[11px] uppercase tracking-[0.22em] leading-[1.7] text-gray-900 opacity-0">
        How to build<br /><span className="font-serif italic normal-case tracking-normal text-[26px] leading-none">Assad Allah</span>
      </div>
      {list.map((n, i) => <Note key={i} kind={n.kind} text={n.text} nref={(e) => (els.current[i] = e)} style={{ left: `${n.x * 100}%`, width: `${n.w * 100}vw` }} />)}
      {[0, 1].map((i) => (
        <div key={i} className="absolute left-[3%] right-[3%]"><div ref={(e) => (lines.current[i] = e)} className="origin-left border-t border-dashed border-gray-900/45 opacity-0" /></div>
      ))}
    </div>
  );
};

export default StoryMap;
