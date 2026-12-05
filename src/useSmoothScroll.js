import { useEffect } from "react";
import Lenis from "lenis";
import { frame, cancelFrame } from "framer-motion";

// Demo: Lenis smooth wheel scrolling on desktop only, driven by Motion's frame loop.
// Off on phones/touch and when the visitor prefers reduced motion. Direction-agnostic, so RTL is unaffected.
export default function useSmoothScroll() {
  useEffect(() => {
    const ok = window.matchMedia("(min-width: 768px) and (not (pointer: coarse))").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ok) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true });
    window.__lenis = lenis;
    const update = ({ timestamp }) => lenis.raf(timestamp);
    frame.update(update, true);
    return () => { cancelFrame(update); lenis.destroy(); delete window.__lenis; };
  }, []);
}
