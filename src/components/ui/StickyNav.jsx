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

    useEffect(() => {
        if (inView) setOpen(false);
    }, [inView]);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    if (inView) return null;

    const go = (fn) => () => {
        setOpen(false);
        fn();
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

            {/* Mobile: side hamburger + drawer */}
            <button
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                className="md:hidden fixed top-2 z-[60] p-3 flex flex-col gap-[5px] bg-[#FAFAFA]/80 backdrop-blur border border-gray-200"
                style={{ insetInlineStart: "0.5rem" }}
            >
                <span className="block w-5 h-[2px] bg-gray-900" />
                <span className="block w-5 h-[2px] bg-gray-900" />
                <span className="block w-5 h-[2px] bg-gray-900" />
            </button>
            <AnimatePresence>
                {open && (
                    <>
                        <motion.div
                            key="scrim"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            className="md:hidden fixed inset-0 z-[80] bg-black/40"
                        />
                        <motion.aside
                            key="drawer"
                            initial={{ x: "var(--from)" }}
                            animate={{ x: 0 }}
                            exit={{ x: "var(--from)" }}
                            transition={{ duration: 0.28, ease: "easeOut" }}
                            style={{ "--from": document.documentElement.dir === "rtl" ? "100%" : "-100%", insetInlineStart: 0 }}
                            className="md:hidden fixed top-0 bottom-0 z-[90] w-[78%] max-w-[300px] bg-[#FAFAFA] border-e border-gray-900 px-6 pt-5 flex flex-col"
                        >
                            <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="self-end text-2xl leading-none text-gray-900 p-2 -me-2">
                                ×
                            </button>
                            <div className="mt-6 flex flex-col text-[13px] font-mono font-bold uppercase tracking-[0.2em] text-gray-900">
                                {viewItems.map((i) => (
                                    <button
                                        key={i.view}
                                        type="button"
                                        onClick={go(() => onOpenView?.(i.view))}
                                        className="text-start py-4 border-b border-gray-200 active:bg-yellow-200"
                                    >
                                        {t(i.labelKey)}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={go(() => onGoHome?.("contact"))}
                                    className="text-start py-4 border-b border-gray-200 active:bg-yellow-200"
                                >
                                    {t("nav.contact")}
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default StickyNav;
