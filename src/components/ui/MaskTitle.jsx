import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";

// Section title: rises out of an overflow mask, then scrubs with scroll
// (scale 0.9 -> 1, opacity .4 -> 1) and draws a yellow underline.
// Transform/opacity only, so it stays smooth on Android Chrome.
const MaskTitle = ({ children, className = "" }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.98", "start 0.6"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);
  const line = useTransform(scrollYProgress, [0.2, 1], [0, 1]);
  if (reduce) return <h2 className={className}>{children}</h2>;
  return (
    <h2 ref={ref} className={`${className} relative`}>
      <span className="block overflow-hidden pb-[0.18em] -mb-[0.18em]">
        <motion.span
          initial={{ y: "110%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="block"
        >
          <motion.span
            style={{ scale, opacity, transformOrigin: lang === "ar" ? "100% 50%" : "0% 50%" }}
            className="block will-change-transform"
          >
            {children}
          </motion.span>
        </motion.span>
      </span>
      <motion.span
        aria-hidden
        style={{ scaleX: line, transformOrigin: lang === "ar" ? "100% 50%" : "0% 50%" }}
        className="block h-[3px] w-16 bg-yellow-300 mt-3"
      />
    </h2>
  );
};

export default MaskTitle;
