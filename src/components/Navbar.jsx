import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { navLinks } from "../constants";
import { logo } from "../assets";
import { scrollToId } from "../utils/scroll";
import { EASE } from "../utils/motion";

const sectionIds = navLinks.filter((n) => n.id !== "resume").map((n) => n.id);

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onResume = pathname === "/resume";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll-spy
  useEffect(() => {
    if (onResume) return setActive("resume");
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onResume]);

  useEffect(() => {
    document.documentElement.classList.toggle("lenis-stopped", open);
    return () => document.documentElement.classList.remove("lenis-stopped");
  }, [open]);

  const go = (nav) => {
    setOpen(false);
    if (nav.id === "resume") return navigate("/resume");
    if (onResume) {
      navigate("/");
      setTimeout(() => scrollToId(nav.id), 250);
    } else scrollToId(nav.id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 2.1 }}
        className="fixed top-4 inset-x-0 z-40 px-4 flex justify-center"
      >
        <nav className="relative flex items-center justify-between w-full max-w-5xl rounded-full px-3 sm:px-4 py-2.5 border border-transparent">
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-0 rounded-full glass shadow-[0_10px_50px_-10px_rgba(0,0,0,0.8)] transition-opacity duration-300 ${
              scrolled || open ? "opacity-100" : "opacity-0"
            }`}
          />
          <Link to="/" onClick={() => scrollToId("home")} className="relative flex items-center gap-2.5 pl-1" data-cursor>
            <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
            <span className="font-display font-bold text-white text-[17px] hidden xs:block">Rishi Gupta</span>
          </Link>

          <LayoutGroup>
            <ul className="hidden md:flex items-center gap-1">
              {navLinks.map((nav) => (
                <li key={nav.id} className="relative">
                  <button
                    onClick={() => go(nav)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                      active === nav.id ? "text-white" : "text-secondary hover:text-white"
                    }`}
                  >
                    {active === nav.id && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                      />
                    )}
                    <span className="relative">{nav.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </LayoutGroup>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="md:hidden relative h-10 w-10 grid place-items-center rounded-full border border-white/10 bg-white/5"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-[2px] w-5 bg-white rounded transition-transform duration-300 ${
                  open ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 h-[2px] w-5 bg-white rounded transition-transform duration-300 ${
                  open ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-30 md:hidden bg-[#06060b] flex flex-col justify-center px-10"
          >
            <ul className="flex flex-col gap-5">
              {navLinks.map((nav, i) => (
                <motion.li
                  key={nav.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                >
                  <button
                    onClick={() => go(nav)}
                    className={`font-display text-4xl font-bold flex items-baseline gap-4 ${
                      active === nav.id ? "text-gradient" : "text-white"
                    }`}
                  >
                    <span className="font-mono text-xs text-secondary">0{i + 1}</span>
                    {nav.title}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
