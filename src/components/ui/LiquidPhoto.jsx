import { useEffect, useRef } from "react";

// Demo: cursor "liquid" reveal. Top layer = the photo. Under it, the robot version (same pose/cutout). The mouse paints soft blobs
// into a mask; an SVG goo filter turns them into liquid edges; the mask fades so it heals back.
const NO_MASK = {};
const MASK_STYLE = {
  maskImage: "radial-gradient(ellipse 100% 100% at 50% 0%, black 80%, transparent 100%)",
  WebkitMaskImage: "radial-gradient(ellipse 100% 100% at 50% 0%, black 80%, transparent 100%)",
};

const LiquidPhoto = ({ src, under, alt, className, plain, priority }) => {
  const wrap = useRef(null), imgRef = useRef(null), cvs = useRef(null);
  useEffect(() => {
    const img = imgRef.current, canvas = cvs.current, box = wrap.current;
    if (!img || !canvas || !box) return;
    let raf = 0, scan = null, under_ = null, mask = null, m2 = null, m2ctx = null, mctx = null, ctx = null, W = 0, H = 0;
    const last = { x: -1, y: -1, active: false };
    const setup = () => {
      W = box.clientWidth; H = box.clientHeight;
      if (!W || !H || !img.naturalWidth) return;
      canvas.width = W; canvas.height = H;
      ctx = canvas.getContext("2d");
      mask = document.createElement("canvas"); mask.width = W; mask.height = H;
      mctx = mask.getContext("2d");
      m2 = document.createElement("canvas"); m2.width = W; m2.height = H; m2ctx = m2.getContext("2d");
      const u = new Image(); u.onload = () => { scan = u; }; u.src = under;
    };
    const blob = (x, y, r) => {
      const g = mctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)");
      mctx.fillStyle = g; mctx.beginPath(); mctx.arc(x, y, r, 0, Math.PI * 2); mctx.fill();
    };
    const move = (e) => {
      if (!mctx) return;
      const r = box.getBoundingClientRect();
      const k = r.width ? W / r.width : 1, kk = r.height ? H / r.height : 1;
      const x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * kk;
      if (x < -60 || y < -60 || x > W + 60 || y > H + 60) { last.active = false; return; }
      const px = last.active ? last.x : x, py = last.active ? last.y : y;
      const dist = Math.hypot(x - px, y - py);
      const steps = Math.max(1, Math.ceil(dist / 12));
      const rad = Math.min(W * 0.2, 70 + dist * 1.4);
      for (let i = 1; i <= steps; i++) blob(px + ((x - px) * i) / steps, py + ((y - py) * i) / steps, rad);
      until = performance.now() + 3500;
      last.x = x; last.y = y; last.active = true;
    };
    const lastSY = { v: window.scrollY };
    const onScroll = () => {
      if (!mctx) return;
      const sy = window.scrollY, d = Math.abs(sy - lastSY.v); lastSY.v = sy;
      if (plain || sy > 700) return;
      until = performance.now() + 3500;
      const y = Math.min(1, sy / 450) * H * 0.95;
      const rad = Math.max(70, W * 0.16);
      for (let x = -rad * 0.3; x <= W + rad * 0.3; x += rad * 0.55) blob(x, y, rad);
    };
    let vis = true, until = 0, cleared = false;
    const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; }, { rootMargin: "100px" });
    io.observe(box);
    const tick = () => {
      const now = performance.now();
      if (!vis || now > until) {
        if (!cleared && ctx) { ctx.clearRect(0, 0, W, H); mctx && mctx.clearRect(0, 0, W, H); cleared = true; }
        raf = requestAnimationFrame(tick); return;
      }
      cleared = false;
      if (ctx && mctx && scan) {
        mctx.globalCompositeOperation = "destination-out";
        mctx.fillStyle = "rgba(0,0,0,0.035)"; mctx.fillRect(0, 0, W, H);
        mctx.globalCompositeOperation = "source-over";
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(scan, 0, 0, W, H);
        ctx.globalCompositeOperation = "destination-in";
        m2ctx.clearRect(0, 0, W, H); m2ctx.filter = "url(#liquid-goo)"; m2ctx.drawImage(mask, 0, 0); m2ctx.filter = "none";
        ctx.drawImage(m2, 0, 0);
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => { setup(); };
    if (img.complete) start(); else img.addEventListener("load", start);
    window.addEventListener("mousemove", move);
    window.addEventListener("resize", setup);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); img.removeEventListener("load", start); window.removeEventListener("mousemove", move); window.removeEventListener("resize", setup); window.removeEventListener("scroll", onScroll); };
  }, [src, under, plain]);
  return (
    <div ref={wrap} className={`relative ${className || ""}`}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="liquid-goo" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="5" />
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
        </filter>
      </svg>
      <img ref={imgRef} src={src} fetchPriority={priority ? "high" : undefined} alt={alt} className={plain ? "w-full h-auto" : "w-full h-auto drop-shadow-2xl grayscale-[5%] contrast-110"} style={plain ? NO_MASK : MASK_STYLE} />
      <canvas ref={cvs} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" style={plain ? NO_MASK : MASK_STYLE} />
    </div>
  );
};

export default LiquidPhoto;
