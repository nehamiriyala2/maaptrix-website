import { MessageSquareText, Network, ShieldCheck, SlidersHorizontal, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";

/* The value Maaptrix delivers, restating existing product claims only — no invented numbers or customers. */
const VALUES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Network,
    title: "Connected School Operations",
    text: "The school dashboard, the driver app and parent visibility share the same live information.",
  },
  {
    icon: ShieldCheck,
    title: "Student Safety",
    text: "Live tracking, pickup and drop attendance, SOS workflows and route replay across every trip.",
  },
  {
    icon: SlidersHorizontal,
    title: "Smarter Administration",
    text: "Students, attendance, academics and reports organized in one place for the school office.",
  },
  {
    icon: MessageSquareText,
    title: "Better Parent Communication",
    text: "Transport status, notices, announcements and event updates reach parents directly.",
  },
];

export default function Trust() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="value-heading">
      <div className="page-container">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="ds-eyebrow">What Maaptrix Delivers</p>
            <h2 id="value-heading" className="mt-5 font-display text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#10233F] sm:text-[34px]">
              One connected way to run transport and everyday school operations.
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] text-[#475569] lg:col-span-5 lg:col-start-8">
            Maaptrix Private Limited is an Indian technology company building practical digital products for educational
            institutions, delivered through dependable subscription-based models.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="mt-12 grid border-t border-[#BFE3FF] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className={`border-b border-[#DDF1FF] py-8 sm:px-6 lg:border-b-0 lg:py-10 ${i % 2 === 0 ? "sm:pl-0" : "sm:border-l"} lg:border-l lg:first:border-l-0 lg:first:pl-0`}
              >
                <Icon className="h-6 w-6 text-[#0757C9]" strokeWidth={1.6} aria-hidden />
                <h3 className="mt-6 font-display text-[20px] font-semibold tracking-[-0.02em] text-[#10233F]">{title}</h3>
                <p className="mt-2.5 max-w-[34ch] text-[15px] leading-[1.65] text-[#475569]">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
