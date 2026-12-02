import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Photo from "./Photo";
import SectionTitle from "./SectionTitle";

/* Each point restates claims already made on the existing Maaptrix site. */
const POINTS = [
  {
    title: "Built Around Real Problems",
    text: "We start from the recurring operational challenges schools face every day, and build software that solves them.",
  },
  {
    title: "Designed for Real Users",
    text: "Administrators, drivers and parents each get an experience shaped around their role, from the school dashboard to the driver app.",
  },
  {
    title: "Built for the Long Term",
    text: "We build, own and manage our own products, designed for dependable everyday operations and long-term use.",
  },
  {
    title: "Continuous Improvement",
    text: "Our products keep evolving through customer feedback and changing operational needs, with ongoing updates and support.",
  },
];

export default function WhyStory() {
  return (
    <section className="border-t border-[#DDF1FF] bg-[#F7FAFE] py-20 sm:py-24 lg:py-32" aria-labelledby="why-heading">
      <div className="page-container">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionTitle
                eyebrow="Why Maaptrix"
                id="why-heading"
                title={<>A Different Approach to <span className="text-[#1683F7]">School Software</span></>}
              />
            </Reveal>
            <Reveal delay={0.06} className="mt-10 hidden lg:sticky lg:top-32 lg:block">
              <Photo
                name="classroom-teacher"
                alt="A teacher walking between rows of students working at their desks in an Indian classroom"
                aspect="aspect-[4/5]"
                position="object-[70%_50%]"
                sizes="480px"
                className="rounded-[24px]"
              />
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <ol className="border-t border-[#BFE3FF]">
              {POINTS.map(({ title, text }, i) => (
                <li key={title} className="group grid grid-cols-[3.25rem_1fr] gap-4 border-b border-[#DDF1FF] py-9 sm:grid-cols-[5rem_1fr] sm:py-12">
                  <span className="font-display text-[15px] font-semibold tabular-nums text-[#0757C9]">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.025em] text-[#10233F] transition-colors duration-300 group-hover:text-[#0757C9] sm:text-[34px]">
                      {title}
                    </h3>
                    <p className="mt-3 max-w-[56ch] text-[16.5px] leading-[1.7] text-[#475569]">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/why-maaptrix" className="ds-btn ds-btn-secondary mt-10">
              Explore Why Maaptrix
              <ArrowRight aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
