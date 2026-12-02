"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import Photo from "./Photo";
import SectionTitle from "./SectionTitle";

/* Benefits restate existing Maaptrix product copy; no invented features or screens. */
const TABS = [
  {
    id: "parents",
    label: "Parents",
    title: "Parents stay informed",
    text: "Transport status and notifications reach parents, so families know where the bus is and when their child is picked up or dropped.",
    points: [
      "See where the bus is on its route",
      "Transport status and notifications",
      "Pickup and drop recorded at each stop",
      "Notices, announcements and event updates from the school",
    ],
    photo: { name: "parent-child", alt: "A mother smiling as she holds her young daughter", position: "object-[50%_30%]" },
  },
  {
    id: "school",
    label: "School administration",
    title: "The school sees it live",
    text: "Admins follow vehicles on the dashboard and keep routes, vehicles and transport activity organized in one place.",
    points: [
      "Follow every bus live on the dashboard",
      "Organize routes and stops with a clear plan",
      "Vehicle details, assigned route and current status",
      "Route replay, reports and transport alerts",
    ],
    photo: { name: "smart-classroom", alt: "Students in uniform at their desks in a modern school classroom", position: "object-center" },
  },
  {
    id: "drivers",
    label: "Drivers",
    title: "Drivers run every trip",
    text: "Drivers use their own mobile app to run trips and record pickups and drops, with the driver app guiding route operations.",
    points: [
      "A dedicated driver mobile app",
      "Guided route operations",
      "Pickups and drops recorded at each stop",
      "Connected to the school dashboard in real time",
    ],
    photo: { name: "school-van", alt: "A yellow school van parked on a roadside in India", position: "object-center" },
  },
];

export default function Experiences() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <section className="bg-[#F7FAFE] py-20 sm:py-24 lg:py-32" aria-labelledby="exp-heading">
      <div className="page-container">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="One Connected Platform"
            id="exp-heading"
            title={<>Built for everyone on the <span className="text-[#1683F7]">school journey</span></>}
          />
          <div role="tablist" aria-label="Who Maaptrix serves" className="inline-flex flex-wrap gap-1 self-start rounded-full border border-[#DDF1FF] bg-white p-1 lg:self-auto">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={i === active}
                aria-controls={`panel-${t.id}`}
                onClick={() => setActive(i)}
                className="ds-tab"
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 lg:mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              id={`panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-10 overflow-hidden rounded-[28px] border border-[#DDF1FF] bg-white lg:grid-cols-2 lg:gap-0"
            >
              <Photo
                name={tab.photo.name}
                alt={tab.photo.alt}
                position={tab.photo.position}
                aspect="aspect-[4/3] lg:aspect-auto"
                sizes="(min-width: 1024px) 640px, 100vw"
                className="lg:h-full lg:min-h-[480px]"
              />
              <div className="px-6 pb-10 sm:px-10 lg:px-14 lg:py-14">
                <h3 className="font-display text-[28px] font-semibold tracking-[-0.025em] text-[#10233F] sm:text-[34px]">{tab.title}</h3>
                <p className="ds-lead mt-4">{tab.text}</p>
                <ul className="mt-8 grid gap-3">
                  {tab.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-[15.5px] font-medium text-[#10233F]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5FF] text-[#0757C9]">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
