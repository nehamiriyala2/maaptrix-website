import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "./SectionTitle";
import { ArrowRight, PackageCheck, RefreshCw, ScanSearch, Workflow } from "lucide-react";

/* The existing four-stage Maaptrix process. */
const STEPS = [
  { num: "01", name: "Understand", desc: "Understand real operational challenges.", icon: ScanSearch },
  { num: "02", name: "Simplify", desc: "Turn complex processes into simple experiences.", icon: Workflow },
  { num: "03", name: "Deliver", desc: "Build dependable products for everyday use.", icon: PackageCheck },
  { num: "04", name: "Evolve", desc: "Continuously improve through feedback and changing needs.", icon: RefreshCw },
];

/** Horizontal timeline on desktop, vertical rail on mobile. */
export default function Process() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-24 lg:py-32" aria-labelledby="process-heading">
      <div className="page-container">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="How It Works"
            id="process-heading"
            title={<>From Real Problems to <span className="text-[#1683F7]">Dependable Products</span></>}
          />
          <Link href="/how-we-work" className="ds-btn ds-btn-secondary shrink-0 self-start lg:self-auto">
            See How We Work
            <ArrowRight aria-hidden />
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <ol className="relative mt-14 lg:mt-20 lg:grid lg:grid-cols-4">
            {/* rail: vertical on mobile, horizontal on desktop */}
            <span className="absolute bottom-6 left-[19px] top-6 w-px bg-[#BFE3FF] lg:hidden" aria-hidden />
            <span className="absolute left-0 right-0 top-[19px] hidden h-px bg-[#BFE3FF] lg:block" aria-hidden />
            {STEPS.map(({ num, name, desc, icon: Icon }) => (
              <li key={num} className="relative grid grid-cols-[40px_1fr] gap-5 pb-10 last:pb-0 lg:block lg:pb-0 lg:pr-10">
                <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#BFE3FF] bg-white font-display text-[13px] font-semibold tabular-nums text-[#0757C9]">
                  {num}
                </span>
                <div className="lg:mt-8">
                  <Icon className="h-6 w-6 text-[#0757C9]" strokeWidth={1.6} aria-hidden />
                  <h3 className="mt-5 font-display text-[24px] font-semibold tracking-[-0.02em] text-[#10233F]">{name}</h3>
                  <p className="mt-2 max-w-[28ch] text-[15.5px] leading-[1.65] text-[#475569]">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
