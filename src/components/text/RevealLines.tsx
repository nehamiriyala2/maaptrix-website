"use client";

import { Fragment, type ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { EASE, VIEWPORT } from "@/components/motion/variants";
import { isHeading, plainText, tokenize } from "./split";

const TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

type Props = {
  children: ReactNode;
  as?: keyof typeof TAGS;
  id?: string;
  className?: string;
  /** "view": once, when scrolled into view (default). "load": as soon as the page loads (hero). */
  trigger?: "view" | "load";
  delay?: number;
  stagger?: number;
  duration?: number;
};

const word: Variants = {
  hidden: { y: "100%" },
  show: (t: { delay: number; duration: number }) => ({
    y: "0%",
    transition: { duration: t.duration, delay: t.delay, ease: EASE },
  }),
};

/**
 * Masked word reveal: each word rises from just below its own line into place.
 *
 * The real text is server-rendered. Headings get an aria-label and their split spans are
 * aria-hidden, so assistive tech reads one clean string. The mask is a clip-path (not
 * overflow: hidden) with room above and to the sides, so tall serif ascenders and
 * italic overhangs are never cropped. Only transform animates; nothing reflows.
 */
export default function RevealLines({
  children,
  as = "h2",
  id,
  className,
  trigger = "view",
  delay = 0,
  stagger = 0.06,
  duration = 0.7,
}: Props) {
  const Tag = TAGS[as];
  const heading = isHeading(as);
  let i = 0;

  const play = trigger === "load" ? { animate: "show" } : { whileInView: "show", viewport: VIEWPORT };

  return (
    <Tag id={id} className={className} aria-label={heading ? plainText(children) : undefined} initial="hidden" {...play}>
      {tokenize(children).map((t, k) =>
        t.kind === "space" ? (
          <Fragment key={k}> </Fragment>
        ) : (
          <span
            key={k}
            aria-hidden={heading || undefined}
            // Padding below keeps descenders inside the mask; the matching negative margin keeps line height unchanged.
            className="inline-block pb-[0.14em] -mb-[0.14em] [clip-path:inset(-0.6em_-0.35em_0_-0.35em)]"
          >
            <motion.span
              className={`inline-block will-change-transform ${t.className ?? ""}`}
              variants={word}
              custom={{ delay: delay + i++ * stagger, duration }}
            >
              {t.text}
            </motion.span>
          </span>
        ),
      )}
    </Tag>
  );
}
