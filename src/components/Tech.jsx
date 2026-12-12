import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";

const Row = ({ items, reverse = false }) => (
  <div className="marquee-mask overflow-hidden">
    <div
      className={`marquee-track flex w-max gap-5 py-2 ${
        reverse ? "animate-marquee-reverse" : "animate-marquee"
      }`}
    >
      {[...items, ...items].map((t, i) => (
        <div
          key={`${t.name}-${i}`}
          className="glass flex items-center gap-3 rounded-full pl-3 pr-6 py-3 hover:border-cyan-300/50 hover:shadow-[0_0_30px_-6px_rgba(34,211,238,0.5)] transition"
        >
          <img src={t.icon} alt="" className="h-9 w-9 object-contain" />
          <span className="font-display font-semibold text-white whitespace-nowrap">{t.name}</span>
        </div>
      ))}
    </div>
  </div>
);

const Tech = () => {
  const half = Math.ceil(technologies.length / 2);
  return (
    <>
      <SectionHeading
        index="03"
        eyebrow="Tools & frameworks I love"
        title="Technologies"
      />

      <motion.div variants={fadeIn("up", "", 0.1, 0.9)} className="space-y-4 -mx-6 sm:-mx-16">
        <Row items={technologies.slice(0, half)} />
        <Row items={technologies.slice(half)} reverse />
      </motion.div>

      <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {technologies.map((t, i) => (
          <motion.div key={t.name} variants={fadeIn("up", "", i * 0.05, 0.7)}>
            <SpotlightCard className="group" data-cursor>
              <div className="flex flex-col items-center gap-3 py-7">
                <motion.img
                  src={t.icon}
                  alt={t.name}
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                  className="h-14 w-14 object-contain drop-shadow-[0_8px_20px_rgba(139,92,246,0.35)]"
                />
                <span className="font-mono text-xs uppercase tracking-widest text-secondary group-hover:text-white transition-colors">
                  {t.name}
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "tech", "Stack");
