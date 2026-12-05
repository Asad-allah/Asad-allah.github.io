import { useRef } from "react";
import { Bell, ArrowDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import LiquidPhoto from "@/components/ui/LiquidPhoto";
import { useLang } from "@/i18n/LanguageContext";

// The Builder narrates one story beat. Ink illustration + one short line, generous air.
// Motion: the illustration draws in with a bottom-to-top wipe as it enters, a light
// parallax drift ties it to the scroll, plus a gentle idle sway. Static under
// prefers-reduced-motion.
// Preview-only option: soft fade at the bottom edge of each illustration (build flag VITE_SCENE_FADE).
const FADE = import.meta.env.VITE_SCENE_FADE === "1";
const FADE_MASK = "linear-gradient(to bottom, #000 72%, transparent 100%)";

const BuilderScene = ({ src, line, flip = false, under, cta }) => {
  const reduceMotion = useReducedMotion();
  const { lang } = useLang();
  const text = line[lang] || line.en;
  const ref = useRef(null);
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Light parallax: the illustration drifts against the scroll direction.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [60, -60]);

  const parallaxScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 1.04]);

  const idle = reduceMotion
    ? {}
    : {
        animate: { rotate: [0, -1.1, 0] },
        transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
      };

  return (
    <div
      ref={ref}
      className={`flex flex-col ${flip ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-8 md:gap-14 lg:gap-24`}
    >
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 36, clipPath: "inset(100% 0% 0% 0%)" }
        }
        whileInView={{ opacity: 1, y: 0, clipPath: "inset(-20% -12% -20% -12%)" }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cta ? "w-full max-w-[300px] md:max-w-[min(380px,calc((100svh-210px)*0.9))] lg:max-w-[min(470px,calc((100svh-210px)*0.9))] 2xl:max-w-[min(520px,calc((100svh-210px)*0.9))] shrink-0" : "w-full max-w-[300px] md:max-w-[min(340px,calc((100svh-280px)*0.88))] lg:max-w-[min(400px,calc((100svh-280px)*0.88))] 2xl:max-w-[min(460px,calc((100svh-280px)*0.88))] shrink-0"}
      >
        {under && canHover ? (
          <div>
            <LiquidPhoto src={src} under={under} alt="" plain />
          </div>
        ) : (
        <motion.img
          src={src}
          alt=""
          style={{ ...(reduceMotion ? {} : { y: parallaxY, scale: parallaxScale }), ...(FADE ? { WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK } : {}) }}
          className="w-full h-auto select-none pointer-events-none"
          {...idle}
        />
        )}
      </motion.div>
      <div className={`flex flex-col items-center md:items-start ${cta ? "gap-12 md:gap-[68px]" : "gap-8 md:gap-9"}`}>
      <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className={`font-serif italic text-2xl md:text-4xl text-gray-900 leading-[1.3] max-w-[24ch] text-center md:text-start ${cta ? "lg:text-[52px] 2xl:text-[60px] whitespace-nowrap" : "lg:text-5xl"}`}
        >
          <span className="[background:linear-gradient(transparent_76%,rgba(253,224,71,0.55)_76%)]">
            {text}
          </span>
        </motion.p>
        {cta && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
          >
            <style>{`@keyframes ctaPing{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(1.22,1.5);opacity:0}}@keyframes ctaRing{0%,60%,100%{transform:rotate(-14deg)}66%{transform:rotate(8deg)}72%{transform:rotate(-20deg)}78%{transform:rotate(6deg)}84%{transform:rotate(-16deg)}}@keyframes ctaNudge{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}`}</style>
            <button
              type="button"
              onClick={cta.onClick}
              className="group relative inline-flex items-center gap-3 bg-[#FFD83D] text-black px-7 py-5 md:px-9 md:py-6 font-mono font-extrabold uppercase tracking-[0.14em] text-sm md:text-lg shadow-[4px_4px_0_0_#111827] hover:shadow-[2px_2px_0_0_#111827] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-[box-shadow,transform] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-2 border-[#FFD83D] motion-reduce:hidden" style={{ animation: "ctaPing 2.2s ease-out infinite" }} />
              <svg aria-hidden="true" viewBox="0 0 64 72" className="absolute -top-12 -left-12 w-[96px] h-[108px] pointer-events-none drop-shadow-[0_6px_6px_rgba(17,24,39,0.35)]" style={reduceMotion ? { transform: "rotate(-14deg)" } : { transformOrigin: "50% 8%", animation: "ctaRing 2.4s ease-in-out infinite" }}>
                <defs>
                  <linearGradient id="bellBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3A6" /><stop offset=".45" stopColor="#F5B800" /><stop offset="1" stopColor="#B07600" /></linearGradient>
                  <radialGradient id="bellBall" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#FFE680" /><stop offset="1" stopColor="#B07600" /></radialGradient>
                </defs>
                <circle cx="32" cy="7" r="4.5" fill="url(#bellBody)" stroke="#111827" strokeWidth="2" />
                <path d="M32 10c-12 0-19 9-19 22v10c0 3-3 5-6 8h50c-3-3-6-5-6-8V32c0-13-7-22-19-22z" fill="url(#bellBody)" stroke="#111827" strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M21 20c-4 4-6 9-6 15v7" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" />
                <path d="M9 50h46" stroke="#111827" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="32" cy="58" r="6.5" fill="url(#bellBall)" stroke="#111827" strokeWidth="2.2" />
                <circle cx="50" cy="12" r="7" fill="#EF4444" stroke="#fff" strokeWidth="2.4" />
              </svg>
              <span className="pl-12 text-black">{cta.label[lang] || cta.label.en}</span>
              <ArrowDown size={24} strokeWidth={2.4} className="motion-reduce:animate-none" style={reduceMotion ? undefined : { animation: "ctaNudge 1.6s ease-in-out infinite" }} />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BuilderScene;
