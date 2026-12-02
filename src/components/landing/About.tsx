import Link from "next/link";
import { ArrowRight, Boxes, HeartHandshake, Sprout } from "lucide-react";
import Reveal from "@/components/Reveal";
import Photo from "@/components/v2/Photo";

const PRINCIPLES = [
  { icon: HeartHandshake, title: "People First", desc: "Built for the students, parents and staff who use it." },
  { icon: Boxes, title: "Product Focused", desc: "We build, own and manage our own products." },
  { icon: Sprout, title: "Long-Term Thinking", desc: "Products that keep improving as needs grow." },
];

export default function About() {
  return (
    <section className="bg-mx-paper py-24 sm:py-28 lg:py-36" aria-labelledby="home-about-heading">
      <div className="page-container">
        <Reveal className="mx-auto max-w-[900px] text-center">
          <p className="mx-eyebrow">About Maaptrix</p>
          <h2 id="home-about-heading" className="mx-h2 mt-6">
            Practical Technology for <span className="mx-em">Real-World Needs</span>
          </h2>
        </Reveal>

        <Reveal delay={0.06} className="mt-14 lg:mt-20">
          <Photo
            name="student-chalkboard"
            alt="A student in school uniform writing on a classroom chalkboard"
            aspect="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
            sizes="(min-width: 1024px) 1300px, 100vw"
            position="object-[70%_40%]"
            className="rounded-[28px]"
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="mx-serif text-[21px] leading-[1.5] tracking-[-0.01em] text-mx-ink sm:text-[28px]">
              Maaptrix Private Limited is an Indian technology company building practical digital products that simplify
              everyday operations. We focus on intuitive experiences, dependable technology and solutions designed around
              real-world needs.
            </p>
            <p className="mx-lead mt-6">Our products are built for long-term use and continuously evolve as customer needs change.</p>
            <Link href="/about" className="mx-link mt-6">
              Learn More About Us
              <ArrowRight aria-hidden />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
            <ul className="border-t border-mx-ink">
              {PRINCIPLES.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-5 border-b border-mx-line py-7">
                  <Icon className="mt-1 h-[22px] w-[22px] shrink-0 text-mx-azure" strokeWidth={1.6} aria-hidden />
                  <div>
                    <p className="mx-h4">{title}</p>
                    <p className="mt-1.5 text-[16px] leading-[1.6] text-mx-body">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
