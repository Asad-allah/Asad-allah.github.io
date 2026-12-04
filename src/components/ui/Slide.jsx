import { useLayoutEffect, useRef } from "react";

// A home "slide". All slides except the last stick once they have fully scrolled
// through (their bottom edge meets the bottom of the screen, or their top for a short
// slide), so the next slide slides over them as a clearly new section. Positional only:
// no scroll hijacking, no JS on scroll, transforms untouched.
const Slide = ({ as: Tag = "section", id, z = 1, last = false, first = false, className = "", children }) => {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || last) return;
    const set = () => {
      const vh = window.innerHeight;
      el.style.top = `${Math.min(0, Math.round(vh - el.offsetHeight))}px`;
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    window.addEventListener("resize", set);
    return () => { ro.disconnect(); window.removeEventListener("resize", set); };
  }, [last]);
  return (
    <Tag
      ref={ref}
      id={id}
      data-slide=""
      style={{ zIndex: z }}
      className={`${last ? "relative" : "sticky"} min-h-[100svh] bg-[#FAFAFA] ${first ? "" : "border-t-2 border-gray-900 shadow-[0_-24px_40px_-24px_rgba(17,24,39,0.35)]"} ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Slide;
