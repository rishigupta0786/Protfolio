import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { SectionWrapper } from "../hoc";
import { experiences } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <>
      <SectionHeading index="02" eyebrow="What I have done so far" title="Work Experience" />

      <div ref={ref} className="relative pl-8 sm:pl-14">
        {/* timeline rail */}
        <div className="absolute left-[7px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-white/10 rounded" />
        <motion.div
          style={{ scaleY }}
          className="absolute left-[7px] sm:left-[15px] top-2 bottom-2 w-[2px] origin-top rounded bg-gradient-to-b from-violet-500 via-cyan-300 to-pink-400 shadow-[0_0_14px_rgba(34,211,238,0.7)]"
        />

        <div className="space-y-10">
          {experiences.map((exp, idx) => (
            <motion.div key={idx} variants={fadeIn("up", "", 0.1, 0.9)} className="relative">
              {/* node */}
              <span className="absolute -left-[33px] sm:-left-[47px] top-9 h-4 w-4 sm:h-[18px] sm:w-[18px] rounded-full bg-primary border-2 border-cyan-300 grid place-items-center">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
              </span>

              <SpotlightCard>
                <div className="p-6 sm:p-9 grid md:grid-cols-[240px_1fr] gap-8">
                  <div>
                    <div className="h-20 w-20 rounded-2xl grid place-items-center border border-white/10" style={{ background: exp.iconBg }}>
                      <img src={exp.icon} alt={exp.company_name} className="h-12 w-12 object-contain" />
                    </div>
                    <p className="mt-5 inline-block rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 font-mono text-xs text-cyan-200">
                      {exp.date}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">{exp.title}</h3>
                    <p className="mt-1 text-lg text-gradient font-semibold inline-block">@ {exp.company_name}</p>
                    <ul className="mt-6 space-y-3">
                      {exp.points.map((point, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: 24 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.8 }}
                          transition={{ delay: i * 0.1, duration: 0.6 }}
                          className="flex gap-3 text-secondary leading-relaxed"
                        >
                          <span className="mt-1 h-5 w-5 shrink-0 rounded-full bg-violet-500/20 grid place-items-center text-violet-300">
                            <FiCheck size={12} />
                          </span>
                          {point}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "exp", "Experience");
