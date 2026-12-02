import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Bus, Check, GraduationCap, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "./SectionTitle";
import { SchoolAdminUI } from "@/components/home/ProductUIs";
import TransportDashboard from "@/components/TransportDashboard";

function Product({
  num,
  icon: Icon,
  label,
  name,
  desc,
  features,
  href,
  ui,
  flip = false,
}: {
  num: string;
  icon: LucideIcon;
  label: string;
  name: string;
  desc: string;
  features: string[];
  href: string;
  ui: ReactNode;
  flip?: boolean;
}) {
  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <Reveal className={`min-w-0 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div className="rounded-[28px] bg-[linear-gradient(150deg,#F7FAFE_0%,#EAF5FF_100%)] p-3 ring-1 ring-[#DDF1FF] sm:p-6">{ui}</div>
      </Reveal>
      <Reveal delay={0.08} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-center gap-3 text-[13px] font-semibold text-[#0757C9]">
          <span className="font-display tabular-nums">{num}</span>
          <span className="h-px w-8 bg-[#BFE3FF]" aria-hidden />
          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          {label}
        </div>
        <h3 className="mt-4 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#10233F] sm:text-[40px]">{name}</h3>
        <p className="ds-lead mt-5">{desc}</p>
        <ul className="mt-8 grid gap-x-6 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-3 border-b border-[#DDF1FF] py-3 text-[15px] font-medium text-[#10233F]">
              <Check className="h-4 w-4 shrink-0 text-[#0757C9]" strokeWidth={2} aria-hidden />
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={href} className="ds-btn ds-btn-primary" aria-label={`Learn more about ${name}`}>
            Learn More
            <ArrowRight aria-hidden />
          </Link>
          <Link href="/contact?type=demo" className="ds-btn ds-btn-secondary" aria-label={`Request a demo of ${name}`}>
            Request Demo
          </Link>
        </div>
      </Reveal>
    </article>
  );
}

export default function Products() {
  return (
    <section id="products" className="bg-white py-20 sm:py-24 lg:py-32" aria-labelledby="products-heading">
      <div className="page-container">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="Our Products"
            id="products-heading"
            title={<>Two Products. <span className="text-[#1683F7]">One Focus on Schools.</span></>}
            lead="Maaptrix products are designed to solve real-world operational challenges for educational institutions, with a focus on simplicity, reliability and impact."
          />
          <Link href="/products" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-[#0757C9] hover:text-[#10233F]">
            View all products
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
        <div className="mt-16 space-y-24 lg:mt-20 lg:space-y-32">
          <Product
            num="01"
            icon={Bus}
            label="School Transport"
            name="Maaptrix School Transportation"
            desc="A connected transport platform for school administrators, drivers and parents, with live vehicle tracking, route visibility, safety workflows and parent alerts."
            features={["Live Bus Tracking", "Routes & Stops", "Driver Management", "Student Attendance & Safety", "Alerts & Notifications", "Reports & Analytics"]}
            href="/products/school-transport"
            ui={<TransportDashboard />}
          />
          <Product
            flip
            num="02"
            icon={GraduationCap}
            label="School Management"
            name="Maaptrix School Management"
            desc="A school management platform designed to streamline academic and administrative operations."
            features={["Student Management", "Attendance", "Academics", "Communication", "Reports & Analytics", "Notifications"]}
            href="/products/school-management"
            ui={<SchoolAdminUI />}
          />
        </div>
      </div>
    </section>
  );
}
