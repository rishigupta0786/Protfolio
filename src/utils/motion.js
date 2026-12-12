export const EASE = [0.22, 1, 0.36, 1];

export const textVariant = (delay = 0) => ({
  hidden: { y: 40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.9, delay, ease: EASE } },
});

export const fadeIn = (direction, type, delay = 0, duration = 0.8) => ({
  hidden: {
    x: direction === "left" ? 80 : direction === "right" ? -80 : 0,
    y: direction === "up" ? 80 : direction === "down" ? -80 : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: { duration, delay, ease: EASE },
  },
});

export const zoomIn = (delay = 0, duration = 0.7) => ({
  hidden: { scale: 0.8, opacity: 0 },
  show: { scale: 1, opacity: 1, transition: { duration, delay, ease: EASE } },
});

export const slideIn = (direction, type, delay = 0, duration = 0.9) => ({
  hidden: {
    x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
    y: direction === "up" ? "100%" : direction === "down" ? "-100%" : 0,
  },
  show: { x: 0, y: 0, transition: { duration, delay, ease: EASE } },
});

export const staggerContainer = (staggerChildren = 0.12, delayChildren = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});
