import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Box,
  Bus,
  Cog,
  GraduationCap,
  Heart,
  Lightbulb,
  MessageSquare,
  Network,
  Settings,
  Target,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { DrawLine, Parallax, Stagger, StaggerItem, Tilt } from "@/components/motion/Motion";
import WatchVideoButton from "@/components/WatchVideoButton";
import BlueCTA from "@/components/BlueCTA";
import TrackingMockup from "@/components/why-maaptrix/TrackingMockup";
import PageHeader from "@/components/v2/PageHeader";
import SectionTitle from "@/components/v2/SectionTitle";
import Photo from "@/components/v2/Photo";

/* 01 — Hero ---------------------------------------------------------------- */
const HERO_POINTS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Users, title: "People Focused", desc: "Built for real users." },
  { icon: Settings, title: "Product Driven", desc: "We create and own our products." },
  { icon: BarChart3, title: "Long-Term Impact", desc: "Scalable products for tomorrow." },
];

export function WhyHero() {
  return (
    <PageHeader
      tone="interactive"
      eyebrow="Why Maaptrix"
      crumbs={[{ label: "Why Maaptrix" }]}
      title={
        <>
          Built Differently, <span className="text-[#1683F7]">On Purpose.</span>
        </>
      }
      lead="Maaptrix builds focused software products around real operational problems, from product planning and development through launch, support and continuous improvement."
      actions={
        <>
          <Link href="/products" className="ds-btn ds-btn-primary ds-btn-lg">
            Explore Our Products
            <ArrowRight aria-hidden />
          </Link>
          <WatchVideoButton className="ds-btn ds-btn-secondary ds-btn-lg" />
        </>
      }
      visual={
        <div>
          {/* The product preview settles in 3D on load, then follows the cursor slightly. */}
          <Tilt max={3}>
          <div className="rounded-[24px] bg-[linear-gradient(150deg,#F7FAFE_0%,#EAF5FF_100%)] p-3 ring-1 ring-[#DDF1FF] sm:p-5">
            <TrackingMockup />
          </div>
          </Tilt>
          <p className="mt-3 text-right text-[12px] font-medium text-[#5B6B80]">Product preview · Sample data</p>
        </div>
      }
    >
      <ul className="mt-10 grid border-t border-[#DDF1FF] sm:grid-cols-3 sm:divide-x sm:divide-[#DDF1FF]">
        {HERO_POINTS.map(({ icon: Icon, title, desc }) => (
          <li key={title} className="border-b border-[#DDF1FF] py-5 sm:border-b-0 sm:px-5 sm:first:pl-0">
            <Icon className="h-5 w-5 text-[#0757C9]" strokeWidth={1.75} aria-hidden />
            <p className="mt-3 font-display text-[16px] font-semibold text-[#10233F]">{title}</p>
            <p className="mt-1 text-[14px] leading-[1.55] text-[#475569]">{desc}</p>
          </li>
        ))}
      </ul>
    </PageHeader>
  );
}

/* 02 — Approach ------------------------------------------------------------ */
const APPROACH: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Target, title: "Understand the Problem", desc: "We start with real operational challenges faced by schools, parents and transport teams." },
  { icon: Lightbulb, title: "Build the Right Product", desc: "We design practical, scalable and easy-to-use solutions that solve real needs." },
  { icon: Cog, title: "Operate with Care", desc: "We ensure smooth implementation, training and ongoing operational support." },
  { icon: BarChart3, title: "Continuously Improve", desc: "We keep learning from real users and enhance our products over time." },
];

export function WhyApproach() {
  return (
    <section className="ds-on-dark bg-[#0B1B36] py-20 sm:py-24 lg:py-32" aria-labelledby="approach-heading">
      <div className="page-container">
        <Reveal y={18} duration={0.55} className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <SectionTitle eyebrow="The Maaptrix Approach" id="approach-heading" title="Built around real problems." />
          <p className="ds-lead max-w-[52ch] lg:justify-self-end">
            Maaptrix combines software engineering and project management to build, operate and continuously improve its
            own digital products.
          </p>
        </Reveal>
        {/* Steps reveal one by one while a connector draws across them (desktop row). */}
        <div className="relative mt-14">
          <DrawLine className="absolute inset-x-6 -top-px z-10 hidden h-[2px] rounded-full bg-[linear-gradient(90deg,#1683F7,#38BDF8)] lg:block" duration={1.3} delay={0.2} />
          <Stagger as="ol" stagger={0.12} delay={0.15} className="grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map(({ icon: Icon, title, desc }, i) => (
              <StaggerItem as="li" kind="scale" key={title} className="group flex flex-col bg-[#0B1B36] p-7 transition-colors duration-300 hover:bg-[#10233F]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[14px] font-semibold tabular-nums text-[#38BDF8]">0{i + 1}</span>
                  {/* Icon micro-interaction: a small turn and lift on hover. */}
                  <Icon
                    className="h-5 w-5 text-white transition-[rotate,scale,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-125 group-hover:text-[#38BDF8]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </div>
                <h3 className="mt-8 font-display text-[21px] font-semibold leading-tight text-white">{title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-[1.65] text-slate-300">{desc}</p>
                <Link href="/how-we-work" className="mt-6 inline-flex min-h-11 items-center gap-2 text-[14.5px] font-semibold text-white hover:text-[#38BDF8]">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* 03 — Impact -------------------------------------------------------------- */
const CHIPS: { icon: LucideIcon; label: string }[] = [
  { icon: Bus, label: "Safer Transportation" },
  { icon: UserRound, label: "Smarter Administration" },
  { icon: MessageSquare, label: "Better Communication" },
];

export function WhyImpact() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32" aria-labelledby="impact-heading">
      <div className="page-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal y={18} duration={0.55}>
            <SectionTitle
              eyebrow="Our Impact"
              id="impact-heading"
              title={<>Making everyday operations <span className="text-[#1683F7]">simpler and safer.</span></>}
              lead={
                <>
                  From school <strong className="font-semibold text-[#10233F]">transportation</strong> to academic
                  management, Maaptrix helps organizations run better with technology that understands their day-to-day
                  needs.
                </>
              }
            />
            <Stagger as="ul" stagger={0.08} delay={0.3} className="mt-9 grid gap-3 sm:grid-cols-3">
              {CHIPS.map(({ icon: Icon, label }) => (
                <StaggerItem
                  as="li"
                  kind="pop"
                  key={label}
                  className="group flex items-center gap-3 rounded-[16px] border border-[#DDF1FF] bg-[#F7FAFE] px-4 py-3.5 transition-colors duration-300 hover:border-[#BFE3FF] hover:bg-white"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#0757C9] transition-[scale] duration-300 group-hover:scale-110" strokeWidth={1.75} aria-hidden />
                  <span className="text-[14.5px] font-semibold leading-tight text-[#10233F]">{label}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
          <Reveal y={18} duration={0.55} delay={0.1}>
            <Parallax distance={24} className="rounded-[24px]">
              <Photo
                name="school-van"
                alt="A yellow school van parked on a roadside in India"
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="rounded-[24px]"
              />
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* 04 — Differentiators ----------------------------------------------------- */
const DIFFERENTIATORS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Box, title: "Product Ownership", desc: "We build and improve our own products, with full accountability." },
  { icon: GraduationCap, title: "Education-First Focus", desc: "Built specifically for schools, students and transport needs." },
  { icon: Heart, title: "Simple & User-Friendly", desc: "Designed for real users, not just technical teams." },
  { icon: Network, title: "Long-Term Partnership", desc: "We grow with our customers through continuous improvement." },
];

export function WhyDifferentiators() {
  return (
    <section className="border-t border-[#DDF1FF] bg-[#F7FAFE] py-20 sm:py-24 lg:py-32" aria-labelledby="diff-heading">
      <div className="page-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal y={18} duration={0.55} className="lg:col-span-5">
            <SectionTitle
              eyebrow="What Makes Us Different"
              id="diff-heading"
              title={<>Four reasons organizations <span className="text-[#1683F7]">choose Maaptrix.</span></>}
              lead="A focused product company with a clear mission to improve school operations through practical technology."
            />
          </Reveal>
          {/* Cards reveal individually, then tilt toward the cursor; icons react on hover. */}
          <Stagger as="ul" stagger={0.1} delay={0.1} className="grid gap-4 sm:grid-cols-2 sm:[&>li:nth-child(even)]:translate-y-8 lg:col-span-7">
            {DIFFERENTIATORS.map(({ icon: Icon, title, desc }) => (
              <StaggerItem as="li" kind="scale" key={title}>
                <Tilt className="h-full">
                  <div className="ds-card ds-card-hover group h-full p-7">
                    <span className="ds-icon h-11 w-11">
                      <Icon
                        className="h-5 w-5 transition-[rotate,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-[8deg] group-hover:scale-110"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </span>
                    <h3 className="mt-5 font-display text-[19px] font-semibold text-[#10233F]">{title}</h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">{desc}</p>
                  </div>
                </Tilt>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* 05 — CTA ----------------------------------------------------------------- */
export function WhyClosingCTA() {
  return (
    <BlueCTA
      id="why-cta-heading"
      eyebrow="Our Commitment"
      title="Let's build smarter schools together."
      text="Discover how Maaptrix can simplify and improve your operations."
      primary={{ href: "/contact?type=demo", label: "Request a Demo" }}
      photo={{ name: "students-desk-girls", alt: "Two schoolgirls in uniform writing in their notebooks" }}
    />
  );
}
