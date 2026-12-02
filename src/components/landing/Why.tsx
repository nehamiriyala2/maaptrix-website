import Link from "next/link";
import { ArrowRight, Layers, RefreshCw, Target, Users, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import RevealLines from "@/components/text/RevealLines";
import BlurFadeText from "@/components/text/BlurFadeText";

const POINTS: { icon: LucideIcon; title: string; text: string; tags?: string[]; more?: boolean }[] = [
  {
    icon: Target,
    title: "Built Around Real Problems",
    text: "We start from the recurring operational challenges schools face every day, and build software that solves them.",
    tags: ["School transport", "Attendance & academic records", "Parent communication"],
    more: true,
  },
  {
    icon: Users,
    title: "Designed for Real Users",
    text: "Administrators, staff, drivers and parents each get straightforward tools that fit how they work.",
  },
  {
    icon: Layers,
    title: "Built for the Long Term",
    text: "Our products are maintained, supported and continuously refined to remain reliable as customer needs evolve.",
  },
];

export default function Why() {
  return (
    <section className="bg-white py-24 sm:py-28 lg:py-36" aria-labelledby="home-why-heading">
      <div className="page-container">
        {/* Heading row */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal y={10}>
              <p className="mx-eyebrow">Why Maaptrix</p>
            </Reveal>
            <RevealLines delay={0.12} id="home-why-heading" className="mx-h2 mt-6">
              A Different Approach to <span className="mx-em">Real Operational Challenges</span>
            </RevealLines>
          </div>
          <div className="lg:col-span-5">
            <BlurFadeText delay={0.35} className="mx-lead">
              Maaptrix builds focused software products around real operational problems, from product planning and
              development through launch, support and continuous improvement.
            </BlurFadeText>
            <Reveal delay={0.5}>
              <Link href="/why-maaptrix" className="mx-btn mx-btn-secondary mt-8">
                Explore Why Maaptrix
                <ArrowRight aria-hidden />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Ruled editorial columns */}
        <ol className="mt-16 grid border-t border-mx-ink lg:mt-24 lg:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, text, tags, more }, i) => (
            <li key={title} className={`border-mx-line ${i > 0 ? "border-t lg:border-l lg:border-t-0" : ""}`}>
              <Reveal delay={i * 0.06} className="h-full">
                <Link
                  href="/why-maaptrix"
                  className={`group flex h-full flex-col py-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mx-azure lg:py-12 ${
                    i === 0 ? "lg:pr-10" : i === 1 ? "lg:px-10" : "lg:pl-10"
                  }`}
                >
                  <span className="flex items-baseline justify-between">
                    <span className="mx-num text-[44px] leading-none text-mx-azure">{String(i + 1).padStart(2, "0")}</span>
                    <Icon className="h-[22px] w-[22px] text-mx-ink/70" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="mx-h4 mt-8 block text-[1.625rem] transition-colors duration-300 group-hover:text-mx-azure">
                    {title}
                  </span>
                  <span className="mx-text mt-4 block text-[16.5px]">{text}</span>
                  {tags && (
                    <span className="mt-6 flex flex-wrap gap-2">
                      {tags.map((t) => (
                        <span key={t} className="rounded-full border border-mx-line bg-mx-paper px-3.5 py-1.5 text-[13px] font-medium text-mx-ink">
                          {t}
                        </span>
                      ))}
                    </span>
                  )}
                  {more && (
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[15px] font-semibold text-mx-azure">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </span>
                  )}
                </Link>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Continuous Improvement band */}
        <Reveal delay={0.1}>
          <Link
            href="/why-maaptrix"
            className="group relative mt-6 grid gap-6 overflow-hidden rounded-[28px] bg-mx-ink p-8 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mx-azure sm:p-12 lg:mt-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-14"
          >
            <span className="pointer-events-none absolute inset-0 mx-grid-bg-dark [mask-image:linear-gradient(to_left,#000,transparent_70%)]" aria-hidden />
            <span className="relative flex items-center gap-4 lg:col-span-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-mx-sky">
                <RefreshCw className="h-[21px] w-[21px]" strokeWidth={1.5} aria-hidden />
              </span>
              <span className="mx-serif text-[30px] font-medium leading-tight tracking-[-0.02em] sm:text-[36px]">
                Continuous Improvement
              </span>
            </span>
            <span className="relative text-[16.5px] leading-[1.75] text-white/75 lg:col-span-6">
              We own and continuously evolve our products, helping customers simplify operations, improve efficiency, and
              stay ahead with dependable support and technology that grows with their needs.
            </span>
            <span
              className="relative hidden h-12 w-12 items-center justify-center justify-self-end rounded-full bg-white text-mx-ink transition-transform duration-300 group-hover:translate-x-1 lg:col-span-1 lg:flex"
              aria-hidden
            >
              <ArrowRight className="h-[18px] w-[18px]" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
