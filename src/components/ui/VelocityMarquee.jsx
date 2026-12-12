import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useRef } from "react";

const wrap = (min, max, v) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

// Giant marquee: drifts on its own, but speeds up, reverses and skews with scroll velocity.
const VelocityMarquee = ({ words, baseVelocity = -4, className = "" }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skewX = useTransform(smooth, [-3000, 0, 3000], [14, 0, -14], { clamp: true });
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  const chunk = (
    <span className="flex items-center shrink-0">
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={i % 2 ? "text-outline" : "text-white"}>{w}</span>
          <span className="mx-6 sm:mx-10 text-gradient text-[0.5em]">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`overflow-hidden whitespace-nowrap py-6 ${className}`} aria-hidden>
      <motion.div
        style={{ x, skewX }}
        className="flex w-max font-display font-bold uppercase leading-none text-[13vw] sm:text-[9vw] tracking-tight"
      >
        {chunk}
        {chunk}
        {chunk}
        {chunk}
      </motion.div>
    </div>
  );
};

export default VelocityMarquee;
