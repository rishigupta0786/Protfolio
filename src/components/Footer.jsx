import { FiArrowUp, FiGithub } from "react-icons/fi";
import { scrollToId } from "../utils/scroll";
import { socials } from "../constants";

const Footer = () => (
  <footer className="relative border-t border-white/10 mt-10">
    <div className="max-w-7xl mx-auto px-6 sm:px-16 py-10 flex flex-col sm:flex-row gap-6 items-center justify-between">
      <div className="text-center sm:text-left">
        <p className="font-display font-bold text-lg text-white">
          Rishi <span className="text-gradient">Gupta</span>
        </p>
        <p className="text-sm text-secondary mt-1">
          Designed & built with React, Framer Motion & Three.js · © {new Date().getFullYear()}
        </p>
      </div>
      <div className="flex items-center gap-3">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.name}
            className="h-11 w-11 grid place-items-center rounded-full glass hover:border-cyan-300/60 hover:text-cyan-300 transition"
          >
            <FiGithub />
          </a>
        ))}
        <button
          onClick={() => scrollToId("home")}
          aria-label="Back to top"
          className="h-11 w-11 grid place-items-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 hover:-translate-y-1 transition"
        >
          <FiArrowUp />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
