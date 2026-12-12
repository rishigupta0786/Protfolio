import { motion } from "framer-motion";
import { EASE } from "../../utils/motion";

// Reveals text letter-by-letter (masked slide-up). Use inside a motion
// parent with whileInView, or pass `animate` directly via `trigger`.
const STOPS = [[167, 139, 250], [34, 211, 238], [244, 114, 182]];
const gradientAt = (t) => {
  const seg = t * (STOPS.length - 1);
  const i = Math.min(Math.floor(seg), STOPS.length - 2);
  const f = seg - i;
  const c = STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * f));
  return `rgb(${c.join(",")})`;
};

const SplitText = ({ text, className = "", delay = 0, stagger = 0.035, inView = false, gradient = false }) => {
  const total = text.replace(/ /g, "").length;
  let n = 0;
  const trigger = inView
    ? { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.6 } }
    : { initial: "hidden", animate: "show" };

  return (
    <motion.span
      className={`inline-block ${className}`}
      aria-label={text}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...trigger}
    >
      {text.split(" ").map((word, wi, arr) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
          {word.split("").map((ch, ci) => (
            <span key={ci} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
              <motion.span
                className="inline-block"
                style={gradient ? { color: gradientAt(n++ / Math.max(total - 1, 1)) } : undefined}
                variants={{
                  hidden: { y: "110%", rotate: 6, opacity: 0 },
                  show: { y: 0, rotate: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
                }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
          {wi < arr.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
};

export default SplitText;
