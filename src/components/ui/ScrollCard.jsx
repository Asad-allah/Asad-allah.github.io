import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Desktop card: rises and fades in as it comes up the screen, fades softly as it leaves the top.
// Same scroll-linked mechanism as the mobile reading cards (framer useScroll). Under md the
// card keeps whatever `fallback` props it had, so phones are unchanged.
const useDesktop = () => {
  const [d, setD] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setD(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
};

const ScrollCard = ({ i = 0, className = "", fallback = {}, children }) => {
  const ref = useRef(null);
  const desktop = useDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const d = Math.min(i, 3) * 0.035;
  const opacity = useTransform(scrollYProgress, [0.05 + d, 0.26 + d, 0.76, 0.97], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0.05 + d, 0.26 + d, 0.76, 0.97], [48, 0, 0, -28]);
  return (
    <motion.div ref={ref} className={className} {...(desktop ? { style: { opacity, y } } : fallback)}>
      {children}
    </motion.div>
  );
};

export default ScrollCard;
