"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import { EASE } from "@/components/motion/variants";
import { TransportFeatureScroll } from "@/components/products/ProductFeatureScrolls";
import TransportDashboard from "@/components/TransportDashboard";
import Photo from "@/components/v2/Photo";
import SectionTitle from "@/components/v2/SectionTitle";

/* Role content is the existing product copy, unchanged. */
const ROLES = [
  {
    id: "admin",
    tab: "School Admin Console",
    tag: "Role 01 · School Operations",
    title: "Visibility for School Operations",
    text: "School administrators can access visibility across multiple buses and transport operations.",
    points: [
      "School admin dashboard with visibility across multiple buses",
      "Live vehicle tracking for school transport operations",
      "Route replay and operational reports",
      "Configurable speed monitoring and transport alerts",
    ],
    capsTitle: "Admin Capabilities",
    caps: [
      ["Fleet Multi-Bus Overview", "Active"],
      ["Route Replay & Logs", "Enabled"],
      ["Speed & Safety Thresholds", "Monitored"],
    ],
    photo: { name: "school-bus-campus", alt: "A yellow school bus parked outside a school building", position: "object-[62%_75%]" },
  },
  {
    id: "driver",
    tab: "Driver Application",
    tag: "Role 02 · Route Management",
    title: "Tools for Route Operations",
    text: "Designed for on-duty drivers to operate routes efficiently without complicated technical interfaces.",
    points: ["Driver application for route operations", "Student attendance workflow", "Pickup / drop attendance workflow"],
    capsTitle: "Driver App Flow",
    caps: [
      ["Turn-by-Turn Route Flow", "GPS Sync"],
      ["Student Boarding Check-In", "1-Tap"],
      ["Drop-off Confirmation", "Validated"],
    ],
    photo: { name: "school-van", alt: "A yellow school van parked on a roadside in India", position: "object-center" },
  },
  {
    id: "parent",
    tab: "Parent Application",
    tag: "Role 03 · Family Connectivity",
    title: "Better Visibility for Parents",
    text: "Giving parents peace of mind through real-time transit visibility and validated custody workflows.",
    points: [
      "Parent application for transport visibility and notifications",
      "Parent/guardian pickup validation with OTP support where applicable",
    ],
    capsTitle: "Parent App Experience",
    caps: [
      ["Live Vehicle Location", "Live ETA"],
      ["Boarding & Drop Alerts", "Instant Push"],
      ["Guardian OTP Validation", "Secure"],
    ],
    photo: { name: "parent-child", alt: "A mother smiling as she holds her young daughter", position: "object-[50%_30%]" },
  },
] as const;

export default function SchoolTransportProduct() {
  const [active, setActive] = useState(0);
  const role = ROLES[active];

  return (
    <>
      {/* Live console preview — dark stage */}
      <section id="transport" className="ds-on-dark scroll-mt-24 bg-[#0B1B36] py-20 sm:py-24 lg:py-28" aria-labelledby="console-heading">
        <div className="page-container">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle eyebrow="Live Operational Console Preview" id="console-heading" title="Interactive Fleet Map & Real-Time Tracking" />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <div className="rounded-[24px] bg-white/[0.04] p-2 ring-1 ring-white/10 sm:p-3">
              <TransportDashboard />
            </div>
            <p className="mt-3 text-right text-[12px] font-medium text-slate-300">Product preview · Sample data</p>
          </Reveal>
        </div>
      </section>

      {/* Three connected roles */}
      <section className="bg-white py-20 sm:py-24 lg:py-32" aria-labelledby="roles-heading">
        <div className="page-container">
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Role-Specific Experiences"
              id="roles-heading"
              title={<>Connecting School, Driver <span className="text-[#1683F7]">&amp; Parent</span></>}
              lead="A unified system designed around the distinct operational requirements of each stakeholder."
            />
            <div role="tablist" aria-label="Roles" className="inline-flex flex-wrap gap-1 self-start rounded-full border border-[#DDF1FF] bg-[#F7FAFE] p-1 lg:self-auto">
              {ROLES.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  id={`role-tab-${r.id}`}
                  aria-selected={i === active}
                  aria-controls={`role-panel-${r.id}`}
                  onClick={() => setActive(i)}
                  className="ds-tab relative aria-selected:bg-transparent"
                >
                  {/* The active pill glides between tabs instead of jumping. */}
                  {i === active && (
                    <motion.span
                      layoutId="role-tab-pill"
                      className="absolute inset-0 rounded-full bg-[var(--ds-ink)]"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      aria-hidden
                    />
                  )}
                  <span className="relative">{r.tab}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={role.id}
              id={`role-panel-${role.id}`}
              role="tabpanel"
              aria-labelledby={`role-tab-${role.id}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-12 grid overflow-hidden rounded-[28px] border border-[#DDF1FF] bg-white lg:grid-cols-2"
            >
              <Photo
                name={role.photo.name}
                alt={role.photo.alt}
                position={role.photo.position}
                aspect="aspect-[4/3] lg:aspect-auto"
                sizes="(min-width: 1024px) 640px, 100vw"
                className="lg:h-full lg:min-h-[520px]"
              />
              <div className="p-7 sm:p-10 lg:p-14">
                <span className="rounded-full bg-[#EAF5FF] px-3 py-1 text-[12.5px] font-semibold text-[#0757C9]">{role.tag}</span>
                <h3 className="mt-5 font-display text-[28px] font-semibold tracking-[-0.025em] text-[#10233F] sm:text-[32px]">{role.title}</h3>
                <p className="ds-lead mt-4">{role.text}</p>
                <ul className="mt-6 space-y-3">
                  {role.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15.5px] font-medium text-[#10233F]">
                      <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0757C9]" strokeWidth={1.75} aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 rounded-[18px] border border-[#DDF1FF] bg-[#F7FAFE] p-4">
                  <p className="text-[13px] font-semibold text-[#10233F]">{role.capsTitle}</p>
                  <ul className="mt-3 space-y-2">
                    {role.caps.map(([label, status]) => (
                      <li key={label} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2.5 text-[13.5px] ring-1 ring-[#DDF1FF]">
                        <span className="font-medium text-[#10233F]">{label}</span>
                        <span className="rounded-md bg-[#EAF5FF] px-2 py-0.5 text-[12px] font-semibold text-[#0757C9]">{status}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Inside the platform — existing feature scroll */}
      <section className="border-t border-[#DDF1FF] bg-[#F7FAFE] py-20 sm:py-24 lg:py-28" aria-labelledby="platform-heading">
        <div className="page-container">
          <Reveal>
            <SectionTitle
              eyebrow="Inside the Platform"
              id="platform-heading"
              align="center"
              title={<>Every part of school transport, <span className="text-[#1683F7]">connected.</span></>}
            />
          </Reveal>
          <div className="mt-10 lg:mt-6">
            <TransportFeatureScroll />
          </div>

          {/* Positioning statement */}
          <Reveal className="mx-auto mt-16 max-w-4xl text-center">
            <p className="font-display text-[24px] font-medium leading-[1.4] tracking-[-0.015em] text-[#10233F] sm:text-[30px]">
              &ldquo;A practical transport operations platform built to make school transportation more visible, organized
              and safety-focused.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
