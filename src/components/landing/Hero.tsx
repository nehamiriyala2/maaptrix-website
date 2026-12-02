"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { heroItem, staggerContainer } from "@/components/motion/variants";
import RevealLines from "@/components/text/RevealLines";
import BlurFadeText from "@/components/text/BlurFadeText";
import ShinyText from "@/components/text/ShinyText";
import { Activity, ArrowRight, BellRing, MapPin, ShieldCheck, Users } from "lucide-react";
import Photo from "@/components/v2/Photo";
import { Magnetic, Parallax } from "@/components/motion/Motion";
import { EASE, Float } from "./motion";

const PILLARS = [
  { icon: ShieldCheck, label: "Trusted Technology" },
  { icon: Users, label: "Connected Communities" },
  { icon: Activity, label: "Smarter Operations" },
];

// Buttons and pillars rise in after the headline and subtext have started.
const copy = staggerContainer(0.09, 0.75);
const line = heroItem;

/** A floating notification card that pops in after the hero visual, then drifts gently. */
function Floater({
  children,
  className,
  delay,
  slow = false,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
  slow?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={`absolute z-20 ${className}`}
    >
      {/* Gentle drift (Motion); stops automatically when reduced motion is requested. */}
      <Float distance={slow ? 7 : 9} duration={slow ? 8 : 6.5} delay={slow ? 1.2 : 0}>
        {children}
      </Float>
    </motion.div>
  );
}

export default function Hero() {
  return (
    // Pulled up under the transparent header band so the floating nav sits on the hero's own background.
    <section className="relative -mt-[76px] overflow-hidden bg-nx-canvas pt-[76px]" aria-labelledby="home-hero-heading">
      {/* Atmosphere: fine grid + soft light behind the product */}
      <div
        className="pointer-events-none absolute inset-0 nx-grid [mask-image:radial-gradient(ellipse_80%_70%_at_70%_30%,#000_15%,transparent_75%)]"
        aria-hidden
      />
      {/* Ambient light: both glows drift very slowly (CSS transform loop, off for reduced motion). */}
      <div
        className="mx-ambient-a pointer-events-none absolute -right-[10%] -top-[20%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(10,140,255,0.28),rgba(10,140,255,0.08)_55%,transparent)]"
        aria-hidden
      />
      <div
        className="mx-ambient-b pointer-events-none absolute -bottom-[30%] -left-[15%] h-[700px] w-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(20,96,227,0.12),transparent)]"
        aria-hidden
      />

      <div className="page-container relative grid items-center gap-16 pb-24 pt-10 sm:pt-14 lg:min-h-[min(calc(100svh-76px),900px)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 lg:pt-8 xl:gap-16">
        {/* LEFT: copy */}
        <motion.div variants={copy} initial="hidden" animate="show" className="relative z-10 max-w-[640px]">
          {/* Tracking eases from wide to normal as it fades in (CSS, so it runs before hydration). */}
          <p className="nx-eyebrow mx-track-in whitespace-nowrap max-[359px]:whitespace-normal">
            <span>
              Simple Technology. <ShinyText delay={1.6}>Safer Tomorrows.</ShinyText>
            </span>
          </p>

          {/* Same serif display type as the other homepage headings (Fraunces + italic azure accent). */}
          <RevealLines
            as="h1"
            trigger="load"
            delay={0.1}
            id="home-hero-heading"
            className="mx-display mt-7 text-[clamp(2.6rem,1.5rem+3.4vw,4.75rem)]"
          >
            Technology That Simplifies <span className="mx-em whitespace-nowrap">Real-World</span> Operations.
          </RevealLines>

          <BlurFadeText trigger="load" delay={0.3} className="nx-lead mt-7 max-w-[540px]">
            Maaptrix builds practical digital products that make everyday operations simpler, safer and more connected.
          </BlurFadeText>

          <motion.div variants={line} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Magnetic>
              <Link href="/products" className="nx-btn nx-btn-primary">
                Explore Our Products
                <ArrowRight aria-hidden />
              </Link>
            </Magnetic>
            <Link href="/contact?type=demo" className="nx-btn nx-btn-ghost">
              Request a Demo
            </Link>
          </motion.div>

          <motion.ul variants={line} className="mt-12 grid max-w-[560px] grid-cols-1 gap-3 border-t border-nx-line pt-8 sm:grid-cols-3 sm:gap-5">
            {PILLARS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-[14.5px] font-semibold leading-snug text-nx-ink">
                <span className="nx-icon-tile h-10 w-10 rounded-[12px]">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* RIGHT: product stage */}
        <div
          role="img"
          aria-label="A cheerful schoolgirl raising both hands among her classmates, with a Maaptrix parent alert and next-stop update"
          className="relative mx-auto w-full max-w-[760px] lg:max-w-none"
        >
          <div aria-hidden>
            {/* Glow under the window */}
            <div className="absolute inset-x-[8%] bottom-[-6%] top-[14%] rounded-[40px] bg-[linear-gradient(135deg,#1460e3,#0a8cff)] opacity-30 blur-[70px]" />

            {/* Cinematic entrance: the window rises and scales into place while the photo inside
                settles from a slow zoom; afterwards it drifts with scroll (parallax). */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
              className="relative"
            >
              <div className="rounded-[30px] bg-white/70 p-2 shadow-[var(--nx-shadow-lg)] ring-1 ring-white backdrop-blur">
                <Parallax edge="top" distance={40} className="rounded-[24px]">
                  <motion.div
                    initial={{ scale: 1.12 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.8, delay: 0.25, ease: EASE }}
                  >
                    <Photo
                      name="hero-students-cheer"
                      alt=""
                      aspect="aspect-[5/4]"
                      priority
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      position="object-[45%_40%]"
                      className="rounded-[24px]"
                    />
                  </motion.div>
                </Parallax>
              </div>
            </motion.div>

            {/* Photo: the real-world side of the product (sits over the sidebar's empty lower area) */}
            <Floater delay={0.95} className="-bottom-14 -left-3 hidden w-[180px] sm:block lg:-left-16 xl:-left-20 xl:w-[200px]">
              <div className="overflow-hidden rounded-[20px] border-[5px] border-white bg-white shadow-[var(--nx-shadow-md)]">
                <Photo
                  name="school-bus-campus"
                  alt=""
                  aspect="aspect-[4/3]"
                  priority
                  sizes="240px"
                  position="object-[60%_60%]"
                  className="rounded-[14px]"
                />
                <div className="flex items-center gap-2.5 px-2 pb-1.5 pt-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-nx-blue text-white">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[12.5px] font-semibold text-nx-ink">Maple Residency</span>
                    <span className="block text-[11px] text-nx-muted">Next stop · 2 min</span>
                  </span>
                </div>
              </div>
            </Floater>

            {/* Parent alert, resting on the window's top edge (over the toolbar, not the data) */}
            <Floater delay={1.15} slow className="-bottom-10 right-3 w-[264px] sm:bottom-auto sm:-top-7 sm:right-6 xl:w-[290px]">
              <div className="nx-glass flex items-start gap-3 rounded-[18px] p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-nx-amber text-nx-ink">
                  <BellRing className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="flex items-center gap-2 text-[13px] font-bold text-nx-ink">
                    Parent Alerts
                    <span className="rounded-full bg-nx-tint px-1.5 py-0.5 text-[10px] font-semibold text-nx-blue">now</span>
                  </span>
                  <span className="mt-1 block text-[12px] text-nx-body">MPX-11 delayed 5 min · parents notified</span>
                </span>
              </div>
            </Floater>
          </div>
        </div>
      </div>

      {/* Tagline */}
      <div className="relative border-t border-nx-line bg-white/70 backdrop-blur">
        <div className="page-container flex items-center justify-center gap-5 py-6">
          <span className="hidden h-px w-20 bg-[linear-gradient(90deg,transparent,var(--nx-line-strong))] sm:block" aria-hidden />
          <p className="nx-font text-center text-[15px] font-semibold tracking-[-0.01em] text-nx-ink sm:text-[17px]">
            Building Practical and Reliable Technology for a Better Tomorrow
          </p>
          <span className="hidden h-px w-20 bg-[linear-gradient(90deg,var(--nx-line-strong),transparent)] sm:block" aria-hidden />
        </div>
      </div>
    </section>
  );
}
