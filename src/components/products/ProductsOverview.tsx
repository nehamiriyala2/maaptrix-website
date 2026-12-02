import Link from "next/link";
import { ArrowRight, Bus, Check, GraduationCap, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ClipReveal, Stagger, StaggerItem } from "@/components/motion/Motion";
import Photo from "@/components/v2/Photo";
import SectionTitle from "@/components/v2/SectionTitle";

const PRODUCTS: {
  icon: LucideIcon;
  label: string;
  title: string;
  text: string;
  points: string[];
  href: string;
  photo: { name: string; alt: string; position?: string };
}[] = [
  {
    icon: Bus,
    label: "Transport Management",
    title: "School Transport Management System",
    text: "A connected platform for school transport: administrators, drivers and parents share live, organized and safety-focused transport information.",
    points: ["Live GPS tracking & route visibility", "Driver connectivity & pickup/drop attendance", "Parent ETA alerts & SOS workflows"],
    href: "/products/school-transport",
    photo: { name: "school-bus-tata", alt: "A yellow school bus on a tree-lined street in India", position: "object-[50%_40%]" },
  },
  {
    icon: GraduationCap,
    label: "School Management",
    title: "Small School Management Module",
    text: "Essential digital administration for smaller schools and kindergartens, without the complexity of a large enterprise platform.",
    points: ["Student onboarding & profile management", "Daily attendance & academic records", "Parent announcements & event updates"],
    href: "/products/school-management",
    photo: { name: "students-reading-boys", alt: "Two schoolboys reading a textbook together at their desk", position: "object-[50%_35%]" },
  },
];

export default function ProductsOverview() {
  return (
    <section id="overview" className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-32" aria-labelledby="overview-heading">
      <div className="page-container">
        <Reveal y={0} x={-28} duration={0.8}>
          <SectionTitle
            eyebrow="Product Ecosystem"
            id="overview-heading"
            align="center"
            title={<>Two Focused Products, <span className="text-[#1683F7]">One Operating Discipline</span></>}
            lead="Maaptrix products are designed to solve real-world operational challenges for educational institutions, with a focus on simplicity, reliability and impact."
          />
        </Reveal>

        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
          {PRODUCTS.map(({ icon: Icon, label, title, text, points, href, photo }, i) => (
            <article key={title} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              {/* Showcase: each image wipes in from its outer edge while the copy slides in from the other side. */}
              <ClipReveal from={i % 2 ? "right" : "left"} duration={1.1} className={`rounded-[24px] lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                <Photo
                  name={photo.name}
                  alt={photo.alt}
                  position={photo.position}
                  aspect="aspect-[4/3]"
                  sizes="(min-width: 1024px) 620px, 100vw"
                  className="rounded-[24px]"
                />
              </ClipReveal>
              <Reveal y={0} x={i % 2 ? -36 : 36} delay={0.2} duration={0.9} className={`lg:col-span-6 ${i % 2 ? "lg:order-1" : ""}`}>
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0757C9]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  {label}
                </span>
                <h3 className="mt-4 font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#10233F] sm:text-[38px]">{title}</h3>
                <p className="ds-lead mt-5">{text}</p>
                {/* Each product lists its points at its own cadence. */}
                <Stagger as="ul" stagger={i % 2 ? 0.14 : 0.09} delay={0.45} className="mt-8 border-t border-[#DDF1FF]">
                  {points.map((p) => (
                    <StaggerItem as="li" kind="wipe" key={p} className="flex items-center gap-3 border-b border-[#DDF1FF] py-3.5 text-[15.5px] font-medium text-[#10233F]">
                      <Check className="h-4 w-4 shrink-0 text-[#0757C9]" strokeWidth={2} aria-hidden />
                      {p}
                    </StaggerItem>
                  ))}
                </Stagger>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Link href={href} className="ds-btn ds-btn-primary">
                    Explore Product
                    <ArrowRight aria-hidden />
                  </Link>
                  <span className="rounded-full border border-[#DDF1FF] bg-[#F7FAFE] px-3 py-1 text-[13px] font-semibold text-[#475569]">
                    Subscription Model
                  </span>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
