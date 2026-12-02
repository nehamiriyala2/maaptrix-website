"use client";

import type { ReactNode } from "react";

/**
 * A slow, low-contrast light sweep across a short phrase (about every 4s).
 *
 * The text keeps its inherited colour; the sweep is a lighter band of that same colour
 * clipped to the glyphs (see `.mx-shiny` in globals.css). It is paint-only, never moves or
 * resizes anything, and stops for prefers-reduced-motion. Use it once per page at most.
 */
export default function ShinyText({ children, className = "", delay = 1.4 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <span className={`mx-shiny ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </span>
  );
}
