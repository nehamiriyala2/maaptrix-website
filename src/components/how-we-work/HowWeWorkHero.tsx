import Link from "next/link";
import { ArrowRight, BarChart3, Settings, Users, type LucideIcon } from "lucide-react";
import PageHeader from "@/components/v2/PageHeader";

const POINTS: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Users, title: "People Focused", desc: "Built for real users (Students, Parents, Staff)." },
  { icon: Settings, title: "Product Driven", desc: "We create and own our products." },
  { icon: BarChart3, title: "Long-Term Impact", desc: "Scalable products for a better tomorrow." },
];

export default function HowWeWorkHero() {
  return (
    <PageHeader
      tone="steps"
      eyebrow="Our Product Approach"
      crumbs={[{ label: "How We Work" }]}
      title={
        <>
          Products Built Around <span className="text-[#1683F7]">Real Problems.</span>
        </>
      }
      lead="We identify recurring operational challenges and engineer dependable software solutions designed for everyday reliability."
      actions={
        <Link href="/products" className="ds-btn ds-btn-primary ds-btn-lg">
          Explore Our Products
          <ArrowRight aria-hidden />
        </Link>
      }
      photo={{ name: "students-desk-girls", alt: "Two schoolgirls in uniform writing in their notebooks at a shared desk" }}
    >
      <ul className="mt-10 grid border-t border-[#DDF1FF] sm:grid-cols-3 sm:divide-x sm:divide-[#DDF1FF]">
        {POINTS.map(({ icon: Icon, title, desc }) => (
          <li key={title} className="border-b border-[#DDF1FF] py-5 sm:border-b-0 sm:px-5 sm:first:pl-0">
            <Icon className="h-5 w-5 text-[#0757C9]" strokeWidth={1.75} aria-hidden />
            <p className="mt-3 font-display text-[16px] font-semibold text-[#10233F]">{title}</p>
            <p className="mt-1 text-[14px] leading-[1.55] text-[#475569]">{desc}</p>
          </li>
        ))}
      </ul>
    </PageHeader>
  );
}
