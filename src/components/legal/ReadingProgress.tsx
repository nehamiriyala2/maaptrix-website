"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { usePrefersReducedMotion } from "@/components/motion/Motion";

/**
 * Text-heavy pages get no entrance choreography, only a hairline under the header that
 * tracks how far through the document the reader is. Hidden for reduced motion.
 */
export default function ReadingProgress({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 120px", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });

  return (
    <div ref={ref}>
      {!reduce && (
        <motion.div
          aria-hidden
          className="fixed inset-x-0 top-[76px] z-40 h-[2px] origin-left bg-[#1683F7]"
          style={{ scaleX }}
        />
      )}
      {children}
    </div>
  );
}
