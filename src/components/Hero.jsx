import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import HeroSystem from "./ui/HeroSystem";
import heroImage from "@/assets/hero_opt.webp";
import robotImage from "@/assets/hero_robot.webp";
import heroShape from "@/assets/hero_v4.webp";
import LiquidPhoto from "./ui/LiquidPhoto";
import MagneticDotBackground from "./ui/MagneticDotBackground";
import { useT } from "@/i18n/Localized";

const Hero = () => {
    const { t, isAr } = useT("hero");
    const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const { scrollY } = useScroll();
    const yText = useTransform(scrollY, [0, 500], [0, 0]); // Text moves slower
    const yImage = useTransform(scrollY, [0, 500], [0, 0]);  // Image stays grounded
    const opacity = useTransform(scrollY, [0, 300], [1, 0]); // Scroll indicator fade

    // DEMO photo effects (preview only): ?fx=1 cursor depth, ?fx=2 mask reveal + scroll zoom
    const fx = typeof window !== "undefined" ? (new URLSearchParams(window.location.search).get("fx") ?? "3") : null;
    const mx = useMotionValue(0), my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 70, damping: 16 }), sy = useSpring(my, { stiffness: 70, damping: 16 });
    const rotY = useTransform(sx, [-1, 1], [-20, 20]);
    const rotX = useTransform(sy, [-1, 1], [14, -14]);
    const imgX = useTransform(sx, [-1, 1], [-45, 45]);
    const nameX = useTransform(sx, [-1, 1], [90, -90]);
    const nameY = useTransform(sy, [-1, 1], [24, -24]);
    useEffect(() => {
        if (fx !== "1") return;
        const m = (e) => { mx.set((e.clientX / window.innerWidth) * 2 - 1); my.set((e.clientY / window.innerHeight) * 2 - 1); };
        window.addEventListener("mousemove", m);
        return () => window.removeEventListener("mousemove", m);
    }, [fx]);
    const zoom = useTransform(scrollY, [0, 600], [1, 1.4]);
    const nameScale = useTransform(scrollY, [0, 600], [1, 0.78]);
    const blockX = useTransform(sx, [-1, 1], [60, -60]);
    const blockScale = useTransform(scrollY, [0, 500], [1, 1.25]);
    const photoStyle = fx === "1" ? { y: yImage, x: imgX, rotateX: rotX, rotateY: rotY, transformPerspective: 900 }
        : fx === "2" ? { y: yImage, transformOrigin: "50% 12%" } : { y: yImage };
    const nameStyle = fx === "1" ? { y: yText, x: nameX } : fx === "2" ? { y: yText, scale: nameScale } : { y: yText };

    const pinRef = useRef(null);
    return (
        <div ref={pinRef}>
        <div className="hero-stage md:sticky md:top-14 md:h-[calc(100vh-56px)] md:overflow-hidden md:bg-[#FAFAFA]">
        <div className="hidden md:block absolute inset-0"><MagneticDotBackground /></div>
        <div className="hero-slide relative md:will-change-transform">
        <section className="hero-sec relative isolate min-h-0 md:min-h-[clamp(600px,100vh,980px)] w-full flex flex-col justify-start bg-[#FAFAFA] md:bg-transparent text-primary pt-6 md:pt-[88px] pb-10 md:pb-16 px-6 md:px-12 overflow-hidden">

            {/* MAGNETIC DOTS BACKGROUND (mobile; desktop has it on the stage) */}
            <div className="md:hidden absolute inset-0"><MagneticDotBackground /></div>

            {/* Massive Typography & IMAGE - CENTERED STACK w/ OVERLAP */}
            <div className="relative flex-1 flex flex-col items-center justify-center w-full mt-4 md:mt-0">

                {/* TEXT GROUP (Background Layer) */}
                <div className="hero-names flex flex-col items-center rtl:items-start rtl:w-fit rtl:mx-auto justify-center z-10 pointer-events-none mix-blend-darken relative md:-top-[3.8vw] rtl:md:-top-[2.2vw]">
                    <h1 className="contents">
                    <motion.span
                        style={isAr ? { ...nameStyle, lineHeight: 1.35 } : nameStyle}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="block text-[10vw] md:text-[6vw] rtl:text-[11.75vw] rtl:md:text-[7vw] rtl:leading-[0.75] font-[800] tracking-[-0.04em] leading-[0.9] text-center rtl:text-right text-gray-900 select-none whitespace-nowrap"
                    >
                        {t("hero.firstName")}
                    </motion.span>{" "}
                    <motion.span
                        style={isAr ? { ...nameStyle, lineHeight: 1.35 } : nameStyle}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
                        className="block text-[11vw] md:text-[7vw] font-[800] tracking-[-0.04em] leading-[0.8] rtl:-mt-2 rtl:md:-mt-[2.4vw] text-center rtl:text-right uppercase mt-2 text-transparent bg-clip-text bg-gradient-to-r rtl:bg-gradient-to-l from-gray-900 via-gray-800 to-gray-600"
                    >
                        {t("hero.lastName")}
                    </motion.span>
                    </h1>
                </div>

                {/* PHOTO ROW: title left, photo centered, buttons right (desktop) */}
                <div className="w-full flex flex-col items-center md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-start md:gap-6 lg:gap-10">
                <div className="hero-role hidden md:flex flex-col items-center justify-center text-center mt-[clamp(110px,26vh,190px)] h-[140px] w-full max-w-[230px] justify-self-end border border-gray-900 z-30">
                    <p className="text-xl lg:text-2xl font-bold tracking-tight text-gray-900 leading-[1.2]">
                        {t("hero.roleOwner")}<br /><span className="text-gray-400 font-light">&amp;</span><br />{t("hero.roleAnalyst")}
                    </p>
                </div>
                <motion.div
                    style={photoStyle}
                    initial={fx === "2" ? { opacity: 1, scale: 1.35, clipPath: "inset(100% 0 0 0)" } : { opacity: 0, scale: 0.9 }}
                    animate={fx === "2" ? { opacity: 1, scale: 1, clipPath: "inset(0% 0 0 0)" } : { opacity: 1, scale: 1 }}
                    transition={{ duration: fx === "2" ? 1.8 : 1.2, ease: fx === "2" ? [0.22, 1, 0.36, 1] : "easeOut" }}
                    className="relative w-[85%] md:w-[min(50vw,670px)] max-w-[600px] md:max-w-[670px] z-20 mt-0 md:-mt-[7.5vw] overflow-visible" // Mobile: Wider image, less negative margin
                >
                    {(fx === "1" || fx === "2") && (
                        <motion.div aria-hidden="true"
                            style={fx === "1" ? { x: blockX } : { scale: blockScale, transformOrigin: "50% 100%" }}
                            initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute left-[14%] right-[14%] top-[16%] bottom-0 -z-10 bg-yellow-300 origin-bottom" />
                    )}
                    <motion.div className="hero-photo-inner" style={fx === "2" ? { scale: zoom, transformOrigin: "50% 12%" } : undefined}>
                    {fx === "3" && canHover ? <LiquidPhoto src={heroImage} under={robotImage} alt={t("hero.imageAlt")} className="z-10" priority /> : (
                    <img
                        src={heroImage}
                        fetchPriority="high"
                        alt={t("hero.imageAlt")}
                        className="w-full h-auto md:w-full drop-shadow-2xl grayscale-[5%] contrast-110"
                        style={{
                            // Soft Fade on Bottom AND Sides to prevent "Cut Lines"
                            maskImage: 'radial-gradient(circle at center top, black 70%, transparent 100%), linear-gradient(to bottom, black 80%, transparent 100%)',
                            WebkitMaskImage: 'radial-gradient(ellipse 100% 100% at 50% 0%, black 80%, transparent 100%)' // Cleaner oval mask
                        }}
                    />
                    )}
                    </motion.div>
                </motion.div>
                <div className="hidden md:flex flex-col items-stretch gap-4 mt-[clamp(110px,26vh,190px)] h-[140px] w-full max-w-[230px] justify-self-start z-30">
                    <a href="#work" className="group inline-flex items-center justify-center gap-3 flex-1 px-3 bg-gray-900 text-white text-[12px] lg:text-[13px] font-mono font-bold uppercase tracking-[0.18em] lg:tracking-[0.25em] border border-gray-900 hover:bg-yellow-300 hover:text-black hover:border-yellow-300 transition-colors duration-300">
                        {t("hero.viewWork")}
                    </a>
                    <a href="/Assad_Allah_CV.pdf" target="_blank" rel="noreferrer" className="group inline-flex items-center justify-center gap-3 flex-1 px-3 bg-transparent text-gray-900 text-[12px] lg:text-[13px] font-mono font-bold uppercase tracking-[0.18em] lg:tracking-[0.25em] border border-gray-900 hover:bg-gray-900 hover:text-white transition-colors duration-300">
                        {t("hero.downloadCv")}
                    </a>
                </div>
                </div>

            </div>

            {/* ROLE HEADLINE, VALUE PROP & CTAS */}
            <div className="md:hidden relative z-30 w-full max-w-5xl mx-auto mt-16 px-6 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                    className="md:hidden text-xl font-bold tracking-tight text-gray-900 mb-6"
                >
                    {t("hero.roleOwner")} <span className="text-gray-400 font-light">&amp;</span> {t("hero.roleAnalyst")}
                </motion.p>
                {t("hero.taglineLines").map((line, i) => (
                    <StaticLine
                        key={`${isAr ? "ar" : "en"}-${i}`}
                        content={line}
                        className={i === 0
                            ? "text-[5vw] md:text-[2.2vw] font-light leading-[1.6] text-gray-900 flex flex-wrap justify-center gap-x-[0.35em] gap-y-[0.1em] font-sans"
                            : "mt-4 md:mt-5 text-[5vw] md:text-[2.2vw] font-light leading-[1.6] text-gray-900 flex flex-wrap justify-center gap-x-[0.35em] gap-y-[0.1em] font-sans"}
                    />
                ))}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="mt-10 flex justify-center"
                >
                    <a
                        href="#contact"
                        className={`group inline-flex items-center justify-center gap-2 h-14 md:h-[50px] px-3 bg-yellow-400 text-black text-[14px] rtl:text-[18px] md:text-base font-mono font-black uppercase tracking-[0.15em] md:tracking-[0.1em] border-2 border-gray-900 hover:bg-gray-900 hover:text-yellow-300 active:scale-[0.98] transition-all duration-200 w-full max-w-[340px] md:max-w-none ${isAr ? "md:w-[220px]" : "md:w-[282px]"}`}
                    >
                        {t("hero.bookCta")} <span className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">{isAr ? "\u2190" : "\u2192"}</span>
                    </a>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
                    className="md:hidden mt-3 grid grid-cols-2 gap-3 w-full max-w-[340px] mx-auto"
                >
                    <a
                        href="#work"
                        className="group inline-flex items-center justify-center w-full h-12 px-3 whitespace-nowrap bg-gray-900 text-white text-[12px] font-mono font-bold uppercase tracking-[0.08em] border-2 border-gray-900 hover:bg-yellow-300 hover:text-black hover:border-yellow-300 transition-colors duration-300"
                    >
                        {t("hero.viewWork")}
                    </a>
                    <a
                        href="/Assad_Allah_CV.pdf"
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center justify-center w-full h-12 px-3 whitespace-nowrap bg-transparent text-gray-900 text-[12px] font-mono font-bold uppercase tracking-[0.08em] border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-colors duration-300"
                    >
                        {t("hero.downloadCv")}
                    </a>
                </motion.div>
            </div>

            {/* Bottom Scroll Indicator */}
            <motion.div
                style={{ opacity }}
                className="md:hidden flex flex-col items-center gap-2 z-30 mt-24"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-gray-200 to-black/50" />
                <span className="text-[10px] uppercase tracking-widest text-gray-400">{t("hero.scroll")}</span>
            </motion.div>

        </section >
        <div className="hero-bridge hidden md:flex relative w-full flex-col justify-center z-30 pointer-events-none" style={{ height: "calc(100vh - 56px)", paddingLeft: "calc(var(--hs-ox, 0px) * 0.3 + var(--hs-s, 1) * 48px)" }}>
            <div className="pointer-events-auto" style={{ width: "calc(var(--hs-s, 1) * 395px)", marginRight: "auto", marginLeft: 0 }}>
                {t("hero.taglineLines").map((line, i) => (
                    <PlainLine key={`${isAr ? "ar" : "en"}-${i}`} word={isAr} content={line} style={{ fontSize: "calc(var(--hs-s, 1) * 26px)" }}
                        className={`font-light leading-[1.5] text-gray-900 font-sans ${i ? "mt-4" : ""}`} />
                ))}
                <div className="mt-8 flex">
                    <a href="#contact" className="group inline-flex items-center justify-center gap-2 h-[50px] px-5 bg-yellow-400 text-black text-base font-mono font-black uppercase tracking-[0.1em] border-2 border-gray-900 hover:bg-gray-900 hover:text-yellow-300 transition-colors duration-200">
                        {t("hero.bookCta")} <span>{isAr ? "\u2190" : "\u2192"}</span>
                    </a>
                </div>
            </div>
        </div>
        </div>
        <HeroSystem wrapRef={pinRef} />
        </div>
        <div aria-hidden="true" className="hero-spacer hidden md:block h-[420vh]" />
        </div>
    );
};

export default Hero;

const RevealWord = ({ progress, start, end, highlight, children }) => {
    const opacity = useTransform(progress, [start, end], [0, 1]);
    const y = useTransform(progress, [start, end], [20, 0]);
    const color = useTransform(progress, [start, end], ["#9CA3AF", "#111827"]);
    if (highlight) {
        return (
            <motion.span style={{ opacity, y }} className="relative inline-block font-serif italic font-bold text-black px-1">
                <span className="relative z-10">{children}</span>
                <motion.span style={{ scaleX: opacity }} className="absolute inset-0 bg-yellow-300/60 -skew-x-12 -rotate-1 rounded-sm -z-0 origin-left" />
            </motion.span>
        );
    }
    return <motion.span style={{ opacity, y, color }} className="inline-block">{children}</motion.span>;
};

// Typewriter units: characters (words in Arabic, so the letters keep joining). All units are
// always in the layout (opacity only), so typing never moves anything. HeroSystem reveals them by scroll.
const TwUnits = ({ text, word }) => (
    word
        ? <span className="tw-u" style={{ opacity: 0 }}>{text}</span>
        : [...text].map((ch, k) => <span key={k} className="tw-u" style={{ opacity: 0 }}>{ch}</span>)
);

const PlainLine = ({ content, className, style, word }) => (
    <p className={className} style={style}>
        {content.split(" ").map((w, i) => {
            const m = w.match(/^\*(.+)\*([.,\u060C]*)$/);
            if (m) return (
                <span key={i} className="whitespace-nowrap relative inline-block font-serif italic font-bold text-black px-1">
                    <span className="relative z-10"><TwUnits word={word} text={m[1].replace(/_/g, "\u00a0") + m[2]} /></span>
                    <span className="tw-bg absolute inset-0 bg-yellow-300/60 -skew-x-12 -rotate-1 rounded-sm z-0" style={{ opacity: 0, transition: "opacity .25s" }} />
                </span>
            );
            return <span key={i}><span className="whitespace-nowrap"><TwUnits word={word} text={w.replace(/_/g, " ")} /></span>{" "}</span>;
        })}
    </p>
);

const StaticLine = ({ content, className }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "end 0.8"] });
    const words = content.split(" ");
    const step = 1 / (words.length + 1); // last word finishes exactly at progress 1
    return (
        <p ref={ref} className={className}>
            {words.map((word, i) => {
                const start = i * step, end = start + step * 2;
                const m = word.match(/^\*(.+)\*([.,\u060C]*)$/);
                if (m) {
                    return (
                        <span key={i} className="whitespace-nowrap">
                            <RevealWord progress={scrollYProgress} start={start} end={end} highlight>{m[1].replace(/_/g, "\u00a0") + m[2]}</RevealWord>
                        </span>
                    );
                }
                return <RevealWord key={i} progress={scrollYProgress} start={start} end={end}>{word.replace(/_/g, " ")}</RevealWord>;
            })}
        </p>
    );
};

const ScrollRevealText = ({ content, className }) => {
    // Split by space to get words
    const words = content.split(" ");
    const containerRef = useRef(null);

    // Track scroll progress RELATIVE to this element
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 0.9", "end 0.6"] // Start animating when top of text hits 90% of viewport height
    });

    return (
        <p ref={containerRef} className={className}>
            {words.map((word, i) => {
                // Map the 0-1 scroll progress to a specific range for each word
                // Each word animates over a small chunk of the scroll
                const step = 1 / (words.length + 1); // last word finishes exactly at progress 1
                const start = i * step;
                const end = start + (step * 2); // Overlap slightly for smoothness

                const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
                const y = useTransform(scrollYProgress, [start, end], [20, 0]);

                // Color transition from gray to black
                const color = useTransform(scrollYProgress, [start, end], ["#9CA3AF", "#111827"]);

                const isHighlight = word.startsWith("*") && word.endsWith("*");
                const cleanWord = word.replace(/\*/g, "").replace(/_/g, " ");

                if (isHighlight) {
                    return (
                        <motion.span
                            key={i}
                            style={{ opacity, y }}
                            className="relative inline-block font-serif italic font-bold text-black px-1"
                        >
                            <span className="relative z-10">{cleanWord}</span>
                            <motion.span
                                style={{ scaleX: opacity }}
                                className="absolute inset-0 bg-yellow-300/60 -skew-x-12 -rotate-1 rounded-sm -z-0 origin-left"
                            />
                        </motion.span>
                    );
                }

                return (
                    <motion.span
                        key={i}
                        style={{ opacity, y, color }}
                        className="inline-block transition-colors duration-300"
                    >
                        {cleanWord}
                    </motion.span>
                );
            })}
        </p>
    );
};
