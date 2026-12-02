import Link from "next/link";
import { ArrowRight, Headset, MapPin, Server, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";

/* Existing "Our Commitment" statements only — no certification or compliance claims. */
const ITEMS = [
  { icon: ShieldCheck, title: "Secure by Design", desc: "Responsible handling of operational and user data." },
  { icon: Server, title: "Reliable Technology", desc: "Designed for dependable everyday school operations." },
  { icon: Headset, title: "Continuous Support", desc: "Ongoing product improvements and customer assistance." },
  { icon: MapPin, title: "Built in India", desc: "Designed around the practical needs of Indian institutions." },
];

export default function Security() {
  return (
    <section className="ds-on-dark bg-[#10233F] py-20 sm:py-24" aria-labelledby="security-heading">
      <div className="page-container">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="ds-eyebrow">Security &amp; Reliability</p>
            <h2 id="security-heading" className="ds-h2 mt-5">
              Built for Dependable Everyday Operations
            </h2>
          </div>
          <Link href="/data-security" className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-white hover:text-[#7CC4FF]">
            Read our Data &amp; Security approach
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </Reveal>
        <Reveal delay={0.06}>
          <ul className="mt-12 grid border-t border-white/15 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {ITEMS.map(({ icon: Icon, title, desc }, i) => (
              <li
                key={title}
                className={`border-b border-white/10 py-8 sm:px-6 lg:border-b-0 lg:py-10 ${i % 2 === 0 ? "sm:pl-0" : "sm:border-l sm:border-white/10"} lg:border-l lg:border-white/10 lg:first:border-l-0 lg:first:pl-0`}
              >
                <Icon className="h-6 w-6 text-[#7CC4FF]" strokeWidth={1.6} aria-hidden />
                <h3 className="mt-6 font-display text-[20px] font-semibold text-white">{title}</h3>
                <p className="mt-2 max-w-[30ch] text-[15px] leading-[1.65] text-slate-300">{desc}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
