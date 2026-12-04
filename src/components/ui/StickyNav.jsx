import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useT } from "@/i18n/Localized";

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
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);

    // Hamburger: hide while scrolling down, show again on scroll up or near the top.
    useEffect(() => {
        let anchor = window.scrollY;
        const onScroll = () => {
            const y = window.scrollY;
            if (y < 80) { setHidden(false); anchor = y; return; }
            if (y > anchor + 24) { setHidden(true); anchor = y; }
            else if (y < anchor - 12) { setHidden(false); anchor = y; }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (inView) setOpen(false);
    }, [inView]);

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
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="hidden md:flex fixed top-0 inset-x-0 z-50 items-center gap-8 ps-12 pe-28 h-14 bg-[#FAFAFA]/90 backdrop-blur border-b border-gray-200 text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-gray-500"
            >
                <button type="button" onClick={() => onGoHome?.("hero")} className="text-gray-900 hover:text-yellow-600 transition-colors">
                    AA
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
            </motion.nav>

            {/* Mobile: hamburger (always on the physical left, clear of the language toggle) + drawer */}
            <button
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="md:hidden fixed top-2 z-[60] p-3 flex flex-col gap-[5px] bg-[#FAFAFA]/80 backdrop-blur border border-gray-200 transition-all duration-300"
                style={{ left: "0.5rem", opacity: hidden && !open ? 0 : 1, transform: hidden && !open ? "translateY(-70px)" : "none", pointerEvents: hidden && !open ? "none" : "auto" }}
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
                            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
                        />
                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ duration: 0.38, ease: [0.32, 0.72, 0, 1] }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={{ left: 0.5, right: 0 }}
                            onDragEnd={(_, info) => {
                                if (info.offset.x < -70 || info.velocity.x < -400) setOpen(false);
                            }}
                            style={{ left: 0, width: "min(82vw, 320px)", touchAction: "pan-y" }}
                            className="absolute top-0 bottom-0 bg-[#FAFAFA] border-r border-gray-900 shadow-[12px_0_40px_rgba(0,0,0,0.25)] px-6 pt-4 pb-8 flex flex-col"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-gray-400">AA</span>
                                <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="w-10 h-10 -mr-2 flex items-center justify-center text-2xl leading-none text-gray-900 active:bg-yellow-200">
                                    ×
                                </button>
                            </div>
                            <div className="mt-8 flex flex-col text-[13px] font-mono font-bold uppercase tracking-[0.2em] text-gray-900">
                                {[...viewItems.map((i) => ({ key: i.view, label: t(i.labelKey), run: () => onOpenView?.(i.view) })), { key: "contact", label: t("nav.contact"), run: () => onGoHome?.("contact") }].map((l, idx) => (
                                    <motion.button
                                        key={l.key}
                                        type="button"
                                        initial={{ opacity: 0, x: -18 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.4, delay: 0.12 + idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                                        onClick={go(l.run)}
                                        className="text-start py-4 border-b border-gray-200 active:bg-yellow-200"
                                    >
                                        {l.label}
                                    </motion.button>
                                ))}
                            </div>
                        </motion.aside>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default StickyNav;
