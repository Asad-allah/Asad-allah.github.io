import { motion, useScroll, useSpring } from "framer-motion";
import { useState, useEffect } from "react";
import { useT } from "@/i18n/Localized";

const anchorItems = [
    { id: "hero", labelKey: "nav.intro", href: "#" },
    { id: "situations", labelKey: "nav.situations", href: "#situations" },
    { id: "work", labelKey: "nav.work", href: "#work" },
    { id: "contact", labelKey: "nav.contact", href: "#contact" },
];

// Inner views, opened as click-through pages
const viewItems = [
    { view: "cases", labelKey: "nav.caseStudies" },
    { view: "services", labelKey: "nav.services" },
    { view: "about", labelKey: "nav.about" },
];

const linkClass = (active) =>
    `nav-link transition-all duration-300 origin-left flex items-center gap-2 text-left ${active
        ? "text-yellow-400 font-bold scale-110 translate-x-2"
        : "hover:text-white hover:translate-x-1"
    }`;

const StickyNav = ({ onOpenView, onGoHome, inView = false }) => {
    const { t } = useT("nav");
    const [activeSection, setActiveSection] = useState("hero");

    // Scroll progress bar
    const { scrollYProgress } = useScroll();
    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Handle Active State on Scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = anchorItems.map(item => item.id);
            const scrollPosition = window.scrollY + 200; // Offset

            for (const section of sections) {
                if (section === "hero" && window.scrollY < 400) {
                    setActiveSection("hero");
                    break;
                }
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
        {/* Top bar for phones and laptops: the inner pages (Case Studies, Services, About) must stay reachable below 1700px. */}
        {!inView && (
        <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="fixed top-0 inset-x-0 z-50 flex min-[1700px]:hidden items-center justify-start gap-3 min-[520px]:gap-5 pl-4 pr-[92px] min-[520px]:pl-5 py-4 text-[9px] min-[520px]:text-[10px] font-mono tracking-[0.1em] min-[520px]:tracking-[0.2em] uppercase whitespace-nowrap text-gray-400 mix-blend-difference"
        >
            {viewItems.map((item) => (
                <button
                    key={item.view}
                    type="button"
                    onClick={() => onOpenView?.(item.view)}
                    className="hover:text-white transition-colors"
                >
                    {t(item.labelKey)}
                </button>
            ))}
            <a
                href="#contact"
                onClick={(e) => {
                    if (!onGoHome) return;
                    e.preventDefault();
                    onGoHome("contact");
                }}
                className="hover:text-white transition-colors"
            >
                {t("nav.contact")}
            </a>
        </motion.nav>
        )}
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 z-50 hidden min-[1700px]:flex flex-col gap-6 text-xs font-mono tracking-widest uppercase text-gray-400 mix-blend-difference"
        >
            {/* PROGRESS LINE */}
            <div className="absolute left-[-24px] top-0 bottom-0 w-[2px] bg-gray-200/20">
                <motion.div
                    style={{ scaleY, originY: 0 }}
                    className="w-full h-full bg-yellow-400"
                />
            </div>

            {anchorItems.map((item) => (
                <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                        if (!onGoHome) return;
                        e.preventDefault();
                        onGoHome(item.id);
                    }}
                    className={linkClass(activeSection === item.id)}
                >
                    {activeSection === item.id && (
                        <motion.div
                            layoutId="activeDot"
                            className="w-1.5 h-1.5 bg-yellow-400 rounded-full"
                        />
                    )}
                    {t(item.labelKey)}
                </a>
            ))}

            <div className="w-8 h-[1px] bg-gray-500/50 my-2" />

            {viewItems.map((item) => (
                <button
                    key={item.view}
                    type="button"
                    onClick={() => onOpenView?.(item.view)}
                    className={linkClass(false)}
                >
                    {t(item.labelKey)}
                </button>
            ))}

            <div className="w-8 h-[1px] bg-gray-500/50 my-2" />

            <a
                href="/Assad_Allah_CV.pdf"
                target="_blank"
                className="font-bold text-white border-b border-white pb-1 hover:text-yellow-400 hover:border-yellow-400 transition-all hover:pb-2"
            >
                {t("nav.cv")}
            </a>
        </motion.div>
        </>
    );
};

export default StickyNav;
