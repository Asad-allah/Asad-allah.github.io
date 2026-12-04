import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Home section wrapper. Plain flow, same page background, no sheet edge or overlap.
// As a section's bottom edge rises through the screen its content fades out
// (opacity only), so it has left before the next section's content comes in.
const Slide = ({ as: Tag = "section", id, fade = true, className = "", children }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end 0.62", "end 0.45"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  return (
    <Tag ref={ref} id={id} data-slide="" className={`relative bg-[#FAFAFA] ${className}`}>
      {fade ? <motion.div style={{ opacity }}>{children}</motion.div> : children}
    </Tag>
  );
};

export default Slide;
