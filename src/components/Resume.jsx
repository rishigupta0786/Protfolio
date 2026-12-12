import { motion } from "framer-motion";
import { FiDownload, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import resumePage1 from "../assets/resume.jpg";
import { EASE } from "../utils/motion";
import Magnetic from "./ui/Magnetic";

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Rishi-Gupta-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen px-4 sm:px-8 pt-32 pb-16 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="w-full max-w-[880px] flex flex-wrap items-end justify-between gap-4 mb-8"
      >
        <div>
          <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-secondary hover:text-cyan-300 transition-colors">
            <FiArrowLeft /> Back home
          </Link>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-white">
            My <span className="text-gradient">Résumé</span>
          </h1>
        </div>
        <Magnetic>
          <button onClick={handleDownload} className="btn btn-primary">
            <FiDownload /> Download PDF
          </button>
        </Magnetic>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 60, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: EASE }}
        className="relative w-full max-w-[880px] p-[2px] rounded-2xl bg-gradient-to-br from-violet-500/60 via-cyan-300/40 to-pink-400/60 shadow-[0_30px_120px_-20px_rgba(139,92,246,0.5)]"
      >
        <img src={resumePage1} alt="Resume" className="w-full h-auto rounded-[0.9rem] bg-white" />
      </motion.div>
    </main>
  );
};

export default Resume;
