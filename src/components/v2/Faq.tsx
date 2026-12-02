"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "./SectionTitle";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";

/* Answers restate information already published on the Maaptrix site. No contractual terms are implied. */
const FAQS = [
  {
    q: "What does Maaptrix School Transportation include?",
    a: "It is a connected transport platform for school administrators, drivers and parents. It covers live bus tracking, routes and stops, driver management, pickup and drop attendance, speed monitoring, parent alerts, SOS workflows, route replay and reports.",
  },
  {
    q: "What does Maaptrix School Management cover?",
    a: "It helps schools manage students, attendance, academics, communication, reports and notifications from one place, so academic and administrative work stays organized.",
  },
  {
    q: "Who uses the Maaptrix transport platform?",
    a: "School administrators follow vehicles and routes on the admin dashboard, drivers use a dedicated mobile app to run trips and record pickups and drops, and parents receive transport status and notifications.",
  },
  {
    q: "How does onboarding work?",
    a: "We set up the product and configure it around your school's structure, set up accounts and roles, and help your team get comfortable using it.",
  },
  {
    q: "How do I request a demo?",
    a: "Use any Request a Demo button on this site to open the enquiry form. Share a few details about your school, and the Maaptrix team will reply by email.",
  },
  {
    q: "How is pricing decided?",
    a: "Maaptrix products are subscription-based. Prices are not published; we share a quote based on your school's requirements. Use the pricing buttons above or the contact form to ask for one.",
  },
  {
    q: "What support do you provide after launch?",
    a: "After launch we stay involved with support, product updates and improvements as your needs evolve.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-20 sm:py-24 lg:py-32" aria-labelledby="faq-heading">
      <div className="page-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionTitle eyebrow="FAQ" id="faq-heading" title="Frequently Asked Questions" />
            <p className="mt-6 text-[15.5px] leading-[1.7] text-[#475569]">Can&apos;t find what you&apos;re looking for? Reach the team directly.</p>
            <ul className="mt-5 space-y-1 text-[15px] font-semibold">
              <li>
                <a href={CONTACT_PHONE_HREF} className="inline-flex min-h-11 items-center text-[#10233F] hover:text-[#0757C9]">
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-[#10233F] hover:text-[#0757C9]">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
            <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-[#0757C9] hover:text-[#10233F]">
              Contact Our Team
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>

          <Reveal delay={0.06} className="lg:col-span-8">
            <ul className="border-t border-[#BFE3FF]">
              {FAQS.map(({ q, a }, i) => {
                const expanded = open === i;
                return (
                  <li key={q} className="border-b border-[#DDF1FF]">
                    <h3>
                      <button
                        type="button"
                        id={`faq-q-${i}`}
                        aria-expanded={expanded}
                        aria-controls={`faq-a-${i}`}
                        onClick={() => setOpen(expanded ? null : i)}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[18px] font-semibold tracking-[-0.01em] text-[#10233F] transition-colors hover:text-[#0757C9] sm:text-[20px]"
                      >
                        {q}
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ${
                            expanded ? "rotate-45 border-[#0757C9] bg-[#0757C9] text-white" : "border-[#BFE3FF] text-[#0757C9]"
                          }`}
                          aria-hidden
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      className={`grid transition-[grid-template-rows] duration-300 [transition-timing-function:var(--ds-ease)] ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden" inert={!expanded}>
                        <p className="max-w-[68ch] pb-7 pr-12 text-[16px] leading-[1.75] text-[#475569]">{a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
