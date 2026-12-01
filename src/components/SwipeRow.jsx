import { Children, createContext, useContext, useRef, useState, useCallback, useEffect, useMemo } from "react";

const PinCtx = createContext(null);
// Right-to-left tracks: the browser counts scrollLeft backwards (0 at the right end, then negative).
// These helpers give every position in "distance from the start edge", the same in both directions.
const isRtl = (el) => getComputedStyle(el).direction === "rtl";
const getSL = (el) => (isRtl(el) ? -el.scrollLeft : el.scrollLeft);
const setSL = (el, v) => { el.scrollLeft = isRtl(el) ? -v : v; };
const lpos = (el, c) => (isRtl(el) ? el.clientWidth - (c.offsetLeft - el.offsetLeft) - c.offsetWidth : c.offsetLeft - el.offsetLeft);
const MAX_ZOOM = 1.32; // pinned screens grow (text and width) to fill the phone, never past this
const HOLD_START_VH = 18; // the first item rests pinned for a moment before the carousel moves
const HOLD_END_VH = 55; // the last item stays pinned so it can be read before the page continues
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
    const measurers = useRef(new Set());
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
        const a = i.offsetHeight * HOLD_START_VH / 100, z = i.offsetHeight * HOLD_END_VH / 100;
        return { top, a, run: Math.max(1, o.offsetHeight - i.offsetHeight - a - z) };
    }, []);

    useEffect(() => {
        if (!active) return undefined;
        let raf = 0;
        const calc = () => {
            raf = 0;
            const g = geometry();
            if (!g) return;
            const p = Math.max(0, Math.min(1, (window.scrollY - g.top - g.a) / g.run));
            subs.current.forEach((f) => f(p));
        };
        // Never rest between two cards: once scrolling stops (and no finger is down), if the
        // carousel is mid-move, finish the move to the nearest card.
        let idle = 0, down = 0;
        const settle = () => {
            const g = geometry();
            if (!g || down || steps < 2) return;
            const p = (window.scrollY - g.top - g.a) / g.run;
            if (p <= 0 || p >= 1) return;
            const x = p * (steps - 1), k = Math.min(Math.floor(x), steps - 2), f = x - k;
            if (f <= 0.2 || f >= 0.8) return; // already resting on a card
            const to = (k + (f < 0.5 ? 0 : 1)) / (steps - 1);
            window.scrollTo({ top: g.top + g.a + to * g.run, behavior: "smooth" });
        };
        const kick = () => { if (!raf) raf = requestAnimationFrame(calc); clearTimeout(idle); idle = setTimeout(settle, 140); };
        const dn = () => { down = 1; clearTimeout(idle); };
        const up = () => { down = 0; clearTimeout(idle); idle = setTimeout(settle, 140); };
        window.addEventListener("touchstart", dn, { passive: true });
        window.addEventListener("touchend", up, { passive: true });
        window.addEventListener("touchcancel", up, { passive: true });
        window.addEventListener("scroll", kick, { passive: true });
        window.addEventListener("resize", kick);
        calc();
        return () => { clearTimeout(idle); window.removeEventListener("touchstart", dn); window.removeEventListener("touchend", up); window.removeEventListener("touchcancel", up); window.removeEventListener("scroll", kick); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
    }, [active, geometry, steps]);

    const ctx = useMemo(() => ({
        subscribe: (f) => { subs.current.add(f); return () => subs.current.delete(f); },
        measurers: measurers.current,
        scrollToProgress: (p) => { const g = geometry(); if (g) window.scrollTo({ top: g.top + g.a + p * g.run, behavior: "instant" }); },
    }), [geometry]);

    const fit = useRef(null);
    const pinCtx = useMemo(() => ({ measurers: measurers.current }), []);
    // If a pinned screen is taller than the phone, scale it down a little so nothing is cut off.
    useEffect(() => {
        const box = fit.current, host = inner.current;
        if (!active || !box || !host) { if (box) { box.style.transform = ""; box.style.width = ""; box.style.maxWidth = ""; box.style.marginLeft = ""; box.style.marginRight = ""; } return undefined; }
        // Solve for the zoom: the largest scale where the pinned screen, laid out at width/scale, still
        // fits. Text re-wraps as the width changes, so this is a fixed-point search (not a one-shot
        // measure), done synchronously so nothing animates or feeds back into the observers.
        let cur = 0, busy = false;
        const reset = () => { box.style.transform = ""; box.style.width = ""; box.style.maxWidth = ""; box.style.marginLeft = ""; box.style.marginRight = ""; };
        const layout = (sc) => {
            box.style.width = sc !== 1 ? `${100 / sc}%` : "";
            box.style.maxWidth = sc !== 1 ? "none" : ""; box.style.marginLeft = sc !== 1 ? "0" : ""; box.style.marginRight = sc !== 1 ? "0" : "";
            pinCtx.measurers.forEach((m) => m());
            return box.offsetHeight;
        };
        const paint = (sc, h, avail) => {
            const off = Math.max(0, (host.clientHeight - h * sc) / 2);
            box.style.transformOrigin = getComputedStyle(box).direction === "rtl" ? "top right" : "top left";
            box.style.transform = `translateY(${off}px)${sc !== 1 ? ` scale(${sc})` : ""}`;
        };
        const apply = () => {
            if (busy) return;
            busy = true;
            reset();
            const avail = host.clientHeight - 12;
            let lo = 0.72, hi = MAX_ZOOM, best = lo, bestH = layout(lo);
            if (layout(hi) * hi <= avail) { best = hi; bestH = layout(hi); }
            else {
                for (let k = 0; k < 9; k++) {
                    const mid = (lo + hi) / 2, h = layout(mid);
                    if (h * mid <= avail) { lo = mid; best = mid; bestH = h; } else hi = mid;
                }
            }
            best = Math.round(best * 200) / 200;
            if (cur && Math.abs(best - cur) < 0.011) best = cur; // ignore tiny differences
            cur = best;
            bestH = layout(best);
            paint(best, bestH, avail);
            busy = false;
        };
        apply();
        const ro = new ResizeObserver(apply);
        ro.observe(box); ro.observe(host);
        return () => ro.disconnect();
    }, [active]);

    if (disabled) return <div className={className}>{children}</div>;

    return (
        <PinCtx.Provider value={active ? ctx : null}>
            <div ref={outer} style={{ "--pin-h": `calc(100svh + ${Math.max(0, steps - 1) * STEP_VH + HOLD_START_VH + HOLD_END_VH}vh)` }} className="h-[var(--pin-h)] md:contents">
                <div ref={inner} className="sticky top-0 h-[100svh] overflow-hidden md:static md:block md:h-auto md:overflow-visible md:contents">
                    <div ref={fit} className={className}>
                        {children}
                    </div>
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
        const kids = [...el.children];
        const panel = kids[active];
        if (!panel) return undefined;
        const measure = () => {
            if (window.innerWidth >= 768) { setHeight(null); return; }
            // Pinned: one fixed height (tallest panel) so nothing below or above ever moves.
            const h = (pinned ? Math.max(...kids.map((k) => k.offsetHeight)) : panel.offsetHeight) + 4;
            if (pinned) el.style.height = `${h}px`; // sync, so the zoom solver sees it at once
            setHeight(h);
        };
        measure();
        if (pinned) pin.measurers.add(measure);
        const ro = new ResizeObserver(measure);
        (pinned ? kids : [panel]).forEach((k) => ro.observe(k));
        window.addEventListener("resize", measure);
        return () => { ro.disconnect(); if (pinned) pin.measurers.delete(measure); window.removeEventListener("resize", measure); };
    }, [pinned ? 0 : active, disabled, pinned]);

    const onScroll = useCallback(() => {
        const el = ref.current;
        if (!el || !el.firstElementChild) return;
        const w = el.firstElementChild.getBoundingClientRect().width + 16;
        setActive(Math.max(0, Math.min(items.length - 1, Math.round(getSL(el) / w))));
        // Quiet depth cue: the panel you are leaving or approaching fades and settles back slightly.
        for (const child of el.children) {
            const d = Math.min(1, Math.abs(lpos(el, child) - (peek ? Math.max(16, (el.clientWidth - child.offsetWidth) / 2) : 16) - getSL(el)) / (w || 1));
            child.style.opacity = String(1 - 0.5 * d);
            child.style.transform = `scale(${1 - 0.03 * d})`;
        }
    }, [items.length]);

    onScrollRef.current = onScroll;

    // ---- pinned mode: scroll progress -> eased sideways position ----
    const off = (c) => (peek ? Math.max(16, (ref.current.clientWidth - c.offsetWidth) / 2) : 16);
    const leftOf = (i) => { const el = ref.current; return Math.max(0, lpos(el, el.children[i]) - off(el.children[i])); };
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
        const paint = (now) => {
            const el = ref.current;
            if (!el) return;
            const dt = Math.min(0.05, ((now || performance.now()) - (S.t || (now || performance.now()) - 16)) / 1000);
            S.t = now || performance.now();
            if (S.drag) { S.cur = getSL(el); S.last = getSL(el); S.raf = requestAnimationFrame(paint); return; }
            const w = (el.firstElementChild.getBoundingClientRect().width + 16) || 1;
            const d = S.target - S.cur;
            // eased follow, capped to about 2.4 panels per second so a fast fling never blinks past panels
            const step = Math.min(Math.abs(d) * (1 - Math.exp(-dt * 9)), w * 2.4 * dt);
            S.cur = Math.abs(d) < 0.5 ? S.target : S.cur + Math.sign(d) * step;
            setSL(el, S.cur); S.last = getSL(el); if (el.scrollTop) el.scrollTop = 0;
            for (const child of el.children) {
                const dd = Math.min(1, Math.abs(lpos(el, child) - (peek ? Math.max(16, (el.clientWidth - child.offsetWidth) / 2) : 16) - S.cur) / w);
                child.style.opacity = String(1 - 0.85 * dd);
                child.style.transform = `scale(${1 - 0.03 * dd})`;
            }
            setActive(S.cur >= maxLeft() - 2 ? n - 1 : Math.max(0, Math.min(n - 1, Math.round(S.cur / w))));
            if (S.cur === S.target) { S.raf = 0; S.t = 0; } else S.raf = requestAnimationFrame(paint);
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

    // Direct swipe on the track (pinned mode). touch-action: pan-y hands every sideways move to us,
    // so the track follows the finger 1:1 with no native scroll fighting the page scroll.
    // Vertical touches are ignored here and stay with the page.
    useEffect(() => {
        const el = ref.current;
        if (!pinned || !el) return undefined;
        const n = items.length, S = st.current;
        const stepW = () => Math.abs(el.children[1].offsetLeft - el.children[0].offsetLeft) || 1;
        const fade = (cur, w) => {
            for (const child of el.children) {
                const dd = Math.min(1, Math.abs(lpos(el, child) - (peek ? Math.max(16, (el.clientWidth - child.offsetWidth) / 2) : 16) - cur) / w);
                child.style.opacity = String(1 - 0.85 * dd);
                child.style.transform = `scale(${1 - 0.03 * dd})`;
            }
        };
        const start = (e) => {
            const t = e.touches[0];
            S.tx = t.clientX; S.ty = t.clientY; S.axis = 0; S.base = getSL(el); S.cur = getSL(el); S.dir = isRtl(el) ? -1 : 1;
            S.vx = 0; S.lt = performance.now(); S.lx = t.clientX;
        };
        const move = (e) => {
            const t = e.touches[0];
            const dx = t.clientX - S.tx, dy = t.clientY - S.ty;
            if (!S.axis) {
                if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
                S.axis = Math.abs(dx) > Math.abs(dy) * 1.2 ? "h" : "v";
                if (S.axis === "h") { S.drag = 1; S.startIdx = Math.round(S.base / stepW()); }
            }
            if (S.axis !== "h") return;
            if (e.cancelable) e.preventDefault();
            const now = performance.now();
            const inst = (t.clientX - S.lx) / Math.max(1, now - S.lt);
            S.vx = S.vx * 0.6 + inst * 0.4; S.lt = now; S.lx = t.clientX;
            const w = stepW();
            S.cur = Math.max(0, Math.min(maxLeft(), S.base - dx * S.dir));
            setSL(el, S.cur); S.last = getSL(el);
            fade(S.cur, w);
            setActive(Math.max(0, Math.min(n - 1, Math.round(S.cur / w))));
            const pos = S.cur / w, k = Math.min(Math.floor(pos), n - 2);
            pin.scrollToProgress((k + 0.2 + 0.6 * (pos - k)) / (n - 1));
        };
        const end = () => {
            if (S.axis !== "h") { S.axis = 0; return; }
            S.axis = 0; S.drag = 0;
            const w = stepW();
            let idx = Math.round(S.cur / w);
            if (Math.abs(S.vx) > 0.35) idx = S.startIdx + (S.vx * S.dir < 0 ? 1 : -1);
            idx = Math.max(0, Math.min(n - 1, Math.max(S.startIdx - 1, Math.min(S.startIdx + 1, idx))));
            pin.scrollToProgress(idx / (n - 1));
        };
        el.addEventListener("touchstart", start, { passive: true });
        el.addEventListener("touchmove", move, { passive: false });
        el.addEventListener("touchend", end, { passive: true });
        el.addEventListener("touchcancel", end, { passive: true });
        return () => { el.removeEventListener("touchstart", start); el.removeEventListener("touchmove", move); el.removeEventListener("touchend", end); el.removeEventListener("touchcancel", end); };
    }, [pinned, items.length]);

    const goTo = (i) => {
        const el = ref.current;
        if (!el || !el.children[i]) return;
        { const v = Math.max(0, lpos(el, el.children[i]) - (peek ? Math.max(16, (el.clientWidth - el.children[i].offsetWidth) / 2) : 16)); el.scrollTo({ left: isRtl(el) ? -v : v, behavior: "smooth" }); }
    };

    const base = disabled
        ? "block md:block"
        : pinned
        ? "flex gap-4 overflow-x-auto overflow-y-hidden touch-pan-y -mx-4 px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible"
        : "flex gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-px-4 -mx-4 px-4 pb-1 overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:snap-none";

    return (
        <>
            <div ref={ref} onScroll={disabled || pinned ? undefined : onScroll} style={height ? (pinned ? { height } : { height, transition: "height 250ms ease" }) : undefined} className={`${base} items-start md:items-stretch ${className}`}>
                {items.map((child, i) => (
                    <div
                        key={child.key ?? i}
                        className={disabled ? "md:contents" : `${pinned ? "" : peek ? "snap-center snap-always" : "snap-start snap-always"} ${peek && i === 0 ? "ml-[5%] md:ml-0" : ""} ${peek && i === items.length - 1 ? "mr-[5%] md:mr-0" : ""} shrink-0 origin-top will-change-transform ${peek ? "w-[90%]" : "w-full"} md:w-auto md:shrink md:contents`}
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
                        <bdi dir="ltr">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</bdi>{labels[active] ? ` · ${labels[active]}` : ""}
                    </span>
                </div>
            )}
        </>
    );
};

export default SwipeRow;
