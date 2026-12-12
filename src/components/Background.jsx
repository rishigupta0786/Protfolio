import { Suspense } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { StarsCanvas } from "./canvas";

const Blob = ({ scroll, to, style }) => {
  const y = useTransform(scroll, [0, 1], [0, to]);
  return (
    <motion.div
      style={{ y, position: "absolute", top: style.top, left: style.left, right: style.right, bottom: style.bottom, width: style.width, height: style.height }}
    >
      <div className="blob" style={{ inset: 0, background: style.background, opacity: style.opacity, animationDelay: style.animationDelay }} />
    </motion.div>
  );
};

const Background = () => {
  const { scrollYProgress } = useScroll();
  return (
  <>
    <div className="aurora" aria-hidden>
      <Blob scroll={scrollYProgress} to={-900} style={{ width: 620, height: 620, top: "-12%", left: "-8%", background: "#6d28d9" }} />
      <Blob scroll={scrollYProgress} to={700} style={{ width: 520, height: 520, top: "30%", right: "-10%", background: "#0891b2", animationDelay: "-6s" }} />
      <Blob scroll={scrollYProgress} to={-1300} style={{ width: 460, height: 460, top: "85%", left: "30%", background: "#be185d", opacity: 0.3, animationDelay: "-11s" }} />
    </div>
    <div className="grid-overlay" aria-hidden />
    <Suspense fallback={null}>
      <StarsCanvas />
    </Suspense>
    <div className="grain" aria-hidden />
  </>
  );
};

export default Background;
