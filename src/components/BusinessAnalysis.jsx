import SwipeRow, { PinScope } from "./SwipeRow";
import { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion, animate } from "framer-motion";
import { FileText, FileJson, Workflow, GitMerge, FileSpreadsheet, Database, Download, Eye, ArrowUpRight } from "lucide-react";

// ... (documents array remains same) ...
const documents = [
    {
        title: "Prodaio SRS & Plan",
        type: "Software Requirements",
        description: "Comprehensive software requirements specification for Prodaio, detailing functional scope, user stories, and system architecture.",
        tags: ["SRS", "Planning", "Prodaio"],
        icon: <FileText size={20} />,
        file: "/documents/Prodaio_SRS.pdf"
    },
    {
        title: "Wafa Telecom E-Care FRS",
        type: "Functional Spec",
        description: "Functional requirement specification for the Wafa Telecom E-Care Portal (Web & Mobile), defining user journeys and API integrations.",
        tags: ["FRS", "Telecom", "Portal"],
        icon: <Workflow size={20} />,
        file: "/documents/Wafa_ECare_FRS.pdf"
    },
    {
        title: "New SIM Architecture (HLD)",
        type: "High-Level Design",
        description: "Restructured High-Level Design (HLD) showing the architectural overhaul for the new SIM management system.",
        tags: ["Architecture", "HLD", "System Design"],
        icon: <Database size={20} />,
        file: "/documents/Wafa_SIM_HLD_V3.pdf"
    },
    {
        title: "DIVPOS Technical Docs",
        type: "Technical Documentation",
        description: "Technical reference and user manual for DIVPOS, a restaurant management system built at Cogent Softech, now KarazPOS (karazpos.com). Covers installation, configuration, and troubleshooting.",
        tags: ["Manual", "POS", "Retail"],
        icon: <FileJson size={20} />,
        file: "/documents/Cogent_DIVPOS_Docs.pdf"
    },
    {
        title: "Strategic Market Analysis",
        type: "Business Strategy",
        description: "In-depth market positioning analysis identifying key growth opportunities and competitive landscape.",
        tags: ["Strategy", "Marketing", "Analysis"],
        icon: <GitMerge size={20} />,
        file: "/documents/Marketing_Analysis.pdf"
    },
    {
        title: "Prodaio Business Proposal",
        type: "Business Proposal",
        description: "Strategic business proposal outlining the value proposition, revenue model, and go-to-market strategy for Prodaio.",
        tags: ["Proposal", "Startup", "Business"],
        icon: <FileSpreadsheet size={20} />,
        file: "/documents/Prodaio_Proposal.pdf"
    }
];

// (Deleted duplicate component)

/**
 * PORTAL BACKGROUND 
 * (Same as Contact Pinned 'Structured Void' for seamless transition)
 */
// ... (imports)

const BusinessAnalysis = () => {
    // Scroll Logic for Portal
    const containerRef = useRef(null);
    const [isLocked, setIsLocked] = useState(false);
    // Phones: the cards stack tall, so the "content ends" point is much later than on desktop (0.30).
    // Remap every scroll keyframe so the fade/gray/portal effects start only after the last card.
    const [contentEnd, setContentEnd] = useState(0.30);
    const contentEndRef = useRef(0.30);
    useEffect(() => {
        const measure = () => {
            const el = containerRef.current;
            if (!el) return;
            // Progress at which the last card's bottom reaches the bottom of the viewport.
            // Every dark/gray/fade/portal effect and the auto-scroll start only after this point.
            const h = el.offsetHeight;
            const runway = parseFloat(getComputedStyle(el).paddingBottom) || 0;
            // Effects start once the last card row has fully scrolled past the top of the screen.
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

    // "TIME BARRIER" CROSSING
    // Once the reader passes the end of the documents, the page carries them to Contact on its own.
    // About 1.3s, cannot be interrupted, works on phones and desktop. Black closes in gradually,
    // stars multiply and stretch into lines as speed builds, then everything slows to a soft landing.
    const lockedRef = useRef(false);
    const warpRef = useRef(null);
    const rafRef = useRef(0);

    const unlock = () => {
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.documentElement.style.touchAction = '';
        lockedRef.current = false;
        setIsLocked(false);
        const cv = warpRef.current;
        if (cv) cv.style.visibility = 'hidden';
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
        if (reduce) { window.scrollTo(0, y1); unlock(); return; }

        const cv = warpRef.current;
        const ctx = cv.getContext('2d');
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const W = window.innerWidth, H = window.innerHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        cv.style.visibility = 'visible';

        // Speed profile: builds up over the first third, then a long gentle slow-down (soft landing).
        const N = 240, prof = [0];
        for (let i = 1; i <= N; i++) {
            const t = i / N;
            prof.push(prof[i - 1] + Math.pow(t, 1.2) * Math.pow(1 - t, 2.4));
        }
        const tot = prof[N];
        const E = (t) => {
            const f = Math.min(1, Math.max(0, t)) * N, i = Math.floor(f);
            if (i >= N) return 1;
            return (prof[i] + (prof[i + 1] - prof[i]) * (f - i)) / tot;
        };
        const smooth = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

        const COUNT = 320;
        const stars = Array.from({ length: COUNT }, (_, i) => ({
            a: Math.random() * Math.PI * 2,
            r0: 0.03 + Math.pow(Math.random(), 1.6) * 0.75,
            f: 0.5 + Math.random(),
            w: 0.6 + Math.random() * 1.4,
            on: Math.pow(i / COUNT, 0.8),
        }));
        const R = Math.hypot(W, H) / 2;
        const cx = W / 2, cy = H / 2;
        const D = 1300;
        const t0 = performance.now();

        const frame = (now) => {
            const t = Math.min(1, (now - t0) / D);
            const e = E(t);
            // Re-read the target every frame so late layout shifts cannot leave us short of Contact.
            const yT = targetEl.getBoundingClientRect().top + window.scrollY;
            window.scrollTo(0, y0 + (yT - y0) * e);

            ctx.clearRect(0, 0, W, H);
            const dark = smooth(0, 0.38, t) * (1 - smooth(0.8, 1, t));
            ctx.fillStyle = `rgba(5,5,5,${dark})`;
            ctx.fillRect(0, 0, W, H);

            const tail = E(t - 0.075);
            const show = 0.15 + 0.85 * smooth(0, 0.45, t);
            const speed = Math.min(1, (e - tail) * 7);
            const fade = 1 - smooth(0.86, 1, t);
            for (const st of stars) {
                if (st.on > show) continue;
                const rHead = st.r0 * R * (1 + 7 * e * st.f);
                const rTail = st.r0 * R * (1 + 7 * tail * st.f);
                if (rTail > R * 1.3) continue;
                const cos = Math.cos(st.a), sin = Math.sin(st.a);
                const alpha = Math.min(1, 0.35 + speed * 0.9) * fade * Math.min(1, dark * 2.2 + 0.1);
                ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
                ctx.lineWidth = st.w * (0.8 + speed * 0.9);
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(cx + cos * rTail, cy + sin * rTail);
                ctx.lineTo(cx + cos * rHead + cos * 0.6, cy + sin * rHead + sin * 0.6);
                ctx.stroke();
            }
            if (t < 1) {
                rafRef.current = requestAnimationFrame(frame);
            } else {
                window.scrollTo(0, targetEl.getBoundingClientRect().top + window.scrollY);
                unlock();
            }
        };
        rafRef.current = requestAnimationFrame(frame);
    };

    useEffect(() => () => { cancelAnimationFrame(rafRef.current); unlock(); // eslint-disable-line react-hooks/exhaustive-deps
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
            lockAndAnimateTo('analysis-top');
        }
    });

    // "INSTANT SNAP" PHYSICS (Non-Linear)
    // Scale: Slow start -> EXPLOSIVE finish (Exponential)
    const scale = useTransform(scrollYProgress, R([0.85, 0.95, 1]), [1, 5, 300]);
    
    // Inverse Scale: Inner content shrinks to match
    const inverseScale = useTransform(scrollYProgress, R([0.85, 0.95, 1]), [1, 0.2, 0.003]);
    
    // Opacity: Appears when glide begins
    const opacity = useTransform(scrollYProgress, R([0.85, 0.90]), [0, 1]);
    
    // Label: Disappears instantly
    const labelOpacity = useTransform(scrollYProgress, R([0.85, 0.88]), [1, 0]);

    // "DAY TO NIGHT" TWILIGHT GRADIENT (Organic & Bidirectional)
    // Shifted MUCH EARLIER to eliminate "White Void".
    // 0.30 (End of content) -> 0.50 (Grey) -> 0.70 (Blue Hour) -> 0.90 (Void)
    const backgroundColor = useTransform(
        scrollYProgress, 
        R([0.30, 0.50, 0.70, 0.90]), 
        ["#FAFAFA", "#E5E7EB", "#1e1b4b", "#050505"] // White -> Grey -> Midnight Blue -> Total Black
    );
    
    // Text needs to flip to white SOONER so it's readable against the Blue/Black sky.
    const textColor = useTransform(scrollYProgress, R([0.60, 0.75]), ["#111827", "#ffffff"]);

    return (
        <motion.section 
            id="analysis" 
            ref={containerRef} 
            style={{ backgroundColor, color: textColor }}
            className="relative w-full border-t border-gray-100 pb-[130vh] md:pb-[180vh] px-4 md:px-12" // EXTENDED RUNWAY (Physical Space)
        >
            {/* ATMOSPHERE: Falling Stars (Decoupled from Portal) */}
            {/* Reveal stars earlier (0.40) to fill the empty space with life */ }
            <motion.div style={{ opacity: useTransform(scrollYProgress, R([0.40, 0.60]), [0, 1]) }} className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
                 <PortalBackground />
            </motion.div>

            {/* Subtle Grid Pattern Background */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>

            {/* 
                HYPER-WARP WRAPPER
                Content recedes rapidly as the portal opens.
                Updated to ensure READABILITY before the jump.
            */}
            <motion.div 
                style={{ 
                    scale: useTransform(scrollYProgress, R([0.85, 1]), [1, 0.8]), // Subtle shrink at end
                    opacity: useTransform(scrollYProgress, R([0.70, 0.90]), [1, 0]), // Fade out earlier
                    // VISUAL DEPRIVATION: Color drains out (Grayscale) as soon as we enter the void.
                    filter: useTransform(scrollYProgress, R([0.40, 0.70, 0.90]), ["grayscale(0%) blur(0px)", "grayscale(100%) blur(0px)", "grayscale(100%) blur(10px)"]),
                }}
                className="container max-w-7xl mx-auto relative z-10 py-0 md:py-32"
            >
                <PinScope steps={documents.length}>
                {/* HEADLINE */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-8"
                >
                    <div>
                        <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-[0.3em] mb-4 block">
                            06 / The Blueprint
                        </span>
                        <h2 className="text-xl md:text-6xl font-bold text-gray-900 mt-4 tracking-tight uppercase whitespace-normal xl:whitespace-nowrap">
                            System Analysis &amp; Documentation
                        </h2>
                    </div>
                </motion.div>

                {/* PRO GRID */}
                <SwipeRow peek className="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
                    {documents.map((doc, index) => (
                        <DocumentCard key={index} doc={doc} index={index} />
                    ))}
                </SwipeRow>
                </PinScope>
            </motion.div>

             {/* 
                THE SINGULARITY PORTAL (TRUE WINDOW + WARP SPEED)
                Absolute Positioned at Bottom = NO WHITESPACE GAP.
                It overlays the content perfectly.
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
                        >
                            {/* STARS MOVED TO OUTER ATMOSPHERE. Portal is now just the window. */}
                        </motion.div>
                     </motion.div>
                     
                     {/* Label that fades out */}
                     <motion.span 
                        style={{ opacity: labelOpacity }}
                        className="mt-8 text-[10px] font-mono font-bold tracking-[0.3em] text-[#050505] uppercase bg-white/50 backdrop-blur-md px-3 py-1 rounded-full border border-gray-200/50"
                     >
                        Enter The Void
                     </motion.span>
                </div>
            </div>

            <canvas ref={warpRef} aria-hidden="true" className="fixed inset-0 w-screen h-screen pointer-events-none z-[90]" style={{ visibility: 'hidden' }} />
        </motion.section>
    );
};

const DocumentCard = ({ doc, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.5 }}
            className="group relative bg-white p-6 md:p-8 hover:bg-gray-50 transition-all duration-500 cursor-pointer border border-gray-100 hover:border-gray-300 overflow-hidden"
            onClick={() => window.open(doc.file, "_blank")}
        >
            {/* Hover Accent Line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

            <div className="flex justify-between items-start mb-8">
                <div className="p-3 bg-gray-50 text-gray-400 group-hover:text-black group-hover:bg-white border border-transparent group-hover:border-gray-200 transition-all duration-300">
                    {doc.icon}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight size={20} className="text-gray-400" />
                </div>
            </div>

            <div className="mb-6">
                <span className="text-[10px] font-mono font-bold text-gray-900 uppercase tracking-widest mb-2 block">
                    {doc.type}
                </span>
                <h3 className="text-2xl font-serif text-gray-900 italic leading-tight group-hover:underline decoration-1 underline-offset-4">
                    {doc.title}
                </h3>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-8 border-l-2 border-gray-100 pl-4">
                {doc.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-auto">
                {doc.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-wider text-gray-400 border border-gray-100 px-2 py-1 group-hover:border-gray-300 transition-colors">
                        {tag}
                    </span>
                ))}
            </div>
        </motion.div>
    );
};

// Updated Portal Background with "PURE MOTION" (Noise Removed)
const PortalBackground = () => {
    // 1. Client-Side Stars (Generated once on mount)
    // Fixed: Moved to useState initializer to avoid useEffect/setState render cycle
    const [stars] = useState(() => {
        return [...Array(60)].map((_, i) => ({
            id: i,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,     // Thicker dots
            height: `${Math.random() * 8 + 4}px`,    // RAIN DROPLETS (Short)
            duration: Math.random() * 2 + 3,         // VERY SLOW (Majestic)
            delay: Math.random() * 2,
        }));
    });

    // 2. Camera Shake (Subtle vibration)
    const shake = {
        x: [0, -2, 2, -1, 1, 0],
        y: [0, 2, -2, 1, -1, 0],
        transition: { duration: 0.2, repeat: Infinity }
    };

    return (
        <motion.div 
            className="w-full h-full bg-[#050505] relative overflow-hidden"
            animate={shake}
        >
             {/* CHROMATIC ABERRATION REMOVED: User requested removal of red/blue glow */}

             {/* NOISE REMOVED: No Static Grid or Spotlight here. Just speed lines. */}
            
            {/* 3. Falling Stars (Slow & Majestic) */}
            <div className="absolute inset-0 w-full h-full z-10">
                {stars.map((star) => (
                    <motion.div
                        key={star.id}
                        className="absolute bg-white rounded-full"
                        style={{
                            top: star.top,
                            left: star.left,
                            width: star.width,
                            height: star.height,
                            opacity: 0.8,
                            boxShadow: "0 0 10px white" // Glow
                        }}
                        animate={{
                            scaleY: [1, 1.5, 1],
                            opacity: [0, 1, 0],
                            y: [-100, 800] // FALLING DOWN (Slow)
                        }}
                        transition={{
                            duration: star.duration * 3, // SLOWER
                            repeat: Infinity,
                            delay: star.delay,
                            ease: "linear"
                        }}
                    />
                ))}
            </div>
        </motion.div>
    );
};

export default BusinessAnalysis;
