import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

// Moves its children vertically at a different speed than the page scroll.
// speed > 0 drifts up faster/slower depending on sign; use alternating values for "staggered columns".
const Parallax = ({ children, speed = 0.2, rotate = 0, className = "" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const y = useTransform(p, [0, 1], [speed * 220, -speed * 220]);
  const r = useTransform(p, [0, 1], [-rotate, rotate]);
  return (
    <motion.div ref={ref} style={{ y, rotate: r }} className={className}>
      {children}
    </motion.div>
  );
};

export default Parallax;
