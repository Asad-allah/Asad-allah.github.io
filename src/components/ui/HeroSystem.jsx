import { useEffect, useRef } from "react";
import html from "./hsHtml";

// Demo (preview only): scroll-driven hero. The name, photo and role box never move or resize.
// Files, Excel, chat and calls appear one after another at random non-overlapping spots across the screen.
// Then the hero slides up, the intro paragraph comes in on the left, and the pieces gather into a dashboard beside it,
// followed by a cloud and a phone. SAMPLE DATA only. Transforms, opacity and SVG stroke-dashoffset only. Desktop only.
const SD = 0.5, X0 = 486, MIDY = 356, Y0 = MIDY - 290 * SD;
const CX = 1084, CW = 86, PX = 1204;
// [key, x, y, w, h (dashboard px), scatter scale (stage px per design px), rot]
const ITEMS = [
  ["doc", 30, 60, 240, 490, 0.62, -7],
  ["k2", 286, 60, 170, 96, 0.8, 6],
  ["msgs", 840, 60, 250, 330, 0.56, 6],
  ["sheet", 286, 414, 538, 136, 0.5, -4],
  ["k1", 286, 60, 170, 96, 0.8, -8],
  ["calls", 840, 406, 250, 144, 0.66, 5],
  ["chart", 286, 172, 538, 226, 0.5, -4],
  ["k3", 654, 60, 170, 96, 0.8, -5],
];
const cl = (v) => Math.min(1, Math.max(0, v));
const ez = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const TG = { k1: [128, ""], k2: [94, "%"], k3: [12, "%"] };
const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const HeroSystem = ({ wrapRef }) => {
  const root = useRef(null);
  useEffect(() => {
    const wrap = wrapRef.current, el = root.current; if (!wrap || !el) return;
    const stage = wrap.querySelector(".hero-stage"), slide = wrap.querySelector(".hero-slide"), spacer = wrap.querySelector(".hero-spacer"), hero = wrap.querySelector(".hero-sec");
    const names = hero.querySelector(".hero-names"), role = hero.querySelector(".hero-role"), photo = hero.querySelector(".hero-photo-inner"), btn = hero.querySelector('a[href="#work"]');
    const force = new URLSearchParams(window.location.search).get("hsp");
    const sys = el.querySelector(".hs-sys"), grp = el.querySelector(".hs-grp"), frame = el.querySelector(".hs-frame");
    const nodes = [...el.querySelectorAll(".hs-it")];
    const cloud = el.querySelector(".hs-cloud"), phone = el.querySelector(".hs-phone"), l1 = el.querySelector("#hs-l1"), l2 = el.querySelector("#hs-l2"), flow = el.querySelectorAll(".hs-flow"), nd = el.querySelectorAll(".hs-nd");
    const pk1 = el.querySelector("#hs-pk1"), pk2 = el.querySelector("#hs-pk2"), pl1 = el.querySelector("#hs-pl1");
    let raf = 0, wrapTop = 0, L = 1, D = 700, DS = 700, K = 1, SH = 0, pos = [];
    const layout = () => {
      slide.style.transform = "none";
      const sr = stage.getBoundingClientRect(); D = sr.height; DS = hero.offsetHeight;
      wrapTop = wrap.getBoundingClientRect().top + scrollY; L = spacer.offsetHeight;
      const S = Math.max(0.5, Math.min(sr.width / 1366, D / 712)), offY = (D - 712 * S) / 2;
      const offX = Math.max(0, (sr.width - 1366 * S) / 2);
      const right = (sr.width - offX) / S - 40;
      // On wide or short screens the 1366-wide design leaves side margins. Final dashboard + intro text use most of that room (SH = shift left, in design px).
      SH = (offX * 0.7) / S;
      K = Math.max(1, Math.min(1.7, (right - X0 + SH) / (PX + 115 - X0), (D / S - 80) / 290));
      grp.style.transform = `translate(${X0 * (1 - K) - SH}px,${MIDY * (1 - K)}px) scale(${K})`;
      sys.style.transform = `translate(${offX}px,${offY}px) scale(${S})`;
      stage.style.setProperty("--hs-s", S); stage.style.setProperty("--hs-ox", offX + "px");
      // obstacles in design px: name, photo (central part), position box, buttons
      const box = (n, ix = 0) => { const b = n.getBoundingClientRect(); return [(b.left - sr.left - offX) / S + ix * b.width / S, (b.top - sr.top - offY) / S, (b.right - sr.left - offX) / S - ix * b.width / S, (b.bottom - sr.top - offY) / S]; };
      const obs = [box(names), box(photo, 0.2), box(role), box(btn.parentElement)].map(([a, b, c, d]) => [a - 22, b - 22, c + 22, d + 22]);
      const R = rng(7), placed = []; pos = [];
      const W = 1366 + offX / S, XM = -offX / S, H = 712;
      const order = ITEMS.map((_, i) => i).sort((i, j) => ITEMS[j][3] * ITEMS[j][4] * ITEMS[j][5] ** 2 - ITEMS[i][3] * ITEMS[i][4] * ITEMS[i][5] ** 2);
      order.forEach((i) => {
        const [, , , w, h, sc, rot] = ITEMS[i]; let s2 = sc, ok = null;
        for (let pass = 0; pass < 8 && !ok; pass++, s2 *= 0.92) {
          const r = Math.abs(rot) * Math.PI / 180, bw = (w * Math.cos(r) + h * Math.sin(r)) * s2, bh = (w * Math.sin(r) + h * Math.cos(r)) * s2;
          for (let t = 0; t < 2500 && !ok; t++) {
            const cx = XM + 20 + bw / 2 + R() * (W - XM - 40 - bw), cy = 14 + bh / 2 + R() * (H - 28 - bh);
            const rc = [cx - bw / 2, cy - bh / 2, cx + bw / 2, cy + bh / 2];
            const hit = (o, pad) => rc[0] < o[2] + pad && rc[2] > o[0] - pad && rc[1] < o[3] + pad && rc[3] > o[1] - pad;
            if (obs.some((o) => hit(o, 0)) || placed.some((o) => hit(o, 16))) continue;
            ok = { cx, cy, s: s2, rc };
          }
        }
        if (!ok) ok = { cx: 60 + i * 40, cy: 60, s: sc * 0.6, rc: [0, 0, 0, 0] };
        placed.push(ok.rc); pos[i] = ok;
      });
    };
    // Typewriter for the intro paragraph: scroll-driven, ends exactly when the dashboard finishes (T = 1).
    const bridge = wrap.querySelector(".hero-bridge");
    const reduceTw = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tu = [], tbg = [], twN = -1, twKey = null;
    const twSetup = () => {
      tu = [...bridge.querySelectorAll(".tw-u")];
      const idx = new Map(tu.map((u, i) => [u, i]));
      tbg = [...bridge.querySelectorAll(".tw-bg")].map((b) => [b, idx.get(b.previousElementSibling.querySelector(".tw-u"))]);
      twN = -1; twKey = tu[0];
    };
    const typeText = (T) => {
      if (!bridge) return;
      if (!tu.length || tu[0] !== twKey || !tu[0].isConnected) twSetup();
      const N = tu.length;
      const n = reduceTw ? N : Math.round(N * cl((T - 0.5) / 0.5));
      if (n === twN) return;
      const a = twN < 0 ? 0 : Math.min(n, twN), b = twN < 0 ? N : Math.max(n, twN);
      for (let i = a; i < b; i++) tu[i].style.opacity = i < n ? 1 : 0;
      tbg.forEach(([bg, i]) => (bg.style.opacity = i < n ? 1 : 0));
      twN = n;
    };
    const draw = () => {
      raf = 0;
      // Desktop-only effect: on phones the original hero stays untouched.
      if (window.innerWidth < 768) { slide.style.transform = ""; return; }
      const raw = force != null ? Number(force) * 0.8 : (scrollY - (wrapTop - 56)) / L;
      const T = cl(raw / 0.8);
      typeText(T);
      el.classList.toggle("hs-hov", T >= 0.8);
      const want = T >= 0.999 && vis; if (want !== liveOn) setLive(want);
      const sl = ez(cl((T - 0.47) / 0.24));
      slide.style.transform = `translate3d(0,${-DS * sl}px,0)`;
      const f = ez(cl((T - 0.5) / 0.22)), pp = cl((T - 0.5) / 0.24);
      frame.style.opacity = ez(cl((T - 0.58) / 0.14));
      nodes.forEach((n, i) => {
        const [k, x, y, w, h, , rot] = ITEMS[i], p = pos[i]; if (!p) return;
        const a = cl((T - 0.04 - i * 0.04) / 0.06), ap = ez(a);
        const fx = X0 - SH + (x + w / 2) * SD * K, fy = MIDY + (Y0 + (y + h / 2) * SD - MIDY) * K;
        const dx = (p.cx - fx) / (SD * K), dy = (p.cy - fy) / (SD * K);
        const sc0 = (p.s / (SD * K)) * (0.8 + 0.2 * ap), scl = sc0 + (1 - sc0) * f;
        n.style.opacity = a;
        n.style.transform = `translate(${dx * (1 - f)}px,${dy * (1 - f) + (1 - ap) * 40 * (1 - f)}px) rotate(${rot * (1 - f)}deg) scale(${scl})`;
        if (!liveOn || !cw) {
        if (TG[k]) { const t = TG[k]; n.querySelector(".n").textContent = (k === "k3" ? "+" : "") + Math.round(t[0] * cl((pp - 0.45) / 0.4)) + t[1]; n.querySelectorAll(".dl").forEach((d) => (d.style.strokeDashoffset = 1 - cl((pp - 0.6) / 0.3))); }
        if (k === "chart") { n.querySelectorAll(".bars i").forEach((bb, j) => { const c = cl((pp - 0.4 - j * 0.035) / 0.28); bb.style.transform = `scaleY(${c})`; bb.style.transformOrigin = "50% 100%"; const m = bb.querySelector("em"); if (m) m.style.opacity = c >= 1 ? 1 : 0; }); n.querySelectorAll(".line .dl").forEach((d, j) => { if (j === 0) d.style.strokeDashoffset = 1 - cl((pp - 0.5) / 0.35); else d.style.opacity = cl((pp - 0.7) / 0.1); }); }
        if (k === "doc") { n.querySelectorAll(".ln").forEach((l, j) => { l.style.transform = `scaleX(${cl((pp - 0.3 - j * 0.02) / 0.18)})`; l.style.transformOrigin = "0 50%"; }); const s = n.querySelector(".stamp"), c = cl((pp - 0.88) / 0.07); s.style.opacity = 0.8 * c; s.style.transform = `rotate(-12deg) scale(${1.9 - 0.9 * c})`; }
        if (k === "msgs") n.querySelectorAll(".m").forEach((m, j) => { const c = cl((pp - 0.55 - j * 0.07) / 0.07); m.style.opacity = c; m.style.transform = `translateY(${(1 - c) * 14}px)`; });
        if (k === "calls") n.querySelectorAll(".cr").forEach((m, j) => { const c = cl((pp - 0.7 - j * 0.06) / 0.07); m.style.opacity = c; m.style.transform = `translateY(${(1 - c) * 10}px)`; });
        if (k === "sheet") n.querySelectorAll(".rw").forEach((b2, j) => b2.querySelectorAll(".c").forEach((c) => (c.style.opacity = cl((pp - 0.6 - j * 0.06) / 0.08))));
        }
      });
      // cloud, then phone, then the data-flow
      const q = cl((T - 0.7) / 0.3);
      const co = cl((q - 0.05) / 0.2), ph = cl((q - 0.4) / 0.25);
      cloud.style.opacity = co; cloud.style.transform = `translateY(${(1 - ez(co)) * 24}px)`;
      phone.style.opacity = ph; phone.style.transform = `translateY(${(1 - ez(ph)) * 40}px) scale(.5)`;
      l1.style.strokeDashoffset = 1 - cl((q - 0.25) / 0.15); l2.style.strokeDashoffset = 1 - cl((q - 0.62) / 0.15);
      nd[0].style.opacity = cl((q - 0.22) / 0.05); nd[1].style.opacity = cl((q - 0.3) / 0.05); nd[2].style.opacity = cl((q - 0.6) / 0.05); nd[3].style.opacity = cl((q - 0.75) / 0.05);
      flow[0].style.opacity = cl((q - 0.42) / 0.08); flow[1].style.opacity = cl((q - 0.8) / 0.08);
      if (!liveOn || !cw) { pk1.textContent = Math.round(128 * cl((q - 0.75) / 0.2)); pk2.textContent = Math.round(94 * cl((q - 0.75) / 0.2)) + "%"; } if (liveOn) cw = true; pl1.style.strokeDashoffset = 1 - cl((q - 0.8) / 0.2);
      el.style.visibility = T < 0.005 ? "hidden" : "visible";
    };

    // ---- live loop: runs by itself once the dashboard is assembled (SAMPLE DATA only) ----
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cw = false, liveOn = false, vis = !reduce, tick = 0, ticker = 0, popGen = 0;
    const keyNode = (k) => nodes[ITEMS.findIndex((x) => x[0] === k)];
    const rnd = (a, b) => a + Math.random() * (b - a), ri = (a, b) => Math.round(rnd(a, b)), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const flash = (e) => { if (!e) return; e.classList.remove("hs-fl"); void e.offsetWidth; e.classList.add("hs-fl"); };
    const Ln = (w, c) => `<div class="ln ${c || ""}" style="width:${w}%"></div>`;
    const sl = (ms, gen) => new Promise((res, rej) => setTimeout(() => (gen === popGen ? res() : rej(new Error("stop"))), ms));
    const v = { tasks: 128, done: 94, chg: 12 };
    const BASE = [30, 46, 62, 40, 74, 88, 58, 70];
    const setTasks = () => { const n = keyNode("k1").querySelector(".n"); n.textContent = v.tasks; pk1.textContent = v.tasks; flash(n); };
    const dataTick = () => {
      tick++;
      v.tasks = clamp(v.tasks + ri(-3, 4), 108, 152); setTasks();
      v.done = clamp(v.done + ri(-2, 2), 86, 99); const n2 = keyNode("k2").querySelector(".n"); n2.textContent = v.done + "%"; pk2.textContent = v.done + "%"; flash(n2);
      v.chg = clamp(v.chg + ri(-4, 4), -4, 18); const n3 = keyNode("k3").querySelector(".n"); n3.textContent = (v.chg >= 0 ? "+" : "") + v.chg + "%"; flash(n3);
      keyNode("chart").querySelectorAll(".bars i").forEach((b, j) => { const r = clamp(rnd(0.55, 1.22), 0.5, 97 / BASE[j]); b.style.transition = "transform .9s ease"; b.style.transform = `scaleY(${r})`; const m = b.querySelector("em"); if (m) m.textContent = Math.round(BASE[j] * r) + "%"; });
      const cells = [...keyNode("sheet").querySelectorAll(".c:not(.hd)")];
      for (let q = 0; q < 3; q++) { const c = cells[ri(0, cells.length - 1)]; c.textContent = Math.random() < 0.5 ? String(ri(2, 99)) : rnd(1, 40).toFixed(1); flash(c); }
      if (tick % 2 === 0) keyNode("calls").querySelectorAll(".cr span").forEach((sp) => { const t = Math.random(); sp.innerHTML = t < 0.2 ? "&#10005; --" : (t < 0.6 ? "&#8601; " : "&#8599; ") + "0" + ri(0, 4) + ":" + String(ri(0, 59)).padStart(2, "0"); if (t >= 0.2) flash(sp); });
      if (tick % 2 === 1) {
        const chat = keyNode("msgs").querySelector(".chat"); if (!chat) return;
        const ms = [...chat.children], typ = ms[ms.length - 1], left = !(ms[ms.length - 2] && !ms[ms.length - 2].classList.contains("r"));
        const mk = (isLeft) => { const d = document.createElement("div"); d.className = "m hs-in" + (isLeft ? "" : " r"); d.innerHTML = isLeft ? `<u class="av"></u><div class="bub">${Ln(ri(40, 90))}${Ln(ri(30, 70))}</div>` : `<u class="av"></u><div class="bub y">${Ln(ri(40, 80), "wh")}</div>`; return d; };
        typ.replaceWith(mk(left)); const t2 = document.createElement("div"); t2.className = "m hs-in"; t2.innerHTML = '<u class="av"></u><div class="bub typ"><i></i><i></i><i></i></div>'; chat.appendChild(t2);
        while (chat.children.length > 4) chat.removeChild(chat.firstChild);
      }
    };
    const TITLES = ["Sprint 14 review", "Onboarding flow", "Invoice batch 08", "Client demo prep"], AMTS = ["6 tasks", "EUR 12,400", "3 days", "24 h"];
    const type = async (node, text, gen) => { node.textContent = ""; for (const ch of text) { node.textContent += ch; await sl(55, gen); } };
    const popLoop = async (gen) => {
      const pop = el.querySelector(".hs-pop"), dim = el.querySelector(".hs-dim"), f1 = pop.querySelector(".pv1"), f2 = pop.querySelector(".pv2"), bt = pop.querySelector(".pb");
      try {
        await sl(5000, gen);
        for (;;) {
          f1.textContent = ""; f2.textContent = ""; bt.classList.remove("hs-press"); dim.style.opacity = 1; pop.style.opacity = 1; pop.style.transform = "scale(1)";
          await sl(600, gen); await type(f1, TITLES[ri(0, 3)], gen); await sl(250, gen); await type(f2, AMTS[ri(0, 3)], gen); await sl(500, gen);
          bt.classList.add("hs-press"); await sl(350, gen);
          pop.style.opacity = 0; pop.style.transform = "scale(.92)"; dim.style.opacity = 0; await sl(450, gen);
          v.tasks += ri(2, 5); setTasks(); flash(keyNode("doc").querySelector(".stamp"));
          await sl(11000, gen);
        }
      } catch (e) { /* stopped */ }
    };
    const setLive = (on) => {
      liveOn = on; if (!on) cw = false; popGen++; clearInterval(ticker);
      const pop = el.querySelector(".hs-pop"), dim = el.querySelector(".hs-dim");
      if (pop) { pop.style.opacity = 0; pop.style.transform = "scale(.92)"; dim.style.opacity = 0; }
      if (on) { ticker = setInterval(dataTick, 1200); popLoop(popGen); }
      else ["msgs", "calls", "sheet", "chart"].forEach((k) => { keyNode(k).innerHTML = html[k]; });
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting && !reduce && !document.hidden; on(); });
    io.observe(stage);
    const vc = () => { vis = !document.hidden && !reduce && vis; on(); }; document.addEventListener("visibilitychange", vc);
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    layout(); draw();
    const rl = () => { layout(); on(); };
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", rl);
    const t1 = setTimeout(rl, 800), t2 = setTimeout(rl, 2500);
    return () => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); removeEventListener("scroll", on); removeEventListener("resize", rl); clearInterval(ticker); popGen++; io.disconnect(); document.removeEventListener("visibilitychange", vc); };
  }, []);
  const lx = (x) => x + 0;
  return (
    <div ref={root} aria-hidden="true" className="hs hidden md:block absolute inset-0 pointer-events-none overflow-hidden z-[25]" style={{ visibility: "hidden" }}>
      <div className="hs-sys" style={{ position: "absolute", left: 0, top: 0, width: 1366, height: 712, transformOrigin: "0 0" }}>
        <div className="hs-grp" style={{ position: "absolute", left: 0, top: 0, width: 1366, height: 712, transformOrigin: "0 0" }}>
        <div className="hs-dash" style={{ position: "absolute", left: X0, top: Y0, width: 1120, height: 580, transformOrigin: "0 0", transform: `scale(${SD})` }}>
          <div className="hs-frame" style={{ position: "absolute", inset: 0, border: "2px solid #111827", background: "#FAFAFA", opacity: 0 }}>
            <b style={{ position: "absolute", left: 20, top: 16, fontSize: 13, letterSpacing: ".2em" }}>DASHBOARD &middot; SAMPLE DATA</b>
          </div>
          {ITEMS.map(([k, x, y, w, h]) => (
            <div key={k} className={`hs-it w ${k[0] === "k" ? "kpi" : ""}`} style={{ left: x, top: y, width: w, height: h, opacity: 0, willChange: "transform, opacity" }} dangerouslySetInnerHTML={{ __html: html[k] }} />
          ))}
          <div className="hs-dim" style={{ position: "absolute", inset: 0, background: "rgba(17,24,39,.28)", opacity: 0, transition: "opacity .35s" }} />
          <div className="hs-pop" style={{ position: "absolute", left: 360, top: 190, width: 400, opacity: 0, transform: "scale(.92)" }}>
            <div className="pt">NEW TASK &middot; SAMPLE DATA</div>
            <div className="pf"><span>Title</span><b className="pv1" /></div>
            <div className="pf"><span>Estimate</span><b className="pv2" /></div>
            <div className="pb">SAVE</div>
          </div>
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
    </div>
  );
};
export default HeroSystem;
