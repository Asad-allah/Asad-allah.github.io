import { Children, useRef, useState, useCallback, useEffect } from "react";

/**
 * Phones: children become full-width panels in a native scroll-snap row with
 * short-bar page indicators. md and up: the wrapper disappears and the children
 * sit in whatever layout `className` describes, exactly as before.
 *
 * className   desktop layout classes (use md:/lg: prefixes)
 * labels      optional names per panel, shown under the bars on phones
 * peek        panels are 88% wide so the next one peeks in (good for cards)
 * disabled    phones: plain stacked block, no swipe (used while a case is open)
 * desktopExtra  extra node shown from md up only
 */
const SwipeRow = ({ className = "", labels = [], peek = false, disabled = false, desktopExtra = null, children }) => {
    const ref = useRef(null);
    const [active, setActive] = useState(0);
    const items = Children.toArray(children);

    const [height, setHeight] = useState(null);

    useEffect(() => { if (!disabled) onScrollRef.current && onScrollRef.current(); }, [disabled]);
    const onScrollRef = useRef(null);

    // Phones: the row is only as tall as the panel you are looking at, so short panels
    // (Degrees, a small skill group) do not leave an empty gap under them.
    useEffect(() => {
        const el = ref.current;
        if (disabled || !el) { setHeight(null); return undefined; }
        const panel = el.children[active];
        if (!panel) return undefined;
        const measure = () => {
            if (window.innerWidth >= 768) { setHeight(null); return; }
            setHeight(panel.offsetHeight + 4);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(panel);
        window.addEventListener("resize", measure);
        return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
    }, [active, disabled]);

    const onScroll = useCallback(() => {
        const el = ref.current;
        if (!el || !el.firstElementChild) return;
        const w = el.firstElementChild.getBoundingClientRect().width + 16;
        setActive(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / w))));
        // Quiet depth cue: the panel you are leaving or approaching fades and settles back slightly.
        for (const child of el.children) {
            const d = Math.min(1, Math.abs(child.offsetLeft - el.offsetLeft - 16 - el.scrollLeft) / (w || 1));
            child.style.opacity = String(1 - 0.5 * d);
            child.style.transform = `scale(${1 - 0.03 * d})`;
        }
    }, [items.length]);

    onScrollRef.current = onScroll;

    const goTo = (i) => {
        const el = ref.current;
        if (!el || !el.children[i]) return;
        el.scrollTo({ left: el.children[i].offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
    };

    const base = disabled
        ? "block md:block"
        : "flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-1 overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:snap-none";

    return (
        <>
            <div ref={ref} onScroll={disabled ? undefined : onScroll} style={height ? { height, transition: "height 250ms ease" } : undefined} className={`${base} items-start md:items-stretch ${className}`}>
                {items.map((child, i) => (
                    <div
                        key={child.key ?? i}
                        className={disabled ? "md:contents" : `snap-start snap-always shrink-0 origin-top will-change-transform ${peek ? "w-[90%]" : "w-full"} md:w-auto md:shrink md:contents`}
                    >
                        {child}
                    </div>
                ))}
                {desktopExtra}
            </div>

            {!disabled && items.length > 1 && (
                <div className="md:hidden mt-5 flex items-center gap-2" aria-hidden="true">
                    {items.map((_, i) => (
                        <button
                            key={i}
                            type="button"
                            tabIndex={-1}
                            onClick={() => goTo(i)}
                            className={`h-[3px] transition-all duration-300 ${i === active ? "w-8 bg-gray-900" : "w-4 bg-yellow-300"}`}
                        />
                    ))}
                    <span className="ml-2 text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-gray-500">
                        {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}{labels[active] ? ` · ${labels[active]}` : ""}
                    </span>
                </div>
            )}
        </>
    );
};

export default SwipeRow;
