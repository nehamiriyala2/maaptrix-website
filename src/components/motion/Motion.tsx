"use client";

import { createContext, useContext, useRef, useSyncExternalStore, type CSSProperties, type PointerEvent, type ReactNode, type Ref } from "react";
import { motion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import {
  DURATION,
  EASE,
  VIEWPORT,
  fadeUp,
  floatLoop,
  heroContainer,
  heroItem,
  imageZoom,
  staggerContainer,
} from "./variants";
import { REDUCED_FADE, REVEAL_KINDS, TONES, type PageTone, type RevealKind } from "./presets";

/*
 * Reusable Motion primitives. These are the only client components the animations
 * need: pages and sections stay server components and simply wrap content in these.
 * Each one renders a single element so the existing layout and classes are unchanged.
 *
 * Only transform, opacity and clip-path are animated (no layout properties).
 * MotionProvider makes Motion skip transforms for reduced motion; the effects Motion
 * does not cover on its own (clip-path, scroll-linked and pointer-driven motion)
 * check usePrefersReducedMotion (below) and fall back to a plain fade or a static state.
 */

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const m = window.matchMedia(REDUCE_QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/**
 * prefers-reduced-motion, safe to branch on while rendering: it reports `false` while
 * hydrating (matching the server HTML) and the real preference right after, so effects
 * that render a different structure for reduced motion never cause a hydration mismatch.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE_QUERY).matches, () => false);
}

const TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  p: motion.p,
  span: motion.span,
} as const;
type Tag = keyof typeof TAGS;

type BaseProps = { children?: ReactNode; className?: string; as?: Tag };

/** Fades in and moves into place when scrolled into view (rises by default; `x` slides sideways). */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  y = 24,
  x = 0,
  duration = DURATION.base,
  once = true,
}: BaseProps & { delay?: number; y?: number; x?: number; duration?: number; once?: boolean }) {
  const M = TAGS[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: x ? 0 : y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ ...VIEWPORT, once }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}

/** A container whose StaggerItem children enter one after another on scroll. */
export function Stagger({
  children,
  className,
  as = "div",
  stagger = 0.08,
  delay = 0.05,
  inherit = false,
}: BaseProps & { stagger?: number; delay?: number; inherit?: boolean }) {
  const M = TAGS[as];
  // `inherit`: start when the parent reveal (e.g. a ClipReveal) starts, instead of observing the
  // viewport itself. Needed inside clip-path reveals, which hide their content from IntersectionObserver.
  const trigger = inherit ? {} : { initial: "hidden", whileInView: "show", viewport: VIEWPORT };
  return (
    <M className={className} variants={staggerContainer(stagger, delay)} {...trigger}>
      {children}
    </M>
  );
}

/**
 * One child of a Stagger. `kind` picks how it enters (rise, slide, scale, pop, wipe).
 * `hoverLift` raises the item slightly on hover. Use it instead of a CSS hover translate:
 * Motion owns the element's transform once it has animated, so a CSS one would not apply.
 */
export function StaggerItem({
  children,
  className,
  as = "div",
  hoverLift = false,
  kind = "up",
}: BaseProps & { hoverLift?: boolean; kind?: RevealKind }) {
  const M = TAGS[as];
  const reduce = usePrefersReducedMotion();
  // clip-path is not covered by reducedMotion="user", so a wipe becomes a fade.
  const variants = reduce && kind === "wipe" ? REDUCED_FADE : kind === "up" ? fadeUp : REVEAL_KINDS[kind];
  return (
    <M
      className={className}
      variants={variants}
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.3, ease: EASE } } : undefined}
    >
      {children}
    </M>
  );
}

/* ------------------------------------------------------------------ Page headers */

const ToneContext = createContext<PageTone | null>(null);

/**
 * Hero copy wrapper: its HeroItem children enter in sequence as soon as the page loads.
 * `tone` gives each page its own entrance (see presets.ts); without one it keeps the
 * original rise used by the homepage.
 */
export function HeroGroup({ children, className, as = "div", tone }: BaseProps & { tone?: PageTone }) {
  const M = TAGS[as];
  return (
    <ToneContext.Provider value={tone ?? null}>
      <M className={className} variants={tone ? TONES[tone].group : heroContainer} initial="hidden" animate="show">
        {children}
      </M>
    </ToneContext.Provider>
  );
}

export function HeroItem({ children, className, as = "div" }: BaseProps) {
  const M = TAGS[as];
  const tone = useContext(ToneContext);
  return (
    <M className={className} variants={tone ? TONES[tone].item : heroItem}>
      {children}
    </M>
  );
}

/** Hero image / product visual. Each tone reveals it differently (mask, wipe, 3D settle, fade). */
export function HeroMedia({ children, className, delay = 0.25, tone }: BaseProps & { delay?: number; tone?: PageTone }) {
  const reduce = usePrefersReducedMotion();

  if (!tone) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: DURATION.slow, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    );
  }

  const cfg = TONES[tone];
  // Masks and wipes are motion too: with reduced motion the visual simply fades in.
  const media = reduce ? REDUCED_FADE : cfg.media;
  return (
    <motion.div
      className={className}
      style={tone === "interactive" ? { transformPerspective: 1200 } : undefined}
      variants={media}
      initial="hidden"
      animate="show"
    >
      {cfg.mediaInner && !reduce ? (
        <motion.div className="h-full w-full" variants={cfg.mediaInner}>
          {children}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ Images */

/**
 * Subtle image reveal on scroll: the frame fades in while the photo inside settles
 * from a gentle zoom. The outer element clips, so the photo never spills its frame.
 */
export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <motion.div className="h-full w-full" variants={imageZoom} initial="hidden" whileInView="show" viewport={VIEWPORT}>
        {children}
      </motion.div>
    </motion.div>
  );
}

const CLIP_FROM = {
  bottom: "100% 0% 0% 0%",
  top: "0% 0% 100% 0%",
  left: "0% 100% 0% 0%",
  right: "0% 0% 0% 100%",
} as const;
const inset = (edges: string, r: number) => `inset(${edges} round ${r}px)`;

/**
 * Mask reveal on scroll: the image is uncovered from one edge while the photo inside
 * settles from a zoom (and drifts against the wipe for horizontal directions).
 * With reduced motion it fades in instead.
 *
 * The frame is the only thing that observes the viewport; everything inside follows it
 * through variants (a clip-path hides its content from IntersectionObserver, so nested
 * whileInView triggers would never fire). Put `Stagger inherit` inside, not a plain Stagger.
 */
export function ClipReveal({
  children,
  className = "",
  from = "bottom",
  delay = 0,
  duration = 1.2,
  zoom = 1.14,
  radius = 24,
}: {
  children: ReactNode;
  className?: string;
  from?: keyof typeof CLIP_FROM;
  delay?: number;
  duration?: number;
  zoom?: number;
  radius?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const drift = from === "left" ? -40 : from === "right" ? 40 : 0;
  const frame: Variants = reduce
    ? REDUCED_FADE
    : {
        hidden: { clipPath: inset(CLIP_FROM[from], radius) },
        show: { clipPath: inset("0% 0% 0% 0%", radius), transition: { duration, delay, ease: EASE } },
      };
  const inner: Variants = {
    hidden: reduce ? {} : { scale: zoom, x: drift },
    show: { scale: 1, x: 0, transition: { duration: duration + 0.4, delay, ease: EASE } },
  };
  return (
    <motion.div className={`overflow-hidden ${className}`} variants={frame} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      <motion.div className="h-full w-full" variants={inner}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll parallax for a photo inside a clipped frame. `edge="top"` is for visuals at the
 * top of the page (moves only as the page scrolls away, so the edge it uncovers is always
 * already off-screen); "through" spans the whole pass and over-scales the photo by `zoom`
 * so the drift never exposes the frame's edges while it is visible.
 */
export function Parallax({
  children,
  className = "",
  distance = 24,
  edge = "through",
  zoom,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  edge?: "top" | "through";
  zoom?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: edge === "top" ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], edge === "top" ? [0, distance] : [-distance, distance]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div className="h-full w-full" style={reduce ? undefined : { y, scale: zoom ?? (edge === "top" ? 1.03 : 1.08) }}>
        {children}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ Pointer */

/** Pointer-only spring (mouse/pen). Touch and reduced motion never move it. */
function usePointerSpring(stiffness = 220, damping = 22) {
  const a = useSpring(0, { stiffness, damping });
  const b = useSpring(0, { stiffness, damping });
  return [a, b] as const;
}

/** Subtle 3D tilt that follows the cursor across a card. */
export function Tilt({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = usePrefersReducedMotion();
  const [rotateX, rotateY] = usePointerSpring(200, 20);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateX.set(-py * max * 2);
    rotateY.set(px * max * 2);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

/** Magnetic pull: the wrapped button drifts a few pixels toward the cursor. */
export function Magnetic({ children, className = "", strength = 0.22 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduce = usePrefersReducedMotion();
  const [x, y] = usePointerSpring(260, 18);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span className={`inline-flex ${className}`} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ Loops & lines */

/** Gentle, endless vertical drift for floating notification cards. */
export function Float({
  children,
  className,
  distance = 8,
  duration = 6,
  delay = 0,
}: { children: ReactNode; className?: string; distance?: number; duration?: number; delay?: number }) {
  return (
    <motion.div className={className} animate={floatLoop(distance, duration, delay)}>
      {children}
    </motion.div>
  );
}

/** A line that draws itself along one axis when scrolled into view (timelines, routes). */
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
  const prop = axis === "x" ? "scaleX" : "scaleY";
  return (
    <motion.span
      aria-hidden
      className={className}
      style={{ transformOrigin: axis === "x" ? "left center" : "center top" }}
      initial={{ [prop]: 0 }}
      whileInView={{ [prop]: 1 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
    />
  );
}

/**
 * A wrapper with a progress line tied to scrolling through it (not just entering it):
 * the line fills as the reader moves down the content. `lineClassName` positions it.
 */
export function ScrollTrack({
  children,
  className,
  lineClassName,
  axis = "y",
  as = "div",
  start = "start 75%",
  end = "end 55%",
}: BaseProps & { lineClassName: string; axis?: "x" | "y"; start?: string; end?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [start, end] as unknown as ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const M = TAGS[as] as typeof motion.div;
  return (
    <M ref={ref as Ref<HTMLDivElement>} className={className}>
      <motion.span
        aria-hidden
        className={lineClassName}
        style={{
          [axis === "y" ? "scaleY" : "scaleX"]: reduce ? 1 : progress,
          transformOrigin: axis === "y" ? "center top" : "left center",
        }}
      />
      {children}
    </M>
  );
}

/** A chart bar that grows from its baseline when scrolled into view. */
export function Grow({
  className,
  style,
  delay = 0,
  axis = "y",
}: {
  className?: string;
  style?: CSSProperties;
  delay?: number;
  axis?: "x" | "y";
}) {
  const prop = axis === "y" ? "scaleY" : "scaleX";
  return (
    <motion.span
      aria-hidden
      className={className}
      style={{ ...style, transformOrigin: axis === "y" ? "center bottom" : "left center" }}
      initial={{ [prop]: 0 }}
      whileInView={{ [prop]: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE }}
    />
  );
}
