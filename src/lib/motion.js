// Shared Framer Motion settings. One feel across the site: a short rise and
// fade on a strong ease-out. Every helper returns nothing under reduced motion.

export const EASE_OUT = [0.23, 1, 0.32, 1];

export const fadeUp = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: EASE_OUT },
};

export const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.3, ease: EASE_OUT },
};

// For below-the-fold content, spread this onto a motion.* element. It plays
// once when scrolled into view.
export const revealOnView = (prefersReducedMotion, extra = {}) =>
    prefersReducedMotion
        ? {}
        : {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: '-60px' },
              transition: { duration: 0.4, ease: EASE_OUT, ...extra },
          };

// Hero entrance, one beat at a time
export const heroBeat = (prefersReducedMotion, delay = 0) =>
    prefersReducedMotion
        ? {}
        : {
              initial: { opacity: 0, y: 12 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.45, ease: EASE_OUT, delay },
          };
