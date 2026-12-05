import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import DeviceStage, { hasStage } from "./DeviceStage";

// Phones: the product cards as a touch carousel. Each card has a square visual slot
// (the same animated device stage the desktop stack uses, or the full square showcase image),
// then number, title, summary and a button. Native scroll-snap, so swiping is smooth and
// works the same in LTR and RTL. Animation of cards that are off screen is paused.
const WorksMobile = ({ items, title, caseLabel, cta, onOpenCase }) => {
  const track = useRef(null);
  const [active, setActive] = useState(0);
  const pad = (n) => String(n).padStart(2, "0");

  useEffect(() => {
    const el = track.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const cards = [...el.children];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(cards.indexOf(e.target)); }),
      { root: el, threshold: 0.6 }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [items.length]);

  const goTo = (i) => track.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });

  return (
    <div className="md:hidden pb-6">
      <div className="flex items-baseline justify-between border-b border-gray-900 pb-3 mb-5">
        <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-gray-900">{title}</h3>
        <span dir="ltr" className="text-[11px] font-mono font-bold tracking-[0.2em] text-gray-500">
          <span className="text-gray-900">{pad(active + 1)}</span> / {pad(items.length)}
        </span>
      </div>
      <div
        ref={track}
        className="wk-track -mx-6 flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollPaddingInline: "1.5rem", overscrollBehaviorX: "contain" }}
      >
        {items.map((c, i) => (
          <article
            key={c.id}
            data-active={i === active ? "" : undefined}
            className="wk-card snap-center shrink-0 w-[84%] max-w-[380px] bg-white border border-gray-900 flex flex-col"
          >
            <div className="relative aspect-square w-full overflow-hidden bg-gray-900 border-b border-gray-900">
              {hasStage(c.id) ? (
                <DeviceStage id={c.id} name={c.name} />
              ) : (
                <img src={c.image} alt={c.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
              )}
            </div>
            <div className="flex flex-col flex-1 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-yellow-300 shrink-0" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-gray-600">
                  {caseLabel} {c.no} · {c.status}
                </span>
              </div>
              <h4 className="font-serif italic text-[28px] leading-[1.1] text-gray-900 mb-3">{c.name}</h4>
              <p className="text-gray-600 text-[14px] leading-[1.65] line-clamp-3 mb-5">{c.summary}</p>
              <button
                type="button"
                onClick={() => onOpenCase(c.id)}
                className="mt-auto group inline-flex items-center justify-between w-full h-12 px-4 bg-gray-900 text-white text-[11px] font-mono font-bold uppercase tracking-[0.2em] active:bg-yellow-300 active:text-black transition-colors"
              >
                {cta}
                <ArrowUpRight size={16} className="rtl:-scale-x-100" />
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-5" role="tablist" aria-label={title}>
        {items.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`${pad(i + 1)} ${c.name}`}
            onClick={() => goTo(i)}
            className="h-6 flex items-center"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-gray-900" : "w-1.5 bg-gray-300"}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default WorksMobile;
