import { motion } from "framer-motion";
import { textVariant } from "../../utils/motion";

const SectionHeading = ({ index, eyebrow, title, subtitle, center = false }) => (
  <motion.div variants={textVariant()} className={`mb-14 ${center ? "text-center" : ""}`}>
    <p
      className={`font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-cyan-300/90 flex items-center gap-3 ${
        center ? "justify-center" : ""
      }`}
    >
      <span className="text-violet-400">{index}</span>
      <span className="h-px w-10 bg-gradient-to-r from-violet-400 to-cyan-300" />
      {eyebrow}
    </p>
    <h2 className="mt-4 font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05]">
      {title}
    </h2>
    {subtitle && <p className={`mt-4 max-w-2xl text-secondary text-base sm:text-lg ${center ? "mx-auto" : ""}`}>{subtitle}</p>}
  </motion.div>
);

export default SectionHeading;
