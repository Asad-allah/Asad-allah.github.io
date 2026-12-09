import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "@/i18n/Localized";
import { useLang } from "@/i18n/LanguageContext";

// Desktop top bar links: home sections, then the inner pages, then contact.
const anchorItems = [
    { id: "situations", labelKey: "nav.situations" },
    { id: "work", labelKey: "nav.work" },
];
const viewItems = [
    { view: "cases", labelKey: "nav.caseStudies" },
    { view: "services", labelKey: "nav.services" },
    { view: "about", labelKey: "nav.about" },
];

const StickyNav = ({ onOpenView, onGoHome, inView = false }) => {
    const { t } = useT("nav");
    const { lang, toggleLang } = useLang();
    const ar = lang === "ar";
    const [atContact, setAtContact] = useState(false);
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [hiddenM, setHiddenM] = useState(false);

    // Top bar and hamburger: hide only after a real run of scrolling down (not from the first pixel),
    // show again at once on any scroll up, and always show near the top.
    const shown = useRef(true);
    useEffect(() => {
        let last = window.scrollY, down = 0, up = 0, raf = 0;
        const set = (h) => { if (shown.current === h) { shown.current = !h; setHidden(h); } };
        const run = () => {
            raf = 0;
            const y = window.scrollY, d = y - last; last = y;
            if (y < 100) { down = 0; up = 0; set(false); return; }
            if (d > 0) { up = 0; down += d; if (down > 140) set(true); }
            else if (d < 0) { down = 0; up += -d; if (up > 4) set(false); }
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(run); };
        const onFocus = () => { set(false); };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("focusin", onFocus);
        return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("focusin", onFocus); };
    }, []);
    // Mobile burger: unchanged behavior (hide while scrolling down, show on scroll up or near the top).
    useEffect(() => {
        let anchor = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            if (y < 80) { setHiddenM(false); anchor = y; return; }
            if (y > anchor + 8) { setHiddenM(true); anchor = y; }
            else if (y < anchor - 12) { setHiddenM(false); anchor = y; }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const slide = reduce ? "none" : "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease";
    const mounted = useRef(false);
    useEffect(() => { const t = setTimeout(() => { mounted.current = true; }, 1200); return () => clearTimeout(t); }, []);

    useEffect(() => {
        if (inView) setOpen(false);
    }, [inView]);

    // Which section is in view when the menu opens (drives the active marker)
    useEffect(() => {
        if (!open) return;
        const c = document.getElementById("contact");
        setAtContact(!!c && c.getBoundingClientRect().top < window.innerHeight * 0.5);
    }, [open]);

    // Lock page scroll while the menu is open
    useEffect(() => {
        if (!open) return;
        const prev = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        return () => { document.documentElement.style.overflow = prev; };
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    if (inView) return null;

    const go = (fn) => () => {
        setOpen(false);
        setTimeout(fn, 330);
    };
    const linkCls = "hover:text-gray-900 transition-colors";

    return (
        <>
            {/* Desktop: top bar */}
            <motion.nav
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: hidden ? 0 : 1, y: hidden ? -64 : 0 }}
                transition={mounted.current ? { duration: reduce ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] } : { delay: 0.4, duration: 0.5 }}
                style={{ pointerEvents: hidden ? "none" : "auto" }}
                className="top-nav hidden md:flex fixed top-0 inset-x-0 z-50 items-center gap-2 lg:gap-5 xl:gap-8 ps-4 lg:ps-8 xl:ps-12 pe-28 h-14 whitespace-nowrap bg-[#FAFAFA]/90 backdrop-blur border-b border-gray-200 text-[13px] rtl:text-[16px] font-mono font-extrabold rtl:font-black uppercase tracking-[0.25em] rtl:tracking-normal text-gray-800 max-xl:text-[11px] max-xl:tracking-[0.04em] lg:max-xl:tracking-[0.1em] max-xl:rtl:text-[14px]"
            >
                <button type="button" onClick={() => onGoHome?.("hero")} className="text-gray-900 hover:text-yellow-600 transition-colors">
                    <img src={`${import.meta.env.BASE_URL}images/brand/mark-light.svg`} alt="Asadallah" className="h-10 w-auto block" draggable="false" />
                </button>
                <span className="h-4 w-px bg-gray-300" />
                {anchorItems.map((i) => (
                    <button key={i.id} type="button" onClick={() => onGoHome?.(i.id)} className={linkCls}>
                        {t(i.labelKey)}
                    </button>
                ))}
                {viewItems.map((i) => (
                    <button key={i.view} type="button" onClick={() => onOpenView?.(i.view)} className={linkCls}>
                        {t(i.labelKey)}
                    </button>
                ))}
                <button type="button" onClick={() => onGoHome?.("contact")} className={linkCls}>
                    {t("nav.contact")}
                </button>
                <button type="button" onClick={() => onGoHome?.("book")} className="shrink-0 bg-yellow-300 text-gray-900 px-3 xl:px-4 py-1.5 border border-gray-900 hover:bg-gray-900 hover:text-yellow-300 transition-colors">
                    {t("nav.book")}
                </button>
            </motion.nav>

            {/* Mobile: hamburger sits opposite the language toggle (mirrored in Arabic); drawer opens from the same side */}
            <button
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="md:hidden fixed top-2 z-[60] p-3 flex flex-col gap-[5px] bg-[#FAFAFA]/80 backdrop-blur border border-gray-200 transition-all duration-300"
                style={{ ...(ar ? { right: "0.5rem" } : { left: "0.5rem" }), opacity: hiddenM && !open ? 0 : 1, transform: hiddenM && !open ? "translateY(-70px)" : "none", pointerEvents: hiddenM && !open ? "none" : "auto" }}
            >
                <span className="block w-5 h-[2px] bg-gray-900" />
                <span className="block w-5 h-[2px] bg-gray-900" />
                <span className="block w-5 h-[2px] bg-gray-900" />
            </button>
            <AnimatePresence>
                {open && (
                    <div className="md:hidden fixed inset-0 z-[80]" key="menu-root">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            onClick={() => setOpen(false)}
                            className="absolute inset-0 bg-black/45 backdrop-blur-[6px]"
                        />
                        <motion.aside
                            initial={{ clipPath: ar ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", x: ar ? 24 : -24 }}
                            animate={{ clipPath: "inset(0 0 0 0)", x: 0 }}
                            exit={{ clipPath: ar ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)", x: ar ? 24 : -24, transition: { duration: 0.42, ease: [0.76, 0, 0.24, 1] } }}
                            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={ar ? { left: 0, right: 0.4 } : { left: 0.4, right: 0 }}
                            onDragEnd={(_, info) => {
                                if (ar ? (info.offset.x > 70 || info.velocity.x > 400) : (info.offset.x < -70 || info.velocity.x < -400)) setOpen(false);
                            }}
                            style={{ ...(ar ? { right: 0 } : { left: 0 }), width: "min(90vw, 380px)", touchAction: "pan-y" }}
                            className={`absolute top-0 bottom-0 bg-[#FAFAFA] ${ar ? "border-l-2" : "border-r-2"} border-gray-900 px-6 pt-4 pb-7 flex flex-col overflow-hidden`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400">
                                    {ar ? "القائمة" : "Index"}
                                </span>
                                <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="relative w-10 h-10 -me-2 active:bg-yellow-200">
                                    <span className="absolute left-1/2 top-1/2 w-5 h-[2px] bg-gray-900 -translate-x-1/2 rotate-45" />
                                    <span className="absolute left-1/2 top-1/2 w-5 h-[2px] bg-gray-900 -translate-x-1/2 -rotate-45" />
                                </button>
                            </div>

                            <nav className="mt-6 flex flex-col" aria-label="Menu">
                                {[...viewItems.map((i) => ({ key: i.view, label: t(i.labelKey), run: () => onOpenView?.(i.view) })), { key: "contact", label: t("nav.contact"), run: () => onGoHome?.("contact"), active: atContact }, { key: "book", label: t("nav.book"), run: () => onGoHome?.("book") }].map((l, idx) => (
                                    <div key={l.key} className="overflow-hidden border-b border-gray-200">
                                        <motion.button
                                            type="button"
                                            initial={{ y: "110%" }}
                                            animate={{ y: 0 }}
                                            transition={{ duration: 0.7, delay: 0.28 + idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                            onClick={go(l.run)}
                                            className="group w-full flex items-baseline gap-4 py-4 text-start active:bg-yellow-100"
                                        >
                                            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-gray-400 w-6 shrink-0" dir="ltr">
                                                {String(idx + 1).padStart(2, "0")}
                                            </span>
                                            <span className={`relative leading-[1.1] text-gray-900 ${ar ? "text-[34px] font-bold" : "font-serif italic text-[38px]"}`}>
                                                <span className={l.active ? "[background:linear-gradient(transparent_72%,rgba(253,224,71,0.8)_72%)]" : ""}>{l.label}</span>
                                            </span>
                                            {l.active && <span className="ms-auto self-center w-2 h-2 bg-yellow-400 rounded-full shrink-0" />}
                                        </motion.button>
                                    </div>
                                ))}
                            </nav>

                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                className="mt-auto pt-8"
                            >
                                <span className="block text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400 mb-3">
                                    {ar ? "تواصل" : "Say hello"}
                                </span>
                                <a href="mailto:contact@asad-allah.com" dir="ltr" className="block text-[15px] font-medium text-gray-900 border-b-2 border-yellow-300 w-fit pb-0.5 mb-3 text-left">
                                    contact@asad-allah.com
                                </a>
                                <a href="https://wa.me/963992397741" target="_blank" rel="noreferrer" dir="ltr" className="block w-fit text-[13px] font-mono text-gray-600 mb-6 text-left">
                                    WhatsApp +963 992397741
                                </a>
                                <button
                                    type="button"
                                    onClick={toggleLang}
                                    dir="ltr"
                                    aria-label="Language"
                                    className="inline-flex items-center text-[11px] font-mono font-bold tracking-[0.2em] border border-gray-900"
                                >
                                    <span className={`px-4 py-2 ${!ar ? "bg-gray-900 text-white" : "text-gray-500"}`}>EN</span>
                                    <span className={`px-4 py-2 ${ar ? "bg-gray-900 text-white" : "text-gray-500"}`} style={{ fontFamily: '"IBM Plex Sans Arabic", sans-serif' }}>عربي</span>
                                </button>
                            </motion.div>
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default StickyNav;
