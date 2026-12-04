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
        className="w-full max-w-[300px] md:max-w-[min(340px,calc((100svh-280px)*0.88))] lg:max-w-[min(400px,calc((100svh-280px)*0.88))] 2xl:max-w-[min(460px,calc((100svh-280px)*0.88))] shrink-0"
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
      <div className="flex flex-col items-center md:items-start gap-8 md:gap-9">
      <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-serif italic text-2xl md:text-4xl lg:text-5xl text-gray-900 leading-[1.3] max-w-[24ch] text-center md:text-start"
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
            <style>{`@keyframes ctaPing{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(1.22,1.5);opacity:0}}@keyframes ctaNudge{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}`}</style>
            <button
              type="button"
              onClick={cta.onClick}
              className="group relative inline-flex items-center gap-3 bg-[#FFD83D] text-gray-900 px-6 py-4 md:px-7 md:py-[18px] font-mono font-bold uppercase tracking-[0.14em] text-xs md:text-sm shadow-[4px_4px_0_0_#111827] hover:shadow-[2px_2px_0_0_#111827] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-[box-shadow,transform] duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-2 border-[#FFD83D] motion-reduce:hidden" style={{ animation: "ctaPing 2.2s ease-out infinite" }} />
              <span className="relative inline-flex">
                <Bell size={20} strokeWidth={2.4} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 ring-2 ring-[#FFD83D]" />
              </span>
              <span>{cta.label[lang] || cta.label.en}</span>
              <ArrowDown size={18} strokeWidth={2.4} className="motion-reduce:animate-none" style={reduceMotion ? undefined : { animation: "ctaNudge 1.6s ease-in-out infinite" }} />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BuilderScene;
