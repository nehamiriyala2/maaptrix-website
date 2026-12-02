import Link from "next/link";
import { ArrowRight, Bus, MapPin, RefreshCw, Users, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import { DrawLine, ScrollTrack, Stagger, StaggerItem } from "@/components/motion/Motion";
import SectionTitle from "@/components/v2/SectionTitle";

/* Existing walkthrough copy, unchanged. */
const STAGES: { label: string; icon: LucideIcon; title: string; text: string; note: string }[] = [
  {
    label: "The problem",
    icon: Bus,
    title: "Operational Need",
    text: "School transportation operations need better visibility, route monitoring and real-time coordination between school administrators, drivers and parents.",
    note: "Identified friction: Fragmented communication & lack of real-time transit visibility.",
  },
  {
    label: "The idea",
    icon: MapPin,
    title: "Product Idea",
    text: "School Transport Management System: A subscription-based software platform purpose-built to deliver live vehicle tracking, speed monitoring and safety alerts.",
    note: "Solution model: Cloud platform + driver mobile workflow + parent notification app.",
  },
  {
    label: "The product",
    icon: Users,
    title: "Product Experience",
    text: "Three interconnected role workflows: Admin dashboard for multi-bus visibility, Driver app for student boarding check-in, and Parent app for transit tracking and OTP pickup validation.",
    note: "Experience architecture: Tailored interfaces for Admin, Driver, and Parent.",
  },
  {
    label: "After launch",
    icon: RefreshCw,
    title: "Continuous Improvement",
    text: "The product continuously evolves around operational needs, incorporating feedback on route replay, notification speed, and guardian validation workflows.",
    note: "Ongoing lifecycle: Regular maintenance, cloud enhancements & feature iterations.",
  },
];

/*
 * Step-by-step motion: on desktop the lifecycle line fills as the reader scrolls through
 * the section. Each stage reveals on its own (not as one block): its marker pops, the
 * number rolls up, the icon turns in and the copy slides in, alternating sides.
 * On smaller screens each stage draws its own segment of the line as it arrives.
 */
export default function ProductExample() {
  return (
    <section className="ds-on-dark bg-[#0B1B36] py-20 sm:py-24 lg:py-32" aria-labelledby="lifecycle-heading">
      <div className="page-container">
        <Reveal y={0} x={-16} duration={0.6}>
          <SectionTitle
            eyebrow="Lifecycle in Practice"
            id="lifecycle-heading"
            title="From Operational Need to Product."
            lead="An illustrative walkthrough showing how Maaptrix applied this methodology to build the School Transport Management System."
          />
        </Reveal>

        <ScrollTrack
          as="ol"
          axis="x"
          start="start 85%"
          end="end 70%"
          className="relative mt-14 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4"
          lineClassName="absolute inset-x-0 -top-px z-10 hidden h-[2px] bg-[linear-gradient(90deg,#1683F7,#38BDF8)] lg:block"
        >
          {STAGES.map(({ label, icon: Icon, title, text, note }, i) => (
            <Stagger as="li" stagger={0.09} delay={0.05} key={title} className="relative flex flex-col border-b border-white/10 py-9 sm:pr-8 lg:border-b-0">
              <DrawLine className="absolute inset-x-0 -top-px h-[2px] bg-[#38BDF8] lg:hidden" duration={0.9} />
              <StaggerItem
                as="span"
                kind="pop"
                className="absolute -top-[5px] left-0 z-20 h-[9px] w-[9px] rounded-full border-2 border-[#0B1B36] bg-[#38BDF8] ring-1 ring-[#38BDF8]"
              />
              <div className="flex items-center justify-between">
                <span className="inline-block overflow-hidden pb-1 font-display text-[44px] font-semibold leading-none tracking-[-0.04em] text-white">
                  <StaggerItem as="span" kind="roll" className="inline-block">
                    0{i + 1}
                  </StaggerItem>
                </span>
                <StaggerItem as="span" kind="turn" className="inline-flex">
                  <Icon className="h-5 w-5 text-[#38BDF8]" strokeWidth={1.75} aria-hidden />
                </StaggerItem>
              </div>
              <StaggerItem kind={i % 2 ? "right" : "left"} className="flex flex-1 flex-col">
                <p className="mt-6 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">{label}</p>
                <h3 className="mt-2 font-display text-[21px] font-semibold text-white">{title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-[1.65] text-slate-300">{text}</p>
                <p className="mt-6 border-t border-white/10 pt-4 text-[13.5px] leading-[1.55] text-slate-300">{note}</p>
              </StaggerItem>
            </Stagger>
          ))}
        </ScrollTrack>

        <Reveal y={0} x={-16} duration={0.6} className="mt-12">
          <Link href="/products/school-transport" className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-white hover:text-[#38BDF8]">
            Explore the School Transport Management System
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
