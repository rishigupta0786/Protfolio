import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

// Every section flies in with a scroll-linked 3D tilt/scale and drifts out on exit.
// A giant outlined "ghost" word slides horizontally behind it at a different speed.
const SectionWrapper = (Component, idName, ghost = "") =>
  function HOC() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const p = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 });

    const scale = useTransform(p, [0, 0.22, 0.82, 1], [0.84, 1, 1, 0.92]);
    const rotateX = useTransform(p, [0, 0.22, 0.82, 1], [16, 0, 0, -6]);
    const y = useTransform(p, [0, 0.22, 0.82, 1], [160, 0, 0, -80]);
    const opacity = useTransform(p, [0, 0.14, 0.88, 1], [0, 1, 1, 0.15]);
    const blur = useTransform(p, [0, 0.14, 0.88, 1], [10, 0, 0, 6]);
    const filter = useTransform(blur, (b) => `blur(${b}px)`);
    const ghostX = useTransform(p, [0, 1], ["35%", "-55%"]);

    return (
      <motion.section
        ref={ref}
        id={idName}
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        style={{ scale, rotateX, y, opacity, filter, transformPerspective: 1400, transformOrigin: "50% 100%", overflowX: "clip" }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        {ghost && (
          <motion.div
            aria-hidden
            style={{ x: ghostX, zIndex: -1 }}
            className="absolute top-4 left-0 select-none pointer-events-none whitespace-nowrap font-display font-bold uppercase leading-none text-outline opacity-40 text-[22vw]"
          >
            {ghost}
          </motion.div>
        )}
        <Component />
      </motion.section>
    );
  };

export default SectionWrapper;
