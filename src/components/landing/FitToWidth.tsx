"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Width the dashboard is laid out at before scaling, picked from the space available. */
const designWidth = (w: number) => (w >= 640 ? 1040 : w >= 440 ? 780 : 580);

/**
 * Renders the dashboard at a fixed layout width and scales it down to fit the column, so the
 * hero shows a composed, desktop-like layout (KPI row, map, cards) instead of the tall,
 * stacked narrow-container version. Space is reserved with an aspect ratio until measured.
 */
export default function FitToWidth({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ width: number; scale: number; height: number } | null>(null);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      const w = o.clientWidth;
      const width = designWidth(w);
      const scale = Math.min(1, w / width);
      // offsetHeight is the unscaled layout height of the inner box at `width`.
      setFit((prev) => {
        const height = i.offsetHeight * scale;
        return prev && prev.width === width && prev.scale === scale && prev.height === height ? prev : { width, scale, height };
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className="relative aspect-[4/3] w-full" style={fit ? { height: fit.height, aspectRatio: "auto" } : undefined}>
      <div
        ref={inner}
        className="absolute left-0 right-0 top-0 origin-top-left"
        style={fit ? { width: fit.width, transform: `scale(${fit.scale})` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}
