import Link from "next/link";
import { Activity, ArrowRight, ShieldCheck, Users } from "lucide-react";
import HeroShowcase from "./HeroShowcase";

const PILLARS = [
  { icon: ShieldCheck, label: "Trusted Technology" },
  { icon: Users, label: "Connected Communities" },
  { icon: Activity, label: "Smarter Operations" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-mx-paper" aria-labelledby="home-hero-heading">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] mx-grid-bg [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,#000_10%,transparent_75%)]"
        aria-hidden
      />

      <div className="page-container relative">
        {/* Centered editorial headline */}
        <div className="mx-hero-in mx-auto max-w-[980px] pt-14 text-center sm:pt-20 lg:pt-24">
          <p className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-mx-line bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-mx-ink shadow-[var(--mx-shadow-sm)] sm:text-[12px] sm:tracking-[0.16em]">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="mx-pulse absolute inline-flex h-full w-full rounded-full bg-mx-azure" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mx-azure" />
            </span>
            Simple Technology. Safer Tomorrows.
          </p>

          <h1 id="home-hero-heading" className="mx-display mx-auto mt-8 max-w-[15ch]">
            Technology That Simplifies <span className="mx-em whitespace-nowrap">Real-World</span> Operations.
          </h1>

          <p className="mx-lead mx-auto mt-7 max-w-[560px]">
            Maaptrix builds practical digital products that make everyday operations simpler, safer and more
            connected.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/products" className="mx-btn mx-btn-ink">
              Explore Our Products
              <ArrowRight aria-hidden />
            </Link>
            <Link href="/contact?type=demo" className="mx-btn mx-btn-secondary">
              Request a Demo
            </Link>
          </div>

          <ul className="mx-auto mt-12 flex max-w-[620px] flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {PILLARS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-[14px] font-medium text-mx-ink">
                <Icon className="h-[18px] w-[18px] text-mx-azure" strokeWidth={1.75} aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Product stage */}
        <div className="pb-16 pt-14 sm:pt-16 lg:pb-24 lg:pt-20">
          <HeroShowcase />
        </div>
      </div>

      {/* Tagline rule */}
      <div className="relative border-t border-mx-line">
        <div className="page-container flex items-center justify-center gap-5 py-6">
          <span className="hidden h-px w-16 bg-mx-line-strong lg:block" aria-hidden />
          <p className="mx-serif text-center text-[17px] italic text-mx-body sm:text-[19px]">
            Building Practical and Reliable Technology for a Better Tomorrow
          </p>
          <span className="hidden h-px w-16 bg-mx-line-strong lg:block" aria-hidden />
        </div>
      </div>
    </section>
  );
}
