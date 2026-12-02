import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bell,
  BellRing,
  BookOpen,
  Bus,
  CalendarCheck,
  Gauge,
  GraduationCap,
  History,
  IdCard,
  MapPin,
  MessagesSquare,
  Navigation,
  Route,
  Siren,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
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

const SAFETY_STEPS: { icon: LucideIcon; label: string; sos?: boolean }[] = [
  { icon: MapPin, label: "Live Tracking" },
  { icon: UserCheck, label: "Pickup/Drop Attendance" },
  { icon: Gauge, label: "Speed Monitoring" },
  { icon: BellRing, label: "Parent Alerts" },
  { icon: Siren, label: "SOS", sos: true },
  { icon: History, label: "Route Replay" },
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
      <Reveal className="text-center">
        <p className="mx-eyebrow">School Transportation</p>
        <h3 id="home-safety-heading" className="mx-h3 mt-5">
          Student Safety at <span className="mx-em">Every Step</span>
        </h3>
      </Reveal>

      <Reveal delay={0.08}>
        <ol className="relative mx-auto mt-14 grid max-w-[1180px] lg:mt-16 lg:grid-cols-6">
          <span
            className="absolute bottom-6 left-[27px] top-6 w-[2px] bg-[repeating-linear-gradient(to_bottom,rgba(10,108,240,0.4)_0_8px,transparent_8px_14px)] lg:hidden"
            aria-hidden
          />
          <span
            className="absolute left-[calc(100%/12)] right-[calc(100%/12)] top-[27px] hidden h-[2px] bg-[repeating-linear-gradient(to_right,rgba(10,108,240,0.4)_0_10px,transparent_10px_18px)] lg:block"
            aria-hidden
          />
          {SAFETY_STEPS.map(({ icon: Icon, label, sos }, i) => (
            <li key={label} className="relative flex items-center gap-5 py-3 lg:flex-col lg:gap-0 lg:py-0 lg:text-center">
              <span
                className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border ${
                  sos ? "border-[#F04438] bg-[#FEF3F2] text-[#D92D20]" : "border-[#BFD7F7] bg-white text-mx-azure shadow-[var(--mx-shadow-sm)]"
                }`}
              >
                <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} aria-hidden />
              </span>
              <span className="lg:mt-6">
                <span className="mx-num block text-[17px] text-mx-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block text-[16px] font-semibold leading-snug text-mx-ink">{label}</span>
              </span>
            </li>
          ))}
        </ol>
      </Reveal>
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
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <p className="mx-eyebrow">Our Products</p>
              <h2 id="home-products-heading" className="mx-h2 mt-6">
                Products Built for <span className="mx-em">Real Operations</span>
              </h2>
            </div>
            <p className="mx-lead lg:col-span-5">
              Maaptrix products are designed to solve real-world operational challenges for educational institutions,
              with a focus on simplicity, reliability and impact.
            </p>
          </Reveal>
        </div>
      </section>

      {/* School Transportation chapter (brand blue) */}
      <section className="relative overflow-clip bg-[linear-gradient(135deg,#0A6CF0_0%,#0858C7_55%,#0647A8_100%)] py-20 text-white sm:py-24 lg:py-32" aria-label="Maaptrix School Transportation">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[640px] mx-grid-bg-dark [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_10%,transparent_75%)]"
          aria-hidden
        />
        <div className="page-container relative">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white">
                <Bus className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden />
              </span>
              <h3 className="mx-h3 mt-7 text-white">Maaptrix School Transportation</h3>
              <p className="mt-6 text-[17.5px] leading-[1.7] text-white/85">
                A connected transport platform for school administrators, drivers and parents, with live vehicle
                tracking, route visibility, safety workflows and parent alerts.
              </p>
              <Link href="/products/school-transport" className="mx-btn mx-btn-light mt-9">
                Learn More
                <ArrowRight aria-hidden />
              </Link>
            </div>
            <ul className="grid content-start border-t border-white/40 sm:grid-cols-2 lg:col-span-7 lg:mt-2">
              {TRANSPORT_FEATURES.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className={`flex items-center gap-4 border-b border-white/20 py-5 text-[16.5px] font-medium text-white ${
                    i % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:border-white/20 sm:pl-6"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#BFE3FF]" strokeWidth={1.6} aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Student Safety at Every Step (separate light section) */}
      <SafetyRoute />

      {/* School Management */}
      <section className="bg-mx-paper py-24 sm:py-28 lg:py-36" aria-label="Maaptrix School Management">
        <div className="page-container">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-mx-line-strong bg-white text-mx-azure">
                  <GraduationCap className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mx-h3 mt-7">Maaptrix School Management</h3>
                <p className="mx-lead mt-6">
                  A complete school management platform designed to streamline academic and administrative operations.
                </p>
                <ul className="mt-8 border-t border-mx-line">
                  {SCHOOL_FEATURES.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-4 border-b border-mx-line py-4 text-[16px] font-medium text-mx-ink">
                      <Icon className="h-5 w-5 shrink-0 text-mx-azure" strokeWidth={1.6} aria-hidden />
                      {label}
                    </li>
                  ))}
                </ul>
                <Link href="/products/school-management" className="mx-btn mx-btn-ink mt-9">
                  Learn More
                  <ArrowRight aria-hidden />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="min-w-0 lg:col-span-8">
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
