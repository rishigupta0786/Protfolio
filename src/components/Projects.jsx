import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import { projects, projectsIntro, socials } from "../constants";
import { fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";
import SpotlightCard from "./ui/SpotlightCard";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const CARD_W = 580;
const GAP = 48;

const useMedia = (q) => {
  const [m, setM] = useState(() => (typeof window !== "undefined" ? window.matchMedia(q).matches : false));
  useEffect(() => {
    const mq = window.matchMedia(q);
    const h = () => setM(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, [q]);
  return m;
};

// trackX = horizontal translate of the gallery track (negative px). Drives per-card depth.
const ProjectCard = ({ index, name, description, tags, image, source_code_link, live_demo_link, trackX, horizontal }) => {
  const fallback = useMotionValue(0);
  const tx = trackX || fallback;
  const left = index * (CARD_W + GAP);
  const imgX = useTransform(tx, (v) => clamp((v + left) * -0.12, -70, 70));
  const rotateY = useTransform(tx, (v) => clamp((v + left) * 0.012, -14, 14));
  const lift = useTransform(tx, (v) => clamp(Math.abs(v + left) * -0.03, -26, 0));

  return (
    <motion.div
      style={horizontal ? { rotateY, y: lift, transformPerspective: 1400, width: CARD_W } : undefined}
      variants={horizontal ? undefined : fadeIn("up", "", (index % 2) * 0.15, 0.9)}
      className={`${horizontal ? "shrink-0" : "h-full"}`}
    >
      <Tilt
        tiltMaxAngleX={5}
        tiltMaxAngleY={5}
        glareEnable
        glareMaxOpacity={0.12}
        glareBorderRadius="1.5rem"
        scale={1.015}
        transitionSpeed={900}
        className="h-full"
      >
        <SpotlightCard className="group h-full">
          <div className="p-4 sm:p-5 flex flex-col h-full">
            <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-black/40">
              <motion.div style={horizontal ? { x: imgX, scale: 1.3 } : undefined} className="w-full h-full">
                <LazyLoadImage
                  src={image}
                  alt={name}
                  effect="blur"
                  wrapperClassName="!block w-full h-full"
                  className="w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#06060b]/80 via-transparent to-transparent opacity-80" />
              <span className="absolute top-3 left-3 font-mono text-xs rounded-full bg-black/50 backdrop-blur px-3 py-1 text-white/80 border border-white/10">
                0{index + 1}
              </span>
              <div className="absolute bottom-3 right-3 flex gap-2 translate-y-14 group-hover:translate-y-0 transition-transform duration-500">
                <a
                  href={source_code_link}
                  target="_blank"
                  rel="noreferrer"
                  title="Source code"
                  aria-label="View source code"
                  className="h-11 w-11 grid place-items-center rounded-full bg-white/15 backdrop-blur border border-white/20 text-white hover:bg-white hover:text-black transition"
                >
                  <FiGithub />
                </a>
                {live_demo_link && (
                  <a
                    href={live_demo_link}
                    target="_blank"
                    rel="noreferrer"
                    title="Live demo"
                    aria-label="View live demo"
                    className="h-11 w-11 grid place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-white hover:scale-110 transition"
                  >
                    <FiArrowUpRight size={20} />
                  </a>
                )}
              </div>
            </div>

            <div className="mt-6 px-1 flex-1 flex flex-col">
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-gradient transition-colors">{name}</h3>
              <p className="mt-2 text-sm sm:text-[15px] text-secondary leading-relaxed flex-1">{description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={`${name}-${tag.name}`} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs">
                    <span className={tag.color}>#{tag.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </Tilt>
    </motion.div>
  );
};

/* ---------- desktop: pinned section, vertical scroll drives a horizontal gallery ---------- */
const HorizontalProjects = () => {
  const outer = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(1800);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(track.current.scrollWidth - window.innerWidth, 0));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 26, restDelta: 0.0005 });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const bigX = useTransform(p, [0, 1], ["0%", "-60%"]);

  return (
    <section id="projects" ref={outer} className="relative" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        <motion.div
          aria-hidden
          style={{ x: bigX }}
          className="absolute top-[8%] left-0 whitespace-nowrap font-display font-bold uppercase leading-none text-outline opacity-30 text-[24vw]"
        >
          Selected Work · Selected Work
        </motion.div>

        <motion.div ref={track} style={{ x }} className="relative flex items-center will-change-transform pl-[8vw] pr-[10vw]" >
          <div className="shrink-0 w-[38vw] max-w-[560px] mr-16">
            <SectionHeading index="04" eyebrow="My work" title="Projects" />
            <p className="-mt-8 text-secondary text-base leading-relaxed">{projectsIntro}</p>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300 flex items-center gap-3">
              Keep scrolling <span className="inline-block animate-pulse">→</span>
            </p>
          </div>

          <div className="flex items-stretch" style={{ gap: GAP }}>
            {projects.map((project, index) => (
              <ProjectCard key={project.name} index={index} trackX={x} horizontal {...project} />
            ))}
          </div>

          <div className="shrink-0 ml-24 w-[360px]">
            <p className="font-display text-5xl font-bold text-white leading-tight">
              More on <span className="text-gradient">GitHub</span>
            </p>
            <a href={socials[0].href} target="_blank" rel="noreferrer" className="btn btn-primary mt-8">
              <FiGithub /> Explore repos <FiArrowUpRight />
            </a>
          </div>
        </motion.div>

        {/* progress */}
        <div className="absolute bottom-8 left-[8vw] right-[8vw] h-[2px] bg-white/10 rounded">
          <motion.div style={{ scaleX: p }} className="h-full origin-left rounded bg-gradient-to-r from-violet-500 via-cyan-300 to-pink-400" />
        </div>
      </div>
    </section>
  );
};

/* ---------- mobile / tablet: regular staggered grid ---------- */
const GridProjects = () => (
  <motion.section
    id="projects"
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.1 }}
    className="sm:px-16 px-6 py-20 max-w-7xl mx-auto"
  >
    <SectionHeading index="04" eyebrow="My work" title="Projects" subtitle={projectsIntro} />
    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((project, index) => (
        <ProjectCard key={project.name} index={index} {...project} />
      ))}
    </div>
  </motion.section>
);

const Projects = () => {
  const desktop = useMedia("(min-width: 1024px)");
  return desktop ? <HorizontalProjects /> : <GridProjects />;
};

export default Projects;
