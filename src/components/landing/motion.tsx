"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/*
 * Motion primitives for the homepage. One easing curve and a short set of
 * durations keep every section on the same rhythm. MotionProvider sets
 * reducedMotion="user", so transforms are dropped for people who ask for less motion.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: "-80px" } as const;

/** Fade + rise when the block scrolls into view. */
export function Rise({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Tag>
  );
}

const group: Variants = {
  hidden: {},
  show: (stagger: number = 0.07) => ({ transition: { staggerChildren: stagger, delayChildren: 0.05 } }),
};

const child: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** A list whose items enter one after another (30–80ms apart). */
export function Stagger({
  children,
  className,
  stagger = 0.07,
  as = "ul",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "ul" | "ol" | "div";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={group} custom={stagger} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "li",
}: {
  children: ReactNode;
  className?: string;
  as?: "li" | "div";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={child}>
      {children}
    </Tag>
  );
}

/** A line that draws itself along one axis when it scrolls into view. */
export function DrawLine({
  className,
  axis = "x",
  delay = 0.1,
  duration = 1.4,
}: {
  className?: string;
  axis?: "x" | "y";
  delay?: number;
  duration?: number;
}) {
  const from = axis === "x" ? { scaleX: 0 } : { scaleY: 0 };
  const to = axis === "x" ? { scaleX: 1 } : { scaleY: 1 };
  return (
    <motion.span
      aria-hidden
      initial={from}
      whileInView={to}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
      style={{ transformOrigin: axis === "x" ? "left center" : "center top" }}
      className={className}
    />
  );
}

/** Photograph that settles from a slight zoom inside its (clipped) frame as it is revealed. */
export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.3, ease: EASE }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
