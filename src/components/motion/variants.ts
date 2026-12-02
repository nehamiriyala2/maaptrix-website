import type { Transition, Variants } from "motion/react";

/*
 * Shared Motion variants for the whole site. One easing curve and a small set of
 * durations keep every page on the same rhythm. Only opacity and transform are
 * animated (no layout properties), and MotionProvider sets reducedMotion="user",
 * so transforms are skipped for people who ask for less motion.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = { fast: 0.25, base: 0.7, slow: 1.1 } as const;

/** Viewport trigger used by every scroll reveal: fire once, slightly before the element is fully in view. */
export const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.base, ease: EASE } },
};

/** Hero media: fades in and settles from a slightly larger scale. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE } },
};

/** Photograph inside a clipped frame: settles from a gentle zoom. */
export const imageZoom: Variants = {
  hidden: { scale: 1.08 },
  show: { scale: 1, transition: { duration: 1.4, ease: EASE } },
};

/** Parent that staggers its children (30–100ms apart). */
export const staggerContainer = (stagger = 0.08, delayChildren = 0.05): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Hero copy: lines rise in one after another on page load. */
export const heroContainer: Variants = staggerContainer(0.09, 0.1);
export const heroItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Navigation dropdown panel and its rows. Exit is faster than enter. */
export const dropdownPanel: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.98, transition: { duration: 0.15, ease: EASE } },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.24, ease: EASE, staggerChildren: 0.04, delayChildren: 0.04 },
  },
};
export const dropdownItem: Variants = {
  hidden: { opacity: 0, y: 4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE } },
};

/** Slow, gentle vertical drift for floating notification cards. */
export const floatLoop = (distance = 8, duration = 6, delay = 0): { y: number[]; transition: Transition } => ({
  y: [0, -distance, 0],
  transition: { duration, delay, ease: "easeInOut", repeat: Infinity },
});
