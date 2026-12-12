// Scrolls to a section id using Lenis (if mounted) with a native fallback.
export const scrollToId = (id) => {
  const lenis = window.__lenis;
  if (id === "home") {
    lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  lenis
    ? lenis.scrollTo(el, { offset: -20, duration: 1.6 })
    : el.scrollIntoView({ behavior: "smooth" });
};
