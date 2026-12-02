import { Bus, CircleCheck, School } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Motion";
import SectionTitle from "@/components/v2/SectionTitle";

const PRODUCTS = [
  {
    num: "01",
    name: "School Transport",
    icon: Bus,
    items: [
      "Transportation & vehicle visibility",
      "Real-time GPS fleet tracking",
      "Driver operations & turn-by-turn workflow",
      "Parent transport access & notifications",
      "Safety workflows & guardian validation",
    ],
    focus: "Transport logistics, safety & connectivity",
  },
  {
    num: "02",
    name: "School Management",
    icon: School,
    items: [
      "Student administration & onboarding",
      "Daily attendance tracking & automated records",
      "Academic records & homework sharing",
      "School-to-parent communication & announcements",
      "School event calendar & moment sharing",
    ],
    focus: "Administration, academics & announcements",
  },
];

export default function ProductComparison() {
  return (
    <section className="border-t border-[#DDF1FF] bg-[#F7FAFE] py-20 sm:py-24 lg:py-32" aria-labelledby="comparison-heading">
      <div className="page-container">
        <Reveal y={0} x={-28} duration={0.8}>
          <SectionTitle
            eyebrow="Product Overview"
            id="comparison-heading"
            align="center"
            title={<>Two Products. <span className="text-[#1683F7]">Different Operational Needs.</span></>}
            lead="A clear architectural comparison of how each Maaptrix software solution serves distinct operational workflows."
          />
        </Reveal>

        {/* The two cards converge from opposite sides; their lists then fill at different speeds. */}
        <Stagger stagger={0.12} className="mx-auto mt-14 grid max-w-[1120px] gap-6 md:grid-cols-2">
            {PRODUCTS.map(({ num, name, icon: Icon, items, focus }, i) => (
              <StaggerItem as="article" kind={i === 0 ? "left" : "right"} hoverLift key={num} className="ds-card ds-card-hover flex flex-col overflow-hidden [transition-property:box-shadow,border-color]">
                <div className={`ds-on-dark flex items-center justify-between px-7 py-6 sm:px-8 ${i === 0 ? "bg-[#0757C9]" : "bg-[#10233F]"}`}>
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/20">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="font-display text-[22px] font-semibold text-white sm:text-[24px]">{name}</h3>
                  </div>
                  <span className="font-display text-[14px] font-semibold tabular-nums text-white">{num}</span>
                </div>
                <Stagger as="ul" stagger={i === 0 ? 0.07 : 0.1} delay={0.35} className="space-y-3.5 px-7 py-7 sm:px-8">
                  {items.map((item) => (
                    <StaggerItem as="li" kind="fade" key={item} className="flex items-start gap-3 text-[15.5px] leading-snug text-[#10233F]">
                      <CircleCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#0757C9]" strokeWidth={1.75} aria-hidden />
                      {item}
                    </StaggerItem>
                  ))}
                </Stagger>
                <p className="mx-7 mb-7 mt-auto rounded-xl bg-[#F7FAFE] px-4 py-3 text-[14px] text-[#10233F] ring-1 ring-[#DDF1FF] sm:mx-8 sm:mb-8">
                  <span className="font-semibold text-[#0757C9]">Primary focus:</span> {focus}
                </p>
              </StaggerItem>
            ))}
        </Stagger>
      </div>
    </section>
  );
}
