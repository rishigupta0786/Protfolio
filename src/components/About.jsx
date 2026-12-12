import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { services, aboutText } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";
import Parallax from "./ui/Parallax";

const About = () => (
  <>
    <SectionHeading index="01" eyebrow="Introduction" title="Overview" />

    <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
      <motion.p
        variants={fadeIn("up", "", 0.1, 0.9)}
        className="lg:col-span-2 text-secondary text-lg sm:text-xl leading-relaxed"
      >
        {aboutText}
      </motion.p>

      <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
        {services.map((s, i) => (
          <Parallax key={s.title} speed={[0.16, -0.12, 0.22, -0.1][i]} rotate={[1.5, -1.5, -1, 1][i]}>
          <motion.div variants={fadeIn("up", "", 0.15 + i * 0.1, 0.8)} className="h-full">
            <SpotlightCard className="h-full group">
              <div className="p-7 flex flex-col h-full">
                <div className="flex items-start justify-between">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20 border border-white/10 grid place-items-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <img src={s.icon} alt="" className="h-9 w-9 object-contain" />
                  </div>
                  <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-secondary leading-relaxed">{s.desc}</p>
              </div>
            </SpotlightCard>
          </motion.div>
          </Parallax>
        ))}
      </div>
    </div>
  </>
);

export default SectionWrapper(About, "about", "About me");
