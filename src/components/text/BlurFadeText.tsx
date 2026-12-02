"use client";

import { Fragment, type ReactNode } from "react";
import { motion, type Variants } from "motion/react";
import { EASE, VIEWPORT } from "@/components/motion/variants";
import { isHeading, plainText, tokenize } from "./split";

const TAGS = {
  p: motion.p,
  span: motion.span,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} as const;

type Props = {
  children: ReactNode;
  as?: keyof typeof TAGS;
  id?: string;
  className?: string;
  trigger?: "view" | "load";
  delay?: number;
  /** Seconds between words. Long paragraphs compress this so the whole line settles within `maxSpread`. */
  stagger?: number;
  maxSpread?: number;
  duration?: number;
};

const word: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 12 },
  show: (t: { delay: number; duration: number }) => ({
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: t.duration, delay: t.delay, ease: EASE },
  }),
};

/**
 * Words come into focus one after another: opacity, a soft blur and a 12px rise.
 *
 * Paragraph words stay readable to assistive tech as one continuous sentence (real spaces
 * sit between the word spans). Headings get an aria-label with aria-hidden word spans.
 */
export default function BlurFadeText({
  children,
  as = "p",
  id,
  className,
  trigger = "view",
  delay = 0,
  stagger = 0.04,
  maxSpread = 0.9,
  duration = 0.8,
}: Props) {
  const Tag = TAGS[as];
  const heading = isHeading(as);
  const tokens = tokenize(children);
  const words = tokens.filter((t) => t.kind === "word").length;
  const step = words > 1 ? Math.min(stagger, maxSpread / (words - 1)) : 0;
  let i = 0;

  const play = trigger === "load" ? { animate: "show" } : { whileInView: "show", viewport: VIEWPORT };

  return (
    <Tag id={id} className={className} aria-label={heading ? plainText(children) : undefined} initial="hidden" {...play}>
      {tokens.map((t, k) =>
        t.kind === "space" ? (
          <Fragment key={k}> </Fragment>
        ) : (
          <motion.span
            key={k}
            aria-hidden={heading || undefined}
            className={`inline-block ${t.className ?? ""}`}
            variants={word}
            custom={{ delay: delay + i++ * step, duration }}
          >
            {t.text}
          </motion.span>
        ),
      )}
    </Tag>
  );
}
