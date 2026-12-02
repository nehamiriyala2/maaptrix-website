"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bus, GraduationCap } from "lucide-react";
import Photo from "./Photo";
import { SchoolAdminUI, TransportAdminUI } from "@/components/home/ProductUIs";

const EASE = [0.22, 1, 0.36, 1] as const;
const rise = (d: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: EASE },
});

const VIEWS = [
  { id: "transport", label: "School Transportation", icon: Bus },
  { id: "school", label: "School Management", icon: GraduationCap },
] as const;

/**
 * Editorial split headline above a wide "product stage": real school-bus
 * photography behind a switchable preview of both Maaptrix dashboards.
 */
export default function Hero() {
  const [view, setView] = useState<(typeof VIEWS)[number]["id"]>("transport");

  return (
    <section className="relative overflow-hidden bg-white pt-10 sm:pt-14 lg:pt-20" aria-labelledby="hero-heading">
      <div className="page-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <motion.p {...rise(0)} className="ds-eyebrow">
              School Transportation &amp; School Management
            </motion.p>
            <motion.h1 {...rise(0.05)} id="hero-heading" className="ds-h1 mt-6">
              Smarter School Operations. <span className="text-[#1683F7]">Safer Journeys.</span> Better Management.
            </motion.h1>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <motion.p {...rise(0.12)} className="ds-lead max-w-[52ch]">
              Manage school transportation, student safety, attendance and everyday administration through connected
              digital solutions built for modern educational institutions.
            </motion.p>
            <motion.div {...rise(0.18)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="#products" className="ds-btn ds-btn-primary ds-btn-lg">
                Explore Our Products
                <ArrowRight aria-hidden />
              </Link>
              <Link href="/contact?type=demo" className="ds-btn ds-btn-secondary ds-btn-lg">
                Request a Demo
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Product stage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="relative isolate mt-12 overflow-hidden rounded-[28px] bg-[#0B1B36] px-3 py-4 sm:mt-16 sm:px-8 sm:py-8 lg:mt-20 lg:px-14 lg:py-12"
        >
          <Photo
            name="school-bus-tata"
            alt=""
            aspect=""
            priority
            sizes="100vw"
            position="object-[50%_40%]"
            className="!absolute inset-0 -z-20 h-full w-full opacity-70"
          />
          <div
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,27,54,0.55)_0%,rgba(11,27,54,0.82)_45%,rgba(11,27,54,0.96)_100%)]"
            aria-hidden
          />

          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <div
              role="tablist"
              aria-label="Product preview"
              className="inline-flex w-full rounded-full bg-white/10 p-1 ring-1 ring-white/15 backdrop-blur sm:w-auto"
            >
              {VIEWS.map(({ id, label, icon: Icon }) => {
                const selected = view === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`hero-tab-${id}`}
                    aria-selected={selected}
                    aria-controls="hero-preview"
                    onClick={() => setView(id)}
                    className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-4 text-[14px] font-semibold transition-colors duration-300 sm:flex-none sm:px-5 ${
                      selected ? "bg-white text-[#0B1B36]" : "text-white hover:bg-white/10"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden />
                    <span className="sm:hidden">{id === "transport" ? "Transportation" : "Management"}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[12.5px] font-medium text-slate-300">Product preview · Sample data</p>
          </div>

          <div id="hero-preview" role="tabpanel" aria-labelledby={`hero-tab-${view}`} className="relative mx-auto mt-5 max-w-[1180px] sm:mt-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="-mb-px"
              >
                {view === "transport" ? <TransportAdminUI /> : <SchoolAdminUI />}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
