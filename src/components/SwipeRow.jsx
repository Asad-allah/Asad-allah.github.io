import { Children, createContext, useContext, useRef, useState, useCallback, useEffect, useMemo } from "react";

const PinCtx = createContext(null);
const STEP_VH = 42; // scroll runway per item-to-item move, in vh

/**
 * Phones: pins its content (section header + carousel) to the screen while the page scrolls.
 * Vertical scroll over the runway drives the carousel inside sideways. The runway is
 * (items - 1) * STEP_VH, then the page continues. md and up: no box at all, nothing changes.
 */
export const PinScope = ({ steps = 2, disabled = false, className = "", children }) => {
    const outer = useRef(null);
    const inner = useRef(null);
    const subs = useRef(new Set());
    const [phone, setPhone] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(max-width: 767px)");
        const on = () => setPhone(mq.matches);
        on();
        mq.addEventListener("change", on);
        return () => mq.removeEventListener("change", on);
    }, []);

    const active = phone && !disabled;

    const geometry = useCallback(() => {
        const o = outer.current, i = inner.current;
        if (!o || !i) return null;
        const top = o.getBoundingClientRect().top + window.scrollY;
        return { top, run: Math.max(1, o.offsetHeight - i.offsetHeight) };
    }, []);

    useEffect(() => {
        if (!active) return undefined;
        let raf = 0;
        const calc = () => {
            raf = 0;
            const g = geometry();
            if (!g) return;
            const p = Math.max(0, Math.min(1, (window.scrollY - g.top) / g.run));
            subs.current.forEach((f) => f(p));
        };
        const kick = () => { if (!raf) raf = requestAnimationFrame(calc); };
        window.addEventListener("scroll", kick, { passive: true });
        window.addEventListener("resize", kick);
        calc();
        return () => { window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
    }, [active, geometry]);

    const ctx = useMemo(() => ({
        subscribe: (f) => { subs.current.add(f); return () => subs.current.delete(f); },
        scrollToProgress: (p) => { const g = geometry(); if (g) window.scrollTo({ top: g.top + p * g.run, behavior: "instant" }); },
    }), [geometry]);

    if (disabled) return <div className={className}>{children}</div>;

    return (
        <PinCtx.Provider value={active ? ctx : null}>
            <div ref={outer} style={{ "--pin-h": `calc(100svh + ${Math.max(0, steps - 1) * STEP_VH}vh)` }} className="h-[var(--pin-h)] md:contents">
                <div ref={inner} className={`sticky top-0 h-[100svh] flex flex-col justify-start pt-8 overflow-hidden md:static md:block md:h-auto md:overflow-visible ${className}`}>
                    {children}
                </div>
            </div>
        </PinCtx.Provider>
    );
};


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
    const pin = useContext(PinCtx);
    const pinned = !!pin && !disabled && items.length > 1;
    const st = useRef({ cur: 0, target: 0, raf: 0, set: 0, touch: 0 });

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

    // ---- pinned mode: scroll progress -> eased sideways position ----
    const leftOf = (i) => { const el = ref.current; return el.children[i].offsetLeft - el.offsetLeft - 16; };
    const maxLeft = () => { const el = ref.current; return el.scrollWidth - el.clientWidth; };
    const posToLeft = (pos) => {
        const n = items.length;
        const k = Math.max(0, Math.min(n - 2, Math.floor(pos)));
        const f = Math.max(0, Math.min(1, pos - k));
        return Math.min(maxLeft(), leftOf(k) + (leftOf(k + 1) - leftOf(k)) * f);
    };
    useEffect(() => {
        if (!pinned) return undefined;
        const n = items.length;
        const S = st.current;
        const paint = () => {
            const el = ref.current;
            if (!el) return;
            const d = S.target - S.cur;
            if (S.touch) { S.cur = el.scrollLeft; S.raf = requestAnimationFrame(paint); return; }
            S.cur = Math.abs(d) < 0.4 ? S.target : S.cur + d * 0.16;
            el.scrollLeft = S.cur; if (el.scrollTop) el.scrollTop = 0;
            const w = (el.firstElementChild.getBoundingClientRect().width + 16) || 1;
            for (const child of el.children) {
                const dd = Math.min(1, Math.abs(child.offsetLeft - el.offsetLeft - 16 - S.cur) / w);
                child.style.opacity = String(1 - 0.45 * dd);
                child.style.transform = `scale(${1 - 0.03 * dd})`;
            }
            setActive(Math.max(0, Math.min(n - 1, Math.round(S.cur / w))));
            S.raf = S.cur === S.target ? 0 : requestAnimationFrame(paint);
        };
        const unsub = pin.subscribe((p) => {
            if (!ref.current) return;
            const x = p * (n - 1);
            const k = Math.min(Math.floor(x), n - 2);
            const f = x - k;
            const t = Math.max(0, Math.min(1, (f - 0.2) / 0.6));
            const e = t * t * (3 - 2 * t); // each item rests in view, then eases to the next
            S.target = posToLeft(k + e);
            if (!S.raf) S.raf = requestAnimationFrame(paint);
        });
        return () => { unsub(); cancelAnimationFrame(S.raf); S.raf = 0; };
    }, [pinned, items.length]);

    // Touch fallback: a sideways swipe moves the page scroll to the matching spot.
    const onPinnedScroll = () => {
        const el = ref.current, S = st.current;
        if (!el || Math.abs(el.scrollLeft - S.cur) < 3 || !S.touch) return;
        const w = (el.children[1].offsetLeft - el.children[0].offsetLeft) || 1;
        const pos = Math.max(0, Math.min(items.length - 1, el.scrollLeft / w));
        const k = Math.min(Math.floor(pos), items.length - 2);
        const e = pos - k;
        S.cur = el.scrollLeft;
        pin.scrollToProgress((k + 0.2 + 0.6 * e) / (items.length - 1));
    };
    const touching = (v) => () => {
        const S = st.current, el = ref.current;
        if (v) { S.touch = 1; S.startLeft = el.scrollLeft; return; }
        S.touch = 0;
        // release: settle on the nearest panel in the direction of the drag
        const w = (el.children[1].offsetLeft - el.children[0].offsetLeft) || 1;
        const pos = el.scrollLeft / w, dir = el.scrollLeft - (S.startLeft || 0);
        const n = items.length;
        const idx = Math.max(0, Math.min(n - 1, dir > 0 ? Math.ceil(pos - 0.3) : dir < 0 ? Math.floor(pos + 0.3) : Math.round(pos)));
        S.cur = el.scrollLeft;
        pin.scrollToProgress(idx / (n - 1));
    };

    const goTo = (i) => {
        const el = ref.current;
        if (!el || !el.children[i]) return;
        el.scrollTo({ left: el.children[i].offsetLeft - el.offsetLeft - 16, behavior: "smooth" });
    };

    const base = disabled
        ? "block md:block"
        : pinned
        ? "flex gap-4 overflow-x-auto overflow-y-hidden -mx-4 px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible"
        : "flex gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-1 overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:snap-none";

    return (
        <>
            <div ref={ref} onScroll={disabled ? undefined : pinned ? onPinnedScroll : onScroll} onTouchStart={pinned ? touching(true) : undefined} onTouchEnd={pinned ? touching(false) : undefined} onTouchCancel={pinned ? touching(false) : undefined} style={height ? { height, transition: "height 250ms ease" } : undefined} className={`${base} items-start md:items-stretch ${className}`}>
                {items.map((child, i) => (
                    <div
                        key={child.key ?? i}
                        className={disabled ? "md:contents" : `${pinned ? "" : "snap-start snap-always"} shrink-0 origin-top will-change-transform ${peek ? "w-[90%]" : "w-full"} md:w-auto md:shrink md:contents`}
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
