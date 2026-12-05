import { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion, animate } from "framer-motion";
import { useT } from "@/i18n/Localized";
import BuilderScene from "@/components/home/BuilderScene";
import { builderScenes } from "@/data/builderScenes";

// Length of the automatic glide to Contact (was 5s, original 2.5s; sped up on request).
const CROSS_SECONDS = 2;

/**
 * The closing transition, copied 1:1 from the original site's ending
 * (origin/main BusinessAnalysis): same remap, same colors, same stars,
 * same singularity portal, same time barrier. The only difference is the
 * content inside the fading slide: the final call scene instead of the
 * documents grid, exactly as the user asked.
 */
const EndingPortal = ({ onContact }) => {
    const { t, isAr } = useT("blueprint");
    const containerRef = useRef(null);
    const runwayRef = useRef(null);
    const [, setIsLocked] = useState(false);
    const lockedRef = useRef(false);
    const rafRef = useRef(0);

    // Effects start only after the content has fully scrolled past.
    // Same measurement as the original (contentEnd + runway).
    const [contentEnd, setContentEnd] = useState(0.30);
    const contentEndRef = useRef(0.30);
    useEffect(() => {
        const measure = () => {
            const el = containerRef.current;
            if (!el) return;
            const h = el.offsetHeight;
            const runway = runwayRef.current ? runwayRef.current.offsetHeight : 0;
            const v = Math.min(0.9, Math.max(0.3, (h - runway + window.innerHeight) / h));
            contentEndRef.current = v;
            setContentEnd(v);
        };
        measure();
        window.addEventListener("resize", measure);
        const t = setTimeout(measure, 1500);
        return () => { window.removeEventListener("resize", measure); clearTimeout(t); };
    }, []);
    const R = (arr) => arr.map((x) => (x < 0.30 ? x : contentEnd + ((x - 0.30) * (1 - contentEnd)) / 0.70));

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    // "TIME BARRIER" CROSSING — identical to the original.
    const unlock = () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.documentElement.style.touchAction = '';
        lockedRef.current = false;
        setIsLocked(false);
    };

    const lockAndAnimateTo = (target) => {
        if (lockedRef.current) return;
        const targetEl = target === 'contact'
            ? document.getElementById('contact')
            : containerRef.current;
        if (!targetEl) return;
        lockedRef.current = true;
        setIsLocked(true);
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        document.documentElement.style.touchAction = 'none';

        const y0 = window.scrollY;
        const y1 = targetEl.getBoundingClientRect().top + window.scrollY;
        const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (target !== 'contact') {
            // Going back up (desktop only): plain smooth glide.
            animate(y0, y1, {
                type: "tween", duration: 1.6, ease: "easeInOut",
                onUpdate: (v) => window.scrollTo(0, v),
                onComplete: () => { window.scrollTo(0, y1); unlock(); },
            });
            return;
        }
        const dur = reduce ? 0 : CROSS_SECONDS;
        const ctrl = animate(y0, y1, {
            type: "tween",
            duration: dur,
            ease: "easeInOut",
            onUpdate: (v) => window.scrollTo(0, v),
            onComplete: () => {
                window.scrollTo(0, targetEl.getBoundingClientRect().top + window.scrollY);
                unlock();
            },
        });
        rafRef.current = ctrl;
    };

    useEffect(() => () => { rafRef.current && rafRef.current.stop && rafRef.current.stop(); unlock(); // eslint-disable-line react-hooks/exhaustive-deps
    }, []);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (lockedRef.current) return;
        const ce = contentEndRef.current;
        const T_DOWN = ce + (0.75 - 0.30) * (1 - ce) / 0.70;
        const T_UP = ce + (0.92 - 0.30) * (1 - ce) / 0.70;

        const previous = scrollYProgress.getPrevious();
        if (previous === undefined) return;

        // Crossing downward (phones and desktop): cross the barrier to Contact.
        if (previous < T_DOWN && latest >= T_DOWN) {
            lockAndAnimateTo('contact');
        }
        // Going back up from the footer: desktop only, never hijack touch scrolling upward.
        if (window.innerWidth >= 768 && previous > T_UP && latest <= T_UP) {
            lockAndAnimateTo('top');
        }
    });

    // "INSTANT SNAP" PHYSICS (Non-Linear) — original keyframes.
    const scale = useTransform(scrollYProgress, R([0.85, 0.95, 1]), [1, 5, 300]);
    const inverseScale = useTransform(scrollYProgress, R([0.85, 0.95, 1]), [1, 0.2, 0.003]);
    const opacity = useTransform(scrollYProgress, R([0.85, 0.90]), [0, 1]);
    const labelOpacity = useTransform(scrollYProgress, R([0.85, 0.88]), [1, 0]);

    // "DAY TO NIGHT" TWILIGHT GRADIENT — the original stops, verbatim.
    const backgroundColor = useTransform(
        scrollYProgress,
        R([0.30, 0.50, 0.70, 0.90]),
        ["#FAFAFA", "#E5E7EB", "#1e1b4b", "#050505"] // White -> Grey -> Midnight Blue -> Total Black
    );

    // Text flips to white as the sky darkens — original timing.
    const textColor = useTransform(scrollYProgress, R([0.60, 0.75]), ["#111827", "#ffffff"]);

    return (
        <motion.section
            id="ending"
            ref={containerRef}
            style={{ backgroundColor, color: textColor }}
            className="relative w-full px-4 md:px-12" // EXTENDED RUNWAY (Physical Space)
        >
            {/* ATMOSPHERE: Falling Stars (Decoupled from Portal) */}
            <motion.div style={{ opacity: useTransform(scrollYProgress, R([0.40, 0.60]), [0, 1]) }} className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
                <PortalBackground progress={scrollYProgress} remap={R} />
            </motion.div>

            {/*
                CONTENT: the final call scene. It recedes, grays out and fades
                exactly like the original documents grid did.
            */}
            <motion.div
                style={{
                    scale: useTransform(scrollYProgress, R([0.40, 0.62]), [1, 0.94]),
                    y: useTransform(scrollYProgress, R([0.40, 0.62]), [0, -28]),
                    opacity: useTransform(scrollYProgress, R([0.40, 0.60]), [1, 0]),
                    filter: useTransform(scrollYProgress, R([0.40, 0.60]), ["blur(0px)", "blur(6px)"]),
                }}
                className="container max-w-5xl mx-auto relative z-10 py-8 md:py-6 md:sticky md:top-14 md:min-h-[calc(100svh-56px)] md:flex md:items-center md:justify-center"
            >
                <BuilderScene src={builderScenes.call.src} under={builderScenes.call.under} line={builderScenes.call.line} flip cta={onContact ? { onClick: onContact, label: { en: "Get in touch now", ar: "تواصل معي الآن" } } : undefined} />
            </motion.div>

            {/* Runway (physical scroll space). Inside the section so the scene can stay pinned while it fades. */}
            <div ref={runwayRef} aria-hidden="true" className="h-[130vh] md:h-[180vh]" />

            {/*
                THE SINGULARITY PORTAL (TRUE WINDOW + WARP SPEED)
                Absolute Positioned at Bottom = NO WHITESPACE GAP.
            */}
            <div className="absolute bottom-0 left-0 w-full h-screen flex items-center justify-center pointer-events-none z-50 overflow-hidden">
                <div className="flex flex-col items-center justify-center">

                    {/* SHOCKWAVE RING (Pulses out) */}
                    <motion.div
                        style={{ scale: useTransform(scrollYProgress, R([0.96, 1]), [0.5, 3]), opacity: useTransform(scrollYProgress, R([0.96, 1]), [1, 0]) }}
                        className="absolute w-[200px] h-[200px] border border-white/20 rounded-full z-10"
                    />

                    <motion.div
                        style={{ scale, opacity }}
                        className="relative w-[20px] h-[20px] md:w-[40px] md:h-[40px] bg-[#050505] rounded-full overflow-hidden flex items-center justify-center box-border border-[0.5px] border-white/10"
                    >
                        {/* THE VOID INSIDE (Counter-Scaled) */}
                        <motion.div
                            style={{ scale: inverseScale }}
                            className="absolute w-[100vw] h-[100vh] flex items-center justify-center"
                        />
                    </motion.div>

                    {/* Label that fades out */}
                    <motion.span
                        style={{ opacity: labelOpacity }}
                        className="mt-8 text-[10px] font-mono font-bold tracking-[0.3em] text-[#050505] uppercase bg-white/50 backdrop-blur-md px-3 py-1 rounded-full border border-gray-200/50"
                    >
                        {isAr ? t("blueprint.voidCta") : "Enter The Void"}
                    </motion.span>
                </div>
            </div>
        </motion.section>
    );
};

// One falling point. The first 60 are always there (the original count); the other 60 fade in
// one by one as the crossing goes on, so the sky ends up with at most twice the original number.
const StarDot = ({ star, progress, remap }) => {
    const extra = star.id >= 60;
    const k = (star.id - 60) / 60;
    const range = extra ? remap([0.62 + k * 0.3, 0.66 + k * 0.3]) : [0, 0.001];
    const gate = useTransform(progress, range, [0, 1]);
    return (
        <motion.div style={{ opacity: extra ? gate : 1 }} className="absolute inset-0 pointer-events-none">
            <motion.div
                className="absolute bg-white rounded-full"
                style={{
                    top: star.top,
                    left: star.left,
                    width: star.width,
                    height: star.height,
                    opacity: 0.8,
                    boxShadow: "0 0 10px white"
                }}
                animate={{
                    scaleY: [1, 1.5, 1],
                    opacity: [0, 1, 0],
                    y: [-100, 800]
                }}
                transition={{
                    duration: star.duration * 3,
                    repeat: Infinity,
                    delay: star.delay,
                    ease: "linear"
                }}
            />
        </motion.div>
    );
};

const PortalBackground = ({ progress, remap }) => {
    const [stars] = useState(() => {
        return [...Array(120)].map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 8 + 4}px`,
            duration: Math.random() * 2 + 3,
            delay: Math.random() * 2,
        }));
    });

    // Camera Shake (Subtle vibration)
    const shake = {
        x: [0, -3, 3, -1.5, 1.5, 0],
        y: [0, 3, -3, 1.5, -1.5, 0],
        transition: { duration: 0.2, repeat: Infinity }
    };

    return (
        <motion.div
            className="w-full h-full bg-[#050505] relative overflow-hidden"
            animate={shake}
        >
            {/* Falling Stars (Slow & Majestic) */}
            <div className="absolute inset-0 w-full h-full z-10">
                {stars.map((star) => (
                    <StarDot key={star.id} star={star} progress={progress} remap={remap} />
                ))}
            </div>
        </motion.div>
    );
};

export default EndingPortal;
