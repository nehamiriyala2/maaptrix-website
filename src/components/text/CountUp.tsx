"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { VIEWPORT } from "@/components/motion/variants";

/** Splits "₹1,248.5k" into prefix "₹", number 1248.5, suffix "k", keeping its decimals and grouping. */
function parse(value: string) {
  const m = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  return { prefix, suffix, target: parseFloat(num.replace(/,/g, "")), decimals, grouped: num.includes(",") };
}

/**
 * Counts from 0 to the value once it scrolls into view, easing out at the finish.
 *
 * The final value is server-rendered (an invisible copy also reserves its width, so the
 * digits never push anything around while counting). With reduced motion it just shows
 * the value.
 */
export default function CountUp({ value, duration = 1.6, className }: { value: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, VIEWPORT);
  const reduce = useReducedMotion();
  const p = parse(value);

  const format = (n: number) => {
    if (!p) return value;
    const s = n.toLocaleString("en-IN", {
      minimumFractionDigits: p.decimals,
      maximumFractionDigits: p.decimals,
      useGrouping: p.grouped,
    });
    return `${p.prefix}${s}${p.suffix}`;
  };

  // Before it is in view, park the visible number at 0 (it is below the fold, so this is never seen).
  useEffect(() => {
    if (!p || reduce || inView || !ref.current) return;
    ref.current.textContent = format(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!p || reduce || !inView) return;
    const controls = animate(0, p.target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        if (ref.current) ref.current.textContent = format(n);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <span className={`relative inline-block tabular-nums ${className ?? ""}`}>
      {/* Real value: in the HTML for crawlers and screen readers, and sizes the box. */}
      <span className="opacity-0">{value}</span>
      <span ref={ref} aria-hidden className="absolute inset-0">
        {value}
      </span>
    </span>
  );
}
