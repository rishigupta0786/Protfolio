import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { FiArrowDownRight, FiDownload, FiSend } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import avatar from "../assets/avatar.jpg";
import { heroContent, stats } from "../constants";
import { scrollToId } from "../utils/scroll";
import { EASE } from "../utils/motion";
import SplitText from "./ui/SplitText";
import Magnetic from "./ui/Magnetic";
import Counter from "./ui/Counter";

// A decorative layer with its own scroll speed + mouse depth.
const Layer = ({ depth = 1, scroll, scrollAmount = -200, mx, my, className = "", children, style }) => {
  const sy = useTransform(scroll, [0, 1], [0, scrollAmount]);
  const x = useTransform(mx, (v) => v * depth * 90);
  const y = useTransform([sy, my], ([a, b]) => a + b * depth * 90);
  return (
    <motion.div style={{ x, y, ...style }} className={`absolute pointer-events-none ${className}`}>
      {children}
    </motion.div>
  );
};

const START = 2.0; // seconds — waits for the preloader

const RoleSwitcher = () => {
  const [i, setI] = useState(0);
  const n = heroContent.roles.length;
  useEffect(() => {
    let t;
    const begin = setTimeout(() => {
      t = setInterval(() => setI((p) => (p + 1) % n), 2600);
    }, (START + 2.2) * 1000);
    return () => {
      clearTimeout(begin);
      clearInterval(t);
    };
  }, [n]);

  // all roles live in one grid cell; the active one slides in, the previous one slides out
  return (
    <span className="relative inline-grid justify-items-center lg:justify-items-start h-[1.3em] overflow-hidden align-bottom">
      {heroContent.roles.map((role, j) => {
        const active = j === i;
        const left = j === (i - 1 + n) % n;
        return (
          <motion.span
            key={role}
            initial={false}
            animate={{ y: active ? "0%" : left ? "-110%" : "110%", opacity: active ? 1 : 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="font-semibold whitespace-nowrap text-cyan-300 [text-shadow:0_0_28px_rgba(34,211,238,0.55)]"
            style={{ gridArea: "1 / 1" }}
            aria-hidden={!active}
          >
            {role}
          </motion.span>
        );
      })}
    </span>
  );
};

const Hero = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const scaleText = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const yPortrait = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const scalePortrait = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const rotPortrait = useTransform(scrollYProgress, [0, 1], [0, 9]);
  const bigX = useTransform(scrollYProgress, [0, 1], ["8%", "-45%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  // mouse position (-0.5..0.5) drives depth layers
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });
  useEffect(() => {
    const move = (e) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [rawX, rawY]);
  const bigMx = useTransform(mx, (v) => v * -60);

  // pointer-driven 3D tilt for the portrait
  const tx = useMotionValue(0);
  const ty = useMotionValue(0);
  const rx = useSpring(useTransform(ty, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(tx, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 16 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    tx.set((e.clientX - r.left) / r.width - 0.5);
    ty.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    tx.set(0);
    ty.set(0);
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen w-full overflow-hidden">
      {/* ---------- depth layers ---------- */}
      <motion.div style={{ opacity: fade }} className="absolute inset-0 z-0 overflow-hidden" aria-hidden>
        <motion.div
          style={{ x: bigX }}
          className="absolute top-[36%] left-0 whitespace-nowrap font-display font-bold uppercase leading-none text-outline opacity-40 text-[26vw]"
        >
          <motion.span style={{ x: bigMx }} className="inline-block">
            Developer · Designer · Creator
          </motion.span>
        </motion.div>

        <Layer mx={mx} my={my} scroll={scrollYProgress} depth={0.5} scrollAmount={-260} className="left-[6%] top-[20%]">
          <div className="h-72 w-72 rounded-full border border-white/10 animate-spin-slow [animation-duration:30s]">
            <div className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#22d3ee]" />
          </div>
        </Layer>
        <Layer mx={mx} my={my} scroll={scrollYProgress} depth={1.6} scrollAmount={-520} className="right-[8%] bottom-[10%]">
          <div className="h-40 w-40 rounded-full bg-[radial-gradient(circle_at_30%_30%,#a78bfa,#6d28d9_55%,#1e1b4b)] shadow-[0_0_80px_rgba(139,92,246,0.6)]" />
        </Layer>
        <Layer mx={mx} my={my} scroll={scrollYProgress} depth={1.1} scrollAmount={-380} className="left-[44%] top-[14%]">
          <div className="h-16 w-16 rotate-45 rounded-xl border border-pink-300/50 bg-pink-400/10 backdrop-blur" />
        </Layer>
        <Layer mx={mx} my={my} scroll={scrollYProgress} depth={0.8} scrollAmount={-150} className="left-[38%] bottom-[16%]">
          <div className="grid grid-cols-5 gap-3">
            {Array.from({ length: 25 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/30" />
            ))}
          </div>
        </Layer>
        <Layer mx={mx} my={my} scroll={scrollYProgress} depth={2} scrollAmount={-700} className="right-[34%] top-[8%]">
          <div className="h-5 w-5 rounded-full bg-cyan-300/80 blur-[2px]" />
        </Layer>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 max-w-7xl mx-auto min-h-screen px-6 sm:px-16 pt-28 pb-24 flex flex-col lg:flex-row items-center justify-center gap-14 lg:gap-8"
      >
        {/* ---------- text ---------- */}
        <motion.div style={{ y: yText, scale: scaleText }} className="w-full lg:w-[58%] text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: START, duration: 0.7, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full glass px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-secondary"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping2" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Open to opportunities
          </motion.div>

          <h1 className="mt-7 font-display font-bold text-white leading-[0.95] text-[44px] xs:text-[56px] sm:text-[72px] xl:text-[92px]">
            <span className="block text-white/60 text-[0.42em] font-medium tracking-normal mb-2">
              <SplitText text="Hey, I'm" delay={START} />
            </span>
            <span className="block pb-2">
              <SplitText text={heroContent.name} delay={START + 0.25} stagger={0.05} gradient />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: START + 0.9, duration: 0.8, ease: EASE }}
            className="mt-6 text-xl sm:text-2xl text-white/90 font-display"
          >
            I'm a <RoleSwitcher />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: START + 1.05, duration: 0.8, ease: EASE }}
            className="mt-4 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-secondary leading-relaxed"
          >
            {heroContent.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: START + 1.2, duration: 0.8, ease: EASE }}
            className="mt-9 flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <Magnetic>
              <button onClick={() => navigate("/resume")} className="btn btn-primary">
                <FiDownload /> {heroContent.cta1}
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => scrollToId("contact")} className="btn btn-ghost">
                <FiSend /> {heroContent.cta2}
              </button>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: START + 1.5, duration: 0.9 }}
            className="mt-12 hidden sm:flex gap-10 justify-center lg:justify-start"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold text-white">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="text-xs uppercase tracking-widest text-secondary mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ---------- portrait ---------- */}
        <motion.div style={{ y: yPortrait, scale: scalePortrait, rotate: rotPortrait }} className="w-full lg:w-[42%]">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: START + 0.3, duration: 1.1, ease: EASE }}
          className="relative w-full flex justify-center"
          style={{ perspective: 1000 }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
            {/* rotating gradient halo */}
            <div className="absolute -inset-[3px] rounded-[2rem] overflow-hidden">
              <div className="absolute -inset-[60%] animate-spin-slow bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#f472b6,#8b5cf6)]" />
            </div>
            <div className="absolute -inset-10 rounded-full bg-violet-600/25 blur-3xl -z-10" />

            <div className="relative w-[270px] h-[340px] sm:w-[340px] sm:h-[430px] rounded-[2rem] overflow-hidden bg-primary">
              <img src={avatar} alt="Rishi Gupta" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06060b]/70 via-transparent to-transparent" />
            </div>

            {/* floating chips */}
            {heroContent.chips.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: START + 1 + i * 0.15, type: "spring", stiffness: 200, damping: 14 }}
                className={`absolute glass rounded-full px-4 py-2 text-sm font-medium text-white shadow-xl animate-float ${
                  ["-left-8 top-10", "-right-6 top-1/2", "left-2 -bottom-5"][i]
                }`}
                style={{ animationDelay: `${i * 1.2}s`, transform: "translateZ(60px)" }}
              >
                {c}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollToId("about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: START + 1.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-secondary hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="relative h-9 w-[22px] rounded-full border border-white/30 flex justify-center pt-1.5">
          <span className="h-1.5 w-1 rounded-full bg-cyan-300 animate-scroll-dot" />
        </span>
      </motion.button>
    </section>
  );
};

export default Hero;
