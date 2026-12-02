import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Photo from "./Photo";

/* Company facts restated from the existing About content. */
const FACTS = [
  { label: "Who we are", text: "An Indian technology company, Maaptrix Private Limited." },
  { label: "What we build", text: "Practical digital products that simplify everyday operations." },
  { label: "How we build", text: "Around real-world operational needs, with intuitive experiences and dependable technology." },
  { label: "For the long term", text: "We build, own and manage our own products, and keep improving them with our customers." },
];

export default function AboutEditorial() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-32" aria-labelledby="about-heading">
      <div className="page-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="grid grid-cols-5 gap-3">
              <Photo name="student-chalkboard" alt="A student writing on a classroom chalkboard" aspect="aspect-[3/4]" position="object-[70%_50%]" sizes="320px" className="col-span-3 rounded-[20px]" />
              <div className="col-span-2 grid gap-3 pt-10">
                <Photo name="students-desk-girls" alt="Two schoolgirls writing in their notebooks" aspect="aspect-square" sizes="200px" className="rounded-[20px]" />
                <Photo name="students-reading-boys" alt="Two schoolboys reading a textbook together" aspect="aspect-square" position="object-[50%_35%]" sizes="200px" className="rounded-[20px]" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="ds-eyebrow">About Maaptrix</p>
            <h2 id="about-heading" className="ds-h2 mt-5">
              Practical Technology for <span className="text-[#1683F7]">Real-World Needs</span>
            </h2>
            <p className="ds-lead mt-6 max-w-[60ch]">
              We focus on intuitive experiences, dependable technology and customer-focused products designed around how
              schools actually work, and built for long-term use.
            </p>
            <dl className="mt-10 grid border-t border-[#BFE3FF] sm:grid-cols-2">
              {FACTS.map(({ label, text }, i) => (
                <div key={label} className={`border-b border-[#DDF1FF] py-6 ${i % 2 === 0 ? "sm:pr-8" : "sm:border-l sm:pl-8"}`}>
                  <dt className="text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#0757C9]">{label}</dt>
                  <dd className="mt-2 text-[16px] leading-[1.6] text-[#10233F]">{text}</dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-[#0757C9] hover:text-[#10233F]">
              Learn More About Us
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
