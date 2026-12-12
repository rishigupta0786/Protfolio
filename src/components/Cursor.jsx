import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Trailing glow ring + dot. Grows over interactive elements. Desktop only.
const Cursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 180, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHover(!!e.target.closest?.("a, button, input, textarea, [data-cursor]"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{ x, y }}
        className="fixed top-0 left-0 z-[80] pointer-events-none -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-white mix-blend-difference"
      />
      <motion.div
        style={{ x: rx, y: ry }}
        className="fixed top-0 left-0 z-[80] pointer-events-none"
      >
        <motion.div
          animate={{ scale: hover ? 1.9 : 1, opacity: hover ? 0.9 : 0.6 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="-ml-5 -mt-5 h-10 w-10 rounded-full border border-cyan-300/70 bg-cyan-300/[0.06] shadow-[0_0_25px_rgba(34,211,238,0.35)]"
        />
      </motion.div>
    </>
  );
};

export default Cursor;
