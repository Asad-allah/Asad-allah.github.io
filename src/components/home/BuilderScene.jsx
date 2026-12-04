import { useRef } from "react";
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

const BuilderScene = ({ src, line, flip = false, under }) => {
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
        className="w-full max-w-[300px] md:max-w-[min(440px,calc((100svh-200px)*0.88))] lg:max-w-[min(540px,calc((100svh-200px)*0.88))] 2xl:max-w-[min(660px,calc((100svh-200px)*0.88))] shrink-0"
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
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        className="font-serif italic text-2xl md:text-5xl lg:text-6xl text-gray-900 leading-[1.3] max-w-[22ch] text-center md:text-start"
      >
        <span className="[background:linear-gradient(transparent_76%,rgba(253,224,71,0.55)_76%)]">
          {text}
        </span>
      </motion.p>
    </div>
  );
};

export default BuilderScene;
