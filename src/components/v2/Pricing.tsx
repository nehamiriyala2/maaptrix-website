import Link from "next/link";
import { ArrowRight, Bus, Check, GraduationCap, MessagesSquare, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "./SectionTitle";

/*
 * Quote-based pricing. Maaptrix does not publish prices, plan names, limits,
 * discounts or trials, so none are shown here. Feature lists repeat only the
 * capabilities already stated for each product on the existing site.
 */
const PLANS: {
  icon: LucideIcon;
  product: string;
  name: string;
  desc: string;
  features: string[];
  cta: string;
  topic: string;
  featured?: boolean;
}[] = [
  {
    icon: Bus,
    product: "Option 01",
    name: "School Transportation",
    desc: "For schools that want live visibility and safer journeys across their transport operations.",
    features: ["Live Bus Tracking", "Route Management", "Driver Management", "Student Safety", "Parent Notifications", "Reports & Analytics"],
    cta: "Request Transportation Pricing",
    topic: "transport",
    featured: true,
  },
  {
    icon: GraduationCap,
    product: "Option 02",
    name: "School Management",
    desc: "For schools that want students, attendance, academics and communication organized in one place.",
    features: ["Student Management", "Attendance", "Academic Management", "Communication", "Reports", "Notifications"],
    cta: "Request School Management Pricing",
    topic: "management",
  },
];

const STEPS = [
  { title: "Tell us about your school", text: "Share your requirements through the enquiry form." },
  { title: "See the product", text: "We walk you through the product that fits your needs." },
  { title: "Receive your quote", text: "We share subscription pricing for your requirements." },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-[#DDF1FF] bg-[#F7FAFE] py-20 sm:py-24 lg:py-32" aria-labelledby="pricing-heading">
      <div className="page-container">
        <Reveal>
          <SectionTitle
            align="center"
            eyebrow="Pricing"
            id="pricing-heading"
            title={<>Simple Solutions. <span className="text-[#1683F7]">Flexible Pricing.</span></>}
            lead="Choose the right Maaptrix solution for your school's operational needs. Both products are subscription-based and quoted for your school's requirements."
          />
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-[1080px] gap-6 lg:mt-16 lg:grid-cols-2">
          {PLANS.map(({ icon: Icon, product, name, desc, features, cta, topic, featured }, i) => (
            <Reveal key={name} delay={i * 0.06} className="h-full">
              <article
                className={`group flex h-full flex-col rounded-[24px] border bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 [transition-timing-function:var(--ds-ease)] hover:-translate-y-1 hover:shadow-[var(--ds-shadow-md)] sm:p-9 ${
                  featured ? "border-[#0757C9] shadow-[var(--ds-shadow-md)]" : "border-[#DDF1FF] shadow-[var(--ds-shadow-sm)] hover:border-[#BFE3FF]"
                }`}
                aria-labelledby={`plan-${topic}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="ds-icon h-12 w-12">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.7} aria-hidden />
                  </span>
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#5B6B80]">{product}</span>
                </div>
                <h3 id={`plan-${topic}`} className="mt-7 font-display text-[26px] font-semibold tracking-[-0.025em] text-[#10233F] sm:text-[28px]">
                  Maaptrix {name}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#475569]">{desc}</p>

                <div className="mt-7 border-y border-[#DDF1FF] py-6">
                  <p className="font-display text-[30px] font-semibold leading-none tracking-[-0.03em] text-[#10233F]">Request a Quote</p>
                  <p className="mt-2 text-[14px] text-[#5B6B80]">Subscription pricing based on your school&apos;s requirements</p>
                </div>

                <p className="mt-7 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#10233F]">What&apos;s included</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[15px] font-medium text-[#10233F]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5FF] text-[#0757C9]">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?topic=${topic}`}
                  className={`ds-btn mt-auto w-full whitespace-normal text-center ${featured ? "ds-btn-primary" : "ds-btn-secondary"}`}
                  style={{ marginTop: "2.25rem" }}
                >
                  {cta}
                  <ArrowRight aria-hidden />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Both products: an enquiry, not a bundle (no combined plan is claimed). */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-6 flex max-w-[1080px] flex-col gap-5 rounded-[24px] border border-[#DDF1FF] bg-white p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex gap-4">
              <span className="ds-icon h-12 w-12">
                <MessagesSquare className="h-[22px] w-[22px]" strokeWidth={1.7} aria-hidden />
              </span>
              <div>
                <p className="font-display text-[19px] font-semibold text-[#10233F]">Interested in both products?</p>
                <p className="mt-1 max-w-[56ch] text-[15px] leading-[1.6] text-[#475569]">
                  Tell us what your school needs across transportation and administration, and our team will guide you.
                </p>
              </div>
            </div>
            <Link href="/contact?topic=both" className="ds-btn ds-btn-secondary shrink-0">
              Talk to Our Team
              <ArrowRight aria-hidden />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <ol className="mx-auto mt-14 grid max-w-[1080px] gap-8 sm:grid-cols-3 lg:mt-16">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="border-t border-[#BFE3FF] pt-5">
                <span className="font-display text-[13px] font-semibold tabular-nums text-[#0757C9]">Step 0{i + 1}</span>
                <p className="mt-2 font-display text-[17px] font-semibold text-[#10233F]">{title}</p>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#475569]">{text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
