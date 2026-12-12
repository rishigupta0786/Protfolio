import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "../utils/motion";

const Preloader = () => {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("lenis-stopped");
    const start = performance.now();
    const dur = 1800;
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) document.documentElement.classList.remove("lenis-stopped");
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#06060b]"
        >
          <div className="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_50%_60%,rgba(139,92,246,0.35),transparent_55%)]" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative font-display text-3xl sm:text-5xl font-bold tracking-tight text-white"
          >
            Rishi <span className="text-gradient">Gupta</span>
          </motion.p>
          <p className="relative mt-3 font-mono text-xs uppercase tracking-[0.4em] text-secondary">
            Portfolio · {new Date().getFullYear()}
          </p>
          <div className="relative mt-10 h-[2px] w-56 overflow-hidden rounded bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 via-cyan-300 to-pink-400"
              style={{ width: `${count}%` }}
            />
          </div>
          <p className="relative mt-4 font-mono text-sm text-white/70 tabular-nums">{count}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
