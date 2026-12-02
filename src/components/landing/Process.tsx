import Link from "next/link";
import { ArrowRight, Layers, PackageCheck, Search, TrendingUp } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ScrollTrack } from "@/components/motion/Motion";
import RevealLines from "@/components/text/RevealLines";

const STEPS = [
  { num: "01", name: "Understand", desc: "Understand real operational challenges.", icon: Search },
  { num: "02", name: "Simplify", desc: "Turn complex processes into simple experiences.", icon: Layers },
  { num: "03", name: "Deliver", desc: "Build dependable products for everyday use.", icon: PackageCheck },
  { num: "04", name: "Evolve", desc: "Continuously improve through feedback and changing needs.", icon: TrendingUp },
];

export default function Process() {
  return (
    <section className="bg-white py-24 sm:py-28 lg:py-36" aria-labelledby="home-process-heading">
      <div className="page-container">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Reveal y={10}>
                <p className="mx-eyebrow">How We Work</p>
              </Reveal>
              <RevealLines delay={0.12} id="home-process-heading" className="mx-h2 mt-6">
                Built Around <span className="mx-em">Real Needs</span>
              </RevealLines>
              <Reveal delay={0.4}>
                <Link href="/how-we-work" className="mx-btn mx-btn-secondary mt-10">
                  See How We Work
                  <ArrowRight aria-hidden />
                </Link>
              </Reveal>
            </div>
          </div>

          {/* Vertical timeline: the azure line fills as you scroll down through the steps. */}
          <ScrollTrack
            as="ol"
            className="relative lg:col-span-7"
            lineClassName="absolute bottom-10 left-[27px] top-10 z-[1] w-[2px] -translate-x-[0.5px] bg-mx-azure"
          >
            <span className="absolute bottom-10 left-[27px] top-10 w-px bg-mx-line-strong" aria-hidden />
            {STEPS.map(({ num, name, desc, icon: Icon }, i) => (
              <li key={num}>
                <Reveal delay={i * 0.06} y={0} x={28} duration={0.9}>
                  <div className={`group relative grid grid-cols-[56px_minmax(0,1fr)] gap-x-6 py-8 sm:gap-x-8 sm:py-10 ${i > 0 ? "border-t border-mx-line" : ""}`}>
                    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-mx-line-strong bg-white text-mx-azure transition-colors duration-300 group-hover:border-mx-azure group-hover:bg-mx-azure group-hover:text-white">
                      <Icon className="h-[21px] w-[21px]" strokeWidth={1.6} aria-hidden />
                    </span>
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-10">
                      <span className="mx-num w-12 shrink-0 text-[30px] leading-none text-mx-azure">{num}</span>
                      <div>
                        <h3 className="mx-h4 text-[1.75rem]">{name}</h3>
                        <p className="mx-text mt-2 text-[17px]">{desc}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ScrollTrack>
        </div>
      </div>
    </section>
  );
}
