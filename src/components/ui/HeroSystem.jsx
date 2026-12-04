import { useEffect, useRef } from "react";
import html from "./hsHtml";

// Demo (preview only): scroll-driven hero. Files, Excel, chat and calls appear one after another at random spots,
// gather into a dashboard (the writing and photo step aside), then a cloud and a phone join. SAMPLE DATA only.
// Transforms, opacity and SVG stroke-dashoffset only. Desktop only.
const SD = 0.56, X0 = 44, Y0 = 373, MIDY = 536;
const CX = 750, CW = 110, PX = 916;
// [key, x, y, w, h, scatter cx, cy (design px), rot, scale]
const ITEMS = [
  ["doc", 30, 60, 240, 490, 100, 205, -7, 1.0],
  ["k2", 286, 60, 170, 96, 255, 215, 6, 1.0],
  ["msgs", 840, 60, 250, 330, 1235, 190, 6, 1.0],
  ["sheet", 286, 414, 538, 136, 1150, 645, -4, 1.0],
  ["k1", 286, 60, 170, 96, 320, 85, -8, 1.0],
  ["calls", 840, 406, 250, 144, 1045, 325, 5, 1.0],
  ["chart", 286, 172, 538, 226, 235, 650, -4, 0.85],
  ["k3", 654, 60, 170, 96, 345, 325, -5, 1.0],
];
const KPOS = { k1: 286, k2: 470, k3: 654 };
const cl = (v) => Math.min(1, Math.max(0, v));
const ez = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const TG = { k1: [128, ""], k2: [94, "%"], k3: [12, "%"] };

const HeroSystem = ({ wrapRef }) => {
  const root = useRef(null);
  useEffect(() => {
    const wrap = wrapRef.current, el = root.current; if (!wrap || !el) return;
    const hero = wrap.querySelector(".hero-sec");
    const names = hero.querySelector(".hero-names"), role = hero.querySelector(".hero-role"), photo = hero.querySelector(".hero-photo-inner"), btn = hero.querySelector('a[href="#work"]');
    const force = new URLSearchParams(window.location.search).get("hsp");
    const sys = el.querySelector(".hs-sys"), dash = el.querySelector(".hs-dash"), frame = el.querySelector(".hs-frame");
    const nodes = [...el.querySelectorAll(".hs-it")];
    const cloud = el.querySelector(".hs-cloud"), phone = el.querySelector(".hs-phone"), l1 = el.querySelector("#hs-l1"), l2 = el.querySelector("#hs-l2"), flow = el.querySelectorAll(".hs-flow"), nd = el.querySelectorAll(".hs-nd");
    const pk1 = el.querySelector("#hs-pk1"), pk2 = el.querySelector("#hs-pk2"), pl1 = el.querySelector("#hs-pl1");
    let raf = 0, wrapTop = 0, vh = innerHeight, S = 1, g = {};
    const layout = () => {
      vh = innerHeight; wrapTop = wrap.getBoundingClientRect().top + scrollY;
      [names, role, photo].forEach((n) => n && (n.style.transform = "none"));
      const hr = hero.getBoundingClientRect(), r = (n) => { const b = n.getBoundingClientRect(); return { l: b.left - hr.left, t: b.top - hr.top, w: b.width, h: b.height }; };
      const b = r(btn); const nr = r(names), rr = r(role), pr = r(photo);
      S = Math.max(0.6, Math.min(1.25, (vh - 56) / 712, (b.l - 24) / 1040));
      sys.style.transform = `scale(${S})`;
      const ns = Math.min(0.66, (330 * S) / nr.w), nBottom = 18 * S + nr.h * ns;
      const ps = Math.min(0.42, (400 * S) / pr.h);
      g = { n: { tx: 48 - nr.l, ty: 18 * S - nr.t, s: ns }, r: { tx: 48 - rr.l, ty: nBottom + 20 * S - rr.t, s: 0.9 }, p: { ty: 8 * S - pr.t, s: ps } };
      names.style.transformOrigin = "0 0"; role.style.transformOrigin = "0 0"; photo.style.transformOrigin = "50% 0";
    };
    const draw = () => {
      raf = 0;
      const prog = force != null ? Number(force) : cl((56 - (wrapTop - scrollY)) / (vh * 2.9));
      const P = 2 * cl(prog / 0.9), q = cl(P - 1);
      // writing and photo step aside while the pieces gather
      const e1 = ez(cl((P - 0.3) / 0.55));
      const st = (n, k, tr) => { n.style.transform = `translate(${tr.tx * k}px,${tr.ty * k}px) scale(${1 - (1 - tr.s) * k})`; };
      st(names, e1, g.n); st(role, e1, g.r); photo.style.transform = `translate(0px,${g.p.ty * e1}px) scale(${1 - (1 - g.p.s) * e1})`;
      const f = ez(cl((P - 0.36) / 0.64)), pp = cl((P - 0.3) / 0.7);
      frame.style.opacity = f;
      nodes.forEach((n, i) => {
        const [k, , , w, h, cx, cy, rot, sc] = ITEMS[i];
        const a = cl((P - 0.03 - i * 0.045) / 0.07);
        const fx = X0 + (ITEMS[i][1] + w / 2) * SD, fy = Y0 + (ITEMS[i][2] + h / 2) * SD;
        const dx = (cx - fx) / SD, dy = (cy - fy) / SD;
        const ap = ez(a), sc0 = (sc * 0.82) + 0.18 * ap;
        const scl = sc0 + (1 - sc0) * f;
        n.style.opacity = a;
        n.style.transform = `translate(${dx * (1 - f)}px,${dy * (1 - f) + (1 - ap) * 40 * (1 - f)}px) rotate(${rot * (1 - f)}deg) scale(${scl})`;
        if (TG[k]) { const t = TG[k]; n.querySelector(".n").textContent = (k === "k3" ? "+" : "") + Math.round(t[0] * cl((pp - 0.45) / 0.4)) + t[1]; n.querySelectorAll(".dl").forEach((d) => (d.style.strokeDashoffset = 1 - cl((pp - 0.6) / 0.3))); }
        if (k === "chart") { n.querySelectorAll(".bars i").forEach((bb, j) => { const c = cl((pp - 0.4 - j * 0.035) / 0.28); bb.style.transform = `scaleY(${c})`; bb.style.transformOrigin = "50% 100%"; const m = bb.querySelector("em"); if (m) m.style.opacity = c >= 1 ? 1 : 0; }); n.querySelectorAll(".line .dl").forEach((d, j) => { if (j === 0) d.style.strokeDashoffset = 1 - cl((pp - 0.5) / 0.35); else d.style.opacity = cl((pp - 0.7) / 0.1); }); }
        if (k === "doc") { n.querySelectorAll(".ln").forEach((l, j) => { l.style.transform = `scaleX(${cl((pp - 0.3 - j * 0.02) / 0.18)})`; l.style.transformOrigin = "0 50%"; }); const s = n.querySelector(".stamp"), c = cl((pp - 0.88) / 0.07); s.style.opacity = 0.8 * c; s.style.transform = `rotate(-12deg) scale(${1.9 - 0.9 * c})`; }
        if (k === "msgs") n.querySelectorAll(".m").forEach((m, j) => { const c = cl((pp - 0.55 - j * 0.07) / 0.07); m.style.opacity = c; m.style.transform = `translateY(${(1 - c) * 14}px)`; });
        if (k === "calls") n.querySelectorAll(".cr").forEach((m, j) => { const c = cl((pp - 0.7 - j * 0.06) / 0.07); m.style.opacity = c; m.style.transform = `translateY(${(1 - c) * 10}px)`; });
        if (k === "sheet") n.querySelectorAll(".rw").forEach((b2, j) => b2.querySelectorAll(".c").forEach((c) => (c.style.opacity = cl((pp - 0.6 - j * 0.06) / 0.08))));
      });
      // cloud, then phone, then the data-flow
      const co = cl((q - 0.05) / 0.2), ph = cl((q - 0.4) / 0.25);
      cloud.style.opacity = co; cloud.style.transform = `translateY(${(1 - ez(co)) * 24}px)`;
      phone.style.opacity = ph; phone.style.transform = `translateY(${(1 - ez(ph)) * 40}px) scale(.5)`;
      l1.style.strokeDashoffset = 1 - cl((q - 0.25) / 0.15); l2.style.strokeDashoffset = 1 - cl((q - 0.62) / 0.15);
      nd[0].style.opacity = cl((q - 0.22) / 0.05); nd[1].style.opacity = cl((q - 0.3) / 0.05); nd[2].style.opacity = cl((q - 0.6) / 0.05); nd[3].style.opacity = cl((q - 0.75) / 0.05);
      flow[0].style.opacity = cl((q - 0.42) / 0.08); flow[1].style.opacity = cl((q - 0.8) / 0.08);
      pk1.textContent = Math.round(128 * cl((q - 0.75) / 0.2)); pk2.textContent = Math.round(94 * cl((q - 0.75) / 0.2)) + "%"; pl1.style.strokeDashoffset = 1 - cl((q - 0.8) / 0.2);
      el.style.visibility = P < 0.005 ? "hidden" : "visible";
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    layout(); draw();
    const rl = () => { layout(); on(); };
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", rl);
    const t1 = setTimeout(rl, 800), t2 = setTimeout(rl, 2500);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); removeEventListener("scroll", on); removeEventListener("resize", rl); };
  }, []);
  const lx = (x) => x + 0;
  return (
    <div ref={root} aria-hidden="true" className="hs hidden md:block absolute inset-0 pointer-events-none overflow-hidden z-[25]" style={{ visibility: "hidden" }}>
      <div className="hs-sys" style={{ position: "absolute", left: 0, top: 0, width: 1366, height: 712, transformOrigin: "0 0" }}>
        <div className="hs-dash" style={{ position: "absolute", left: X0, top: Y0, width: 1120, height: 580, transformOrigin: "0 0", transform: `scale(${SD})` }}>
          <div className="hs-frame" style={{ position: "absolute", inset: 0, border: "2px solid #111827", background: "#FAFAFA", opacity: 0 }}>
            <b style={{ position: "absolute", left: 20, top: 16, fontSize: 13, letterSpacing: ".2em" }}>DASHBOARD &middot; SAMPLE DATA</b>
          </div>
          {ITEMS.map(([k, x, y, w, h]) => (
            <div key={k} className={`hs-it w ${k[0] === "k" ? "kpi" : ""}`} style={{ left: x, top: y, width: w, height: h, opacity: 0, willChange: "transform, opacity" }} dangerouslySetInnerHTML={{ __html: html[k] }} />
          ))}
        </div>
        <svg style={{ position: "absolute", left: 0, top: 0, width: 1366, height: 712, overflow: "visible" }} viewBox="0 0 1366 712">
          <g fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round">
            <path id="hs-l1" d={`M${X0 + 1120 * SD} ${MIDY} H${CX}`} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            <path id="hs-l2" d={`M${CX + CW} ${MIDY} H${PX}`} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            <path className="hs-flow hs-f1" d={`M${CX - 6} ${MIDY} H${X0 + 1120 * SD + 6}`} strokeWidth="4" strokeDasharray="0.1 10" opacity="0" />
            <path className="hs-flow hs-f2" d={`M${CX + CW + 6} ${MIDY} H${PX - 6}`} strokeWidth="4" strokeDasharray="0.1 10" opacity="0" />
          </g>
          {[X0 + 1120 * SD, CX, CX + CW, PX].map((x, i) => <circle key={i} className="hs-nd" cx={x} cy={MIDY} r="5" fill="#FDE047" stroke="#111827" strokeWidth="2" opacity="0" />)}
        </svg>
        <div className="hs-cloud" style={{ position: "absolute", left: CX, top: MIDY - 48, width: CW, opacity: 0 }}>
          <svg viewBox="0 0 160 100" width={CW} style={{ display: "block", overflow: "visible" }}>
            <path d="M44 88 H118 A27 27 0 0 0 122 34 A38 38 0 0 0 52 28 A31 31 0 0 0 44 88 Z" fill="#fff" stroke="#111827" strokeWidth="3" strokeLinejoin="round" />
            <rect x="52" y="44" width="50" height="9" fill="#e5e7eb" stroke="#111827" strokeWidth="2.2" /><circle cx="114" cy="48.5" r="5" fill="#FDE047" stroke="#111827" strokeWidth="2.2" />
            <rect x="52" y="62" width="50" height="9" fill="#e5e7eb" stroke="#111827" strokeWidth="2.2" /><circle cx="114" cy="66.5" r="5" fill="#fff" stroke="#111827" strokeWidth="2.2" />
          </svg>
          <div style={{ marginTop: 8, textAlign: "center", fontSize: 10, letterSpacing: ".2em", fontFamily: "ui-monospace,Menlo,monospace" }}>CLOUD</div>
        </div>
        <div className="hs-phone ph2" style={{ position: "absolute", left: PX, top: MIDY - 125, width: 230, height: 500, transformOrigin: "0 0", transform: "scale(.5)", opacity: 0 }}>
          <div className="t"><div><span className="lbl" style={{ margin: 0 }}>Tasks</span><b id="hs-pk1">128</b></div><div><span className="lbl" style={{ margin: 0 }}>Done</span><b id="hs-pk2">94%</b></div></div>
          <div className="cc"><span className="lbl">Statistics</span><svg viewBox="0 0 190 80" preserveAspectRatio="none"><polyline id="hs-pl1" className="dl" points="0,60 30,44 60,50 90,24 120,34 150,10 190,18" fill="none" stroke="#111827" strokeWidth="2" pathLength="1" strokeDasharray="1" /></svg></div>
          <div className="m"><u className="av" /><div className="bub"><div className="ln" style={{ width: "70%" }} /><div className="ln" style={{ width: "40%" }} /></div></div>
          <div className="m r"><u className="av" /><div className="bub y"><div className="ln wh" style={{ width: "60%" }} /></div></div>
          <div className="tabs"><i className="y" /><i /><i /><i /></div>
        </div>
      </div>
    </div>
  );
};
export default HeroSystem;
