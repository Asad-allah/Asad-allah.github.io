import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "@/i18n/LanguageContext";

// The Builder narrates one story beat. Ink illustration + one short line, generous air.
// Motion: gentle idle sway + scroll-in entrance. Static under prefers-reduced-motion.
const BuilderScene = ({ src, line, flip = false }) => {
  const reduceMotion = useReducedMotion();
  const { lang } = useLang();
  const text = line[lang] || line.en;

  const idle = reduceMotion
    ? {}
    : {
        animate: { y: [0, -5, 0], rotate: [0, -1.1, 0] },
        transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
      };

  return (
    <div
      className={`flex flex-col ${flip ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-8 md:gap-14`}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-[300px] md:max-w-[380px] shrink-0"
      >
        <motion.img
          src={src}
          alt=""
          loading="lazy"
          className="w-full h-auto select-none pointer-events-none"
          {...idle}
        />
      </motion.div>
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
        className="font-serif italic text-2xl md:text-4xl text-gray-900 leading-[1.35] max-w-[22ch] text-center md:text-start"
      >
        <span className="[background:linear-gradient(transparent_76%,rgba(253,224,71,0.55)_76%)]">
          {text}
        </span>
      </motion.p>
    </div>
  );
};

export default BuilderScene;
