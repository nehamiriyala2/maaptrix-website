import type { Transition, Variants } from "motion/react";
import { EASE } from "./variants";

/*
 * Per-page motion personalities.
 *
 * Every page shares the same primitives (Motion.tsx) but not the same feel: each tone
 * below sets its own entrance distance, direction, cadence and easing for the page
 * header, and its own way of revealing the header visual. Pages pick a tone; nothing
 * is forced site-wide.
 *
 *   story        About          slow, narrative; images open through a rising mask
 *   interactive  Why Maaptrix   quick, springy; the visual settles in 3D
 *   showcase     Products       horizontal; the visual wipes in from the right
 *   dynamic      Transport      brisk; the visual wipes left-to-right like a passing bus
 *   dashboard    Management     crisp and short; the visual simply settles into place
 *   steps        How We Work    one item at a time, sliding in from the left
 *   minimal      Contact        a quiet fade with very little travel
 */
export type PageTone = "story" | "interactive" | "showcase" | "dynamic" | "dashboard" | "steps" | "minimal";

/** Ease-in-out for mechanical motion (wipes, route drawing). */
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

const spring: Transition = { type: "spring", stiffness: 210, damping: 28, mass: 0.9 };

type ToneConfig = {
  /** Header copy container (stagger + initial delay). */
  group: Variants;
  /** Each header copy line. */
  item: Variants;
  /** Outer header visual frame. */
  media: Variants;
  /** Photo inside the frame (counter-motion: zoom / drift settles). */
  mediaInner?: Variants;
};

const group = (stagger: number, delayChildren: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
});

export const TONES: Record<PageTone, ToneConfig> = {
  story: {
    group: group(0.14, 0.15),
    item: {
      hidden: { opacity: 0, y: 28 },
      show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
    },
    media: {
      hidden: { clipPath: "inset(100% 0% 0% 0% round 24px)" },
      show: { clipPath: "inset(0% 0% 0% 0% round 24px)", transition: { duration: 1.4, delay: 0.2, ease: EASE } },
    },
    mediaInner: {
      hidden: { scale: 1.18 },
      show: { scale: 1, transition: { duration: 1.8, delay: 0.2, ease: EASE } },
    },
  },
  interactive: {
    group: group(0.07, 0.05),
    item: {
      hidden: { opacity: 0, y: 18 },
      show: { opacity: 1, y: 0, transition: spring },
    },
    media: {
      hidden: { opacity: 0, rotateX: 14, rotateY: -12, y: 36, scale: 0.95 },
      show: { opacity: 1, rotateX: 0, rotateY: 0, y: 0, scale: 1, transition: { ...spring, delay: 0.25, opacity: { duration: 0.5, delay: 0.25 } } },
    },
  },
  showcase: {
    group: group(0.08, 0.1),
    item: {
      hidden: { opacity: 0, x: -28 },
      show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
    },
    media: {
      hidden: { clipPath: "inset(0% 0% 0% 100% round 24px)" },
      show: { clipPath: "inset(0% 0% 0% 0% round 24px)", transition: { duration: 1.2, delay: 0.25, ease: EASE } },
    },
    mediaInner: {
      hidden: { scale: 1.12, x: 40 },
      show: { scale: 1, x: 0, transition: { duration: 1.5, delay: 0.25, ease: EASE } },
    },
  },
  dynamic: {
    group: group(0.06, 0.05),
    item: {
      hidden: { opacity: 0, y: 16 },
      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
    },
    media: {
      hidden: { clipPath: "inset(0% 100% 0% 0% round 24px)" },
      show: { clipPath: "inset(0% 0% 0% 0% round 24px)", transition: { duration: 1.1, delay: 0.3, ease: EASE_IN_OUT } },
    },
    mediaInner: {
      hidden: { x: -60, scale: 1.08 },
      show: { x: 0, scale: 1, transition: { duration: 1.3, delay: 0.3, ease: EASE } },
    },
  },
  dashboard: {
    group: group(0.05, 0.05),
    item: {
      hidden: { opacity: 0, y: 10 },
      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
    },
    media: {
      hidden: { opacity: 0, scale: 0.985, y: 12 },
      show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, delay: 0.2, ease: EASE } },
    },
  },
  steps: {
    group: group(0.12, 0.1),
    item: {
      hidden: { opacity: 0, x: -16 },
      show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
    },
    media: {
      hidden: { opacity: 0, y: 24 },
      show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.55, ease: EASE } },
    },
  },
  minimal: {
    group: group(0.06, 0.05),
    item: {
      hidden: { opacity: 0, y: 8 },
      show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
    },
    media: {
      hidden: { opacity: 0 },
      show: { opacity: 1, transition: { duration: 0.6, delay: 0.2, ease: EASE } },
    },
  },
};

/**
 * Reduced-motion stand-in for any clip/mask reveal: a plain fade. It also opens the clip
 * instantly, because the server HTML (rendered before the preference is known) may
 * already carry the closed clip-path.
 */
export const REDUCED_FADE: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0% 0% 0% 0%)" },
  show: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.6, ease: EASE, clipPath: { duration: 0 } } },
};

/** Scroll-reveal flavours used by StaggerItem / Reveal `kind`. */
export type RevealKind = "up" | "left" | "right" | "scale" | "fade" | "pop" | "wipe" | "roll" | "turn";

export const REVEAL_KINDS: Record<RevealKind, Variants> = {
  up: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  },
  left: {
    hidden: { opacity: 0, x: -32 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
  },
  right: {
    hidden: { opacity: 0, x: 32 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE } },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.96 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE } },
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
  },
  /** Markers and small tokens: grow from a point, settle without overshoot. */
  pop: {
    hidden: { opacity: 0, scale: 0.4 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 320, damping: 26 } },
  },
  /** Horizontal mask: the element is uncovered left to right. */
  wipe: {
    hidden: { opacity: 0, clipPath: "inset(0% 100% 0% 0%)" },
    show: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, ease: EASE } },
  },
  /** Numbers: rise into place inside a clipping parent (odometer-like). */
  roll: {
    hidden: { y: "105%" },
    show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
  },
  /** Icons: turn and grow into place. */
  turn: {
    hidden: { opacity: 0, rotate: -60, scale: 0.6 },
    show: { opacity: 1, rotate: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
  },
};
