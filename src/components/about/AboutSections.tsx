import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bus,
  GraduationCap,
  HeartHandshake,
  Layers,
  Lightbulb,
  RefreshCw,
  Settings,
  Shield,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import { ClipReveal, DrawLine, Stagger, StaggerItem } from "@/components/motion/Motion";
import Logo from "@/components/Logo";
import BlueCTA from "@/components/BlueCTA";
import PageHeader from "@/components/v2/PageHeader";
import SectionTitle from "@/components/v2/SectionTitle";

/* 01 — HERO ------------------------------------------------------------------ */
const HERO_VALUE_POINTS = [
  { icon: Users, title: "Real-world Focus", desc: "Built for genuine operational needs." },
  { icon: Settings, title: "Product Focused", desc: "We create and own our products." },
  { icon: BarChart3, title: "Subscription Based", desc: "Scalable solutions for long-term value." },
];

export function AboutHero() {
  return (
    <PageHeader
      tone="story"
      eyebrow="About Maaptrix"
      crumbs={[{ label: "About Us" }]}
      title={
        <>
          Practical Technology for <span className="text-[#1683F7]"><span className="whitespace-nowrap">Real-World</span> Needs</span>
        </>
      }
      lead={
        <>
          <p>
            Maaptrix Private Limited is an Indian technology company building practical digital products that simplify
            everyday operations. We focus on intuitive experiences, dependable technology and solutions designed around
            real-world needs.
          </p>
          <p className="mt-4">Our products are built for long-term use and continuously evolve as customer needs change.</p>
        </>
      }
      actions={
        <>
          <Link href="#start-heading" className="ds-btn ds-btn-primary ds-btn-lg">
            Learn More About Us
            <ArrowRight aria-hidden />
          </Link>
          <Link href="/products" className="ds-btn ds-btn-secondary ds-btn-lg">
            Explore Products
          </Link>
        </>
      }
      photo={{
        name: "classroom-teacher",
        alt: "A teacher walking between rows of students working at their desks in an Indian classroom",
        position: "object-[70%_50%]",
      }}
    >
      <ul className="mt-10 grid border-t border-[#DDF1FF] sm:grid-cols-3 sm:divide-x sm:divide-[#DDF1FF]">
        {HERO_VALUE_POINTS.map(({ icon: Icon, title, desc }) => (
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

/* 02 — WHERE WE START ------------------------------------------------------- */
const FOCUS_CARDS = [
  { icon: Bus, title: "School transportation & student safety", linkText: "School Transport", href: "/products/school-transport" },
  { icon: GraduationCap, title: "Academic and administrative operations", linkText: "School Management", href: "/products/school-management" },
  { icon: Users, title: "Better communication and engagement", linkText: "Parent and Student Apps", href: "/products" },
];

export function AboutWhereWeStart() {
  return (
    <section id="start-heading" className="ds-on-dark scroll-mt-24 bg-[#0B1B36] py-20 sm:py-24 lg:py-32" aria-labelledby="start-title">
      <div className="page-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal y={28} duration={1} className="lg:col-span-5">
            <SectionTitle
              eyebrow="Where We Start"
              id="start-title"
              title="Building practical technology for everyday operations."
              lead="We began by focusing on practical digital solutions for school operations and related everyday operational needs, to help organizations run safer, simpler and more connected operations."
            />
          </Reveal>
          {/* Story beats: each focus area slides in from the left, one after another. */}
          <Stagger as="ul" stagger={0.18} delay={0.25} className="border-t border-white/10 lg:col-span-7">
              {FOCUS_CARDS.map(({ icon: Icon, title, linkText, href }, i) => (
                <StaggerItem as="li" kind="left" key={title} className="border-b border-white/10">
                  <Link href={href} className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 sm:gap-8">
                    <span className="font-display text-[14px] font-semibold tabular-nums text-[#38BDF8]">0{i + 1}</span>
                    <span>
                      <span className="flex items-center gap-3">
                        <Icon className="h-5 w-5 text-white" strokeWidth={1.75} aria-hidden />
                        <span className="font-display text-[19px] font-semibold tracking-[-0.01em] text-white sm:text-[23px]">{title}</span>
                      </span>
                      <span className="mt-2 block text-[14.5px] font-medium text-slate-300 group-hover:text-white">{linkText}</span>
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#0B1B36]">
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* 03 — MISSION & VISION ----------------------------------------------------- */
const MISSION_POINTS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Users, title: "People Centric Solutions", desc: "Tools that make work effortless." },
  { icon: ShieldCheck, title: "Greater Accessibility", desc: "Technology for everyone." },
  { icon: BarChart3, title: "Better Experiences", desc: "Real impact for real people." },
];

const VISION_POINTS: { icon: LucideIcon; title: string }[] = [
  { icon: Lightbulb, title: "Practical Innovation" },
  { icon: Settings, title: "Responsible Technology" },
  { icon: BarChart3, title: "Measurable Operational Value" },
];

export function AboutMissionVision() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32" aria-label="Our mission and vision">
      <div className="page-container">
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal y={28} duration={1} className="flex flex-col justify-center">
            <SectionTitle
              eyebrow="Our Mission"
              title={<>To create simple, dependable and accessible <span className="text-[#1683F7]">digital products</span></>}
              lead="that help organizations manage everyday operations more efficiently and deliver better experiences to their users."
            />
            <Stagger as="ul" stagger={0.15} delay={0.35} className="mt-10 grid gap-3 sm:grid-cols-3">
              {MISSION_POINTS.map(({ icon: Icon, title, desc }) => (
                <StaggerItem as="li" kind="wipe" key={title} className="rounded-[18px] border border-[#DDF1FF] bg-[#F7FAFE] p-5">
                  <Icon className="h-5 w-5 text-[#0757C9]" strokeWidth={1.75} aria-hidden />
                  <p className="mt-3 font-display text-[16px] font-semibold leading-snug text-[#10233F]">{title}</p>
                  <p className="mt-1 text-[14px] leading-snug text-[#475569]">{desc}</p>
                </StaggerItem>
              ))}
            </Stagger>
            <Link href="/products" className="ds-card ds-card-hover group mt-6 flex items-center gap-4 rounded-[20px] p-4 sm:p-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-[#DDF1FF]">
                <Logo showWordmark={false} imageClassName="h-full w-full" />
              </span>
              <span className="flex-1 text-[15px] leading-snug text-[#10233F]">
                Empowering organizations with technology that truly makes a difference.
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#0757C9] transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>

          {/* The vision opens through a rising mask, like turning to the next chapter. */}
          <ClipReveal from="bottom" zoom={1} radius={28} delay={0.15} duration={1.3} className="h-full">
          <div className="ds-on-dark flex h-full flex-col justify-between rounded-[28px] bg-[#0B1B36] p-7 sm:p-10 lg:p-14">
            <div>
              <p className="ds-eyebrow">Our Vision</p>
              <h2 className="mt-5 font-display text-[28px] font-semibold leading-[1.12] tracking-[-0.025em] text-white sm:text-[38px]">
                To build Maaptrix into a <span className="text-[#38BDF8]">trusted Indian software product company</span>
              </h2>
              <p className="mt-5 text-[17px] leading-[1.7] text-slate-300">
                known for practical innovation, responsible technology and subscription products that create measurable
                operational value.
              </p>
              <Stagger inherit as="ul" stagger={0.14} delay={0.8} className="mt-8 border-t border-white/10">
                {VISION_POINTS.map(({ icon: Icon, title }) => (
                  <StaggerItem as="li" kind="left" key={title} className="flex items-center gap-3.5 border-b border-white/10 py-4">
                    <Icon className="h-5 w-5 text-[#38BDF8]" strokeWidth={1.75} aria-hidden />
                    <span className="text-[16px] font-semibold text-white">{title}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <p className="mt-8 text-[13.5px] text-slate-400">Subscription products built for longevity, scalability, and everyday impact.</p>
          </div>
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}

/* 04 — CORE PRINCIPLES ----------------------------------------------------- */
const PRINCIPLES_LIST: { num: string; title: string; desc: string; icon: LucideIcon }[] = [
  { num: "01", title: "Practical Innovation", desc: "Technology built around genuine problems and useful outcomes.", icon: Lightbulb },
  { num: "02", title: "Simplicity", desc: "Products that are easy to understand and easy to use.", icon: Layers },
  { num: "03", title: "Reliability", desc: "Software that works consistently when users need it.", icon: ShieldCheck },
  { num: "04", title: "Safety & Responsibility", desc: "Care for user safety, privacy and responsible design.", icon: Shield },
  { num: "05", title: "Customer Focus", desc: "Feedback from real users guides improvement.", icon: HeartHandshake },
  { num: "06", title: "Continuous Improvement", desc: "Launch is the beginning of the lifecycle, not the end.", icon: RefreshCw },
];

export function AboutPrinciples() {
  return (
    <section className="border-t border-[#DDF1FF] bg-[#F7FAFE] py-20 sm:py-24 lg:py-32" aria-labelledby="principles-heading">
      <div className="page-container">
        <Reveal y={28} duration={1}>
          <SectionTitle
            eyebrow="Core Principles"
            id="principles-heading"
            title={<>What guides <span className="text-[#1683F7]">how we build.</span></>}
            lead="Our core principles shape every product, decision and experience we create at Maaptrix."
          />
        </Reveal>
        {/* Timeline: the rule draws across, then the principles follow it in reading order. */}
        <Stagger as="ol" stagger={0.13} delay={0.3} className="relative mt-14 grid md:grid-cols-2 lg:grid-cols-3">
            <span className="absolute inset-x-0 top-0 h-px bg-[#DDF1FF]" aria-hidden />
            <DrawLine className="absolute inset-x-0 top-0 h-px bg-[#0757C9]" duration={1.6} />
            {PRINCIPLES_LIST.map(({ num, title, desc, icon: Icon }) => (
              <StaggerItem as="li" key={num} className="border-b border-[#BFE3FF] py-9 md:pr-10">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[14px] font-semibold tabular-nums text-[#0757C9]">{num}</span>
                  <Icon className="h-5 w-5 text-[#0757C9]" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="mt-5 font-display text-[22px] font-semibold tracking-[-0.015em] text-[#10233F]">{title}</h3>
                <p className="mt-2 max-w-[36ch] text-[15.5px] leading-[1.65] text-[#475569]">{desc}</p>
              </StaggerItem>
            ))}
        </Stagger>
        <Reveal delay={0.1} className="mt-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-display text-[24px] font-semibold tracking-[-0.02em] text-[#10233F] sm:text-[30px]">
            Explore what Maaptrix <span className="text-[#1683F7]">is building.</span>
          </p>
          <Link href="/products" className="ds-btn ds-btn-primary ds-btn-lg w-full shrink-0 sm:w-auto">
            Explore Products
            <ArrowRight aria-hidden />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* 05 — CLOSING CTA (existing site copy) ------------------------------------- */
export function AboutClosingCTA() {
  return (
    <BlueCTA
      id="about-cta-heading"
      eyebrow="Get Started with Maaptrix"
      title="Ready to Simplify Your School Operations?"
      text="Discover how Maaptrix can help make school transportation safer and everyday school operations simpler."
      primary={{ href: "/contact?type=demo", label: "Request a Free Demo" }}
      reveal="bottom"
      photo={{ name: "grandma-grandchild", alt: "A grandmother laughing as she holds her cheerful little granddaughter", position: "object-[50%_32%]" }}
    />
  );
}
