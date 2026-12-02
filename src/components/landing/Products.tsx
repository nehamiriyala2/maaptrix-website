import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BellRing,
  BookOpen,
  Bus,
  CalendarCheck,
  GraduationCap,
  IdCard,
  MessagesSquare,
  Navigation,
  Route,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import RevealLines from "@/components/text/RevealLines";
import BlurFadeText from "@/components/text/BlurFadeText";
import { DrawLine, Stagger, StaggerItem } from "@/components/motion/Motion";
import { SchoolAdminUI } from "@/components/home/ProductUIs";

type Feature = { icon: LucideIcon; label: string };

const TRANSPORT_FEATURES: Feature[] = [
  { icon: Navigation, label: "Live Bus Tracking" },
  { icon: Route, label: "Routes & Stops" },
  { icon: IdCard, label: "Driver Management" },
  { icon: UserCheck, label: "Student Attendance & Safety" },
  { icon: BellRing, label: "Alerts & Notifications" },
  { icon: BarChart3, label: "Reports & Analytics" },
];

const SCHOOL_FEATURES: Feature[] = [
  { icon: Users, label: "Student Management" },
  { icon: CalendarCheck, label: "Attendance" },
  { icon: BookOpen, label: "Academics" },
  { icon: MessagesSquare, label: "Communication" },
  { icon: BarChart3, label: "Reports & Analytics" },
  { icon: Bell, label: "Notifications" },
];

const SAFETY_STEPS: { img: string; label: string; sos?: boolean }[] = [
  { img: "/images/safety/live-tracking.png", label: "Live Tracking" },
  { img: "/images/safety/attendance.png", label: "Pickup/Drop Attendance" },
  { img: "/images/safety/speed-monitoring.png", label: "Speed Monitoring" },
  { img: "/images/safety/parent-alerts.png", label: "Parent Alerts" },
  { img: "/images/safety/sos.png", label: "SOS", sos: true },
  { img: "/images/safety/route-replay.png", label: "Route Replay" },
];

/** Student Safety at Every Step, drawn as a bus route with six stops (its own light sky-blue section, below the brand-blue transport block). */
function SafetyRoute() {
  return (
    <section
      className="relative overflow-clip border-y border-[#D6E6FB] bg-[linear-gradient(180deg,#F2F7FF_0%,#E6F0FF_100%)] py-20 sm:py-24 lg:py-28"
      aria-labelledby="home-safety-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 mx-grid-bg [mask-image:radial-gradient(ellipse_60%_70%_at_50%_40%,#000_10%,transparent_75%)]"
        aria-hidden
      />
      <div className="page-container relative">
      <div className="text-center">
        <Reveal y={10}>
          <p className="mx-eyebrow">School Transportation</p>
        </Reveal>
        <RevealLines as="h3" delay={0.12} id="home-safety-heading" className="mx-h3 mt-5">
          Student Safety at <span className="mx-em">Every Step</span>
        </RevealLines>
      </div>

      {/* The route draws itself across the six stops; each stop arrives as the line reaches it. */}
      <Stagger as="ol" stagger={0.22} delay={0.15} className="relative mx-auto mt-14 grid max-w-[1180px] lg:mt-16 lg:grid-cols-6">
          <span
            className="absolute bottom-8 left-[31px] top-8 w-[2px] bg-[repeating-linear-gradient(to_bottom,rgba(10,108,240,0.4)_0_8px,transparent_8px_14px)] lg:hidden"
            aria-hidden
          />
          <span
            className="absolute left-[calc(100%/12)] right-[calc(100%/12)] top-[31px] hidden h-[2px] bg-[repeating-linear-gradient(to_right,rgba(10,108,240,0.4)_0_10px,transparent_10px_18px)] lg:block"
            aria-hidden
          />
          <DrawLine axis="y" duration={1.5} delay={0.15} className="absolute bottom-8 left-[31px] top-8 w-[2px] bg-mx-azure lg:hidden" />
          <DrawLine duration={1.5} delay={0.15} className="absolute left-[calc(100%/12)] right-[calc(100%/12)] top-[31px] hidden h-[2px] bg-mx-azure lg:block" />
          {SAFETY_STEPS.map(({ img, label }, i) => (
            <StaggerItem as="li" kind="pop" key={label} className="group relative flex items-center gap-5 py-3 lg:flex-col lg:gap-0 lg:py-0 lg:text-center">
              {/* Plain, flat icon tile: one brand colour, fine border, no gradients or gloss */}
              <span
                className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-[18px] border border-[#D3E0F2] bg-white transition-colors duration-300 group-hover:border-mx-azure"
              >
                {/* Same icon artwork, recoloured to the theme blue: greyscale image + a blue "color" blend layer (white stays white) */}
                <span className="relative block h-8 w-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt=""
                    width={32}
                    height={32}
                    loading="lazy"
                    className="h-8 w-8 object-contain grayscale brightness-[1.15] contrast-[0.9]"
                    aria-hidden
                  />
                  <span className="pointer-events-none absolute inset-0 bg-[#1E88FF] mix-blend-color" aria-hidden />
                </span>
              </span>
              <span className="lg:mt-6">
                <span className="mx-num block text-[17px] text-mx-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block text-[16px] font-semibold leading-snug text-mx-ink">{label}</span>
              </span>
            </StaggerItem>
          ))}
      </Stagger>
      </div>
    </section>
  );
}

export default function Products() {
  return (
    <>
      {/* Intro */}
      <section className="bg-mx-paper pb-20 pt-24 sm:pt-28 lg:pb-24 lg:pt-36" aria-labelledby="home-products-heading">
        <div className="page-container">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal y={10}>
                <p className="mx-eyebrow">Our Products</p>
              </Reveal>
              <RevealLines delay={0.12} id="home-products-heading" className="mx-h2 mt-6">
                Products Built for <span className="mx-em">Real Operations</span>
              </RevealLines>
            </div>
            <BlurFadeText delay={0.35} className="mx-lead lg:col-span-5">
              Maaptrix products are designed to solve real-world operational challenges for educational institutions,
              with a focus on simplicity, reliability and impact.
            </BlurFadeText>
          </div>
        </div>
      </section>

      {/* School Transportation chapter (brand blue) */}
      <section className="relative overflow-clip bg-[linear-gradient(135deg,#0A6CF0_0%,#0858C7_55%,#0647A8_100%)] py-20 text-white sm:py-24 lg:py-32" aria-label="Maaptrix School Transportation">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[640px] mx-grid-bg-dark [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_10%,transparent_75%)]"
          aria-hidden
        />
        <div className="page-container relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Stagger stagger={0.1} className="lg:col-span-5">
              <StaggerItem>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white">
                  <Bus className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden />
                </span>
              </StaggerItem>
              <StaggerItem>
                <h3 className="mx-h3 mt-7 text-white">Maaptrix School Transportation</h3>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-6 text-[17.5px] leading-[1.7] text-white/85">
                  A connected transport platform for school administrators, drivers and parents, with live vehicle
                  tracking, route visibility, safety workflows and parent alerts.
                </p>
              </StaggerItem>
              <StaggerItem>
                <Link href="/products/school-transport" className="mx-btn mx-btn-light mt-9">
                  Learn More
                  <ArrowRight aria-hidden />
                </Link>
              </StaggerItem>
            </Stagger>
            <Stagger as="ul" stagger={0.06} className="grid content-start border-t border-white/40 sm:grid-cols-2 lg:col-span-7 lg:mt-2">
              {TRANSPORT_FEATURES.map(({ icon: Icon, label }, i) => (
                <StaggerItem
                  as="li"
                  key={label}
                  className={`flex items-center gap-4 border-b border-white/20 py-5 text-[16.5px] font-medium text-white ${
                    i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:border-white/20 sm:pl-6"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#BFE3FF]" strokeWidth={1.6} aria-hidden />
                  {label}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Student Safety at Every Step (separate light section) */}
      <SafetyRoute />

      {/* School Management */}
      <section className="bg-mx-paper py-24 sm:py-28 lg:py-36" aria-label="Maaptrix School Management">
        <div className="page-container">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <Reveal>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-mx-line-strong bg-white text-mx-azure">
                    <GraduationCap className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden />
                  </span>
                </Reveal>
                <Reveal delay={0.1}>
                  <h3 className="mx-h3 mt-7">Maaptrix School Management</h3>
                </Reveal>
                <Reveal delay={0.2}>
                  <p className="mx-lead mt-6">
                    A complete school management platform designed to streamline academic and administrative operations.
                  </p>
                </Reveal>
                <Stagger as="ul" stagger={0.06} className="mt-8 border-t border-mx-line">
                  {SCHOOL_FEATURES.map(({ icon: Icon, label }) => (
                    <StaggerItem as="li" key={label} className="flex items-center gap-4 border-b border-mx-line py-4 text-[16px] font-medium text-mx-ink">
                      <Icon className="h-5 w-5 shrink-0 text-mx-azure" strokeWidth={1.6} aria-hidden />
                      {label}
                    </StaggerItem>
                  ))}
                </Stagger>
                <Reveal delay={0.1}>
                  <Link href="/products/school-management" className="mx-btn mx-btn-ink mt-9">
                    Learn More
                    <ArrowRight aria-hidden />
                  </Link>
                </Reveal>
              </div>
            </div>
            <Reveal delay={0.1} y={48} duration={1.1} className="min-w-0 lg:col-span-8">
              <div className="rounded-[28px] border border-mx-line bg-white p-3 shadow-[var(--mx-shadow-sm)] sm:p-5">
                <SchoolAdminUI />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
