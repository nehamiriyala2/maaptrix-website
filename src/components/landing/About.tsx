import Link from "next/link";
import { ArrowRight, Boxes, HeartHandshake, Sprout } from "lucide-react";
import Photo from "@/components/v2/Photo";
import Logo from "@/components/Logo";
import RevealLines from "@/components/text/RevealLines";
import BlurFadeText from "@/components/text/BlurFadeText";
import { ImageReveal, Rise, Stagger, StaggerItem } from "./motion";

const PRINCIPLES = [
  { icon: HeartHandshake, title: "People First", desc: "Built for the students, parents and staff who use it." },
  { icon: Boxes, title: "Product Focused", desc: "We build, own and manage our own products." },
  { icon: Sprout, title: "Long-Term Thinking", desc: "Products that keep improving as needs grow." },
];

export default function About() {
  return (
    <section className="relative overflow-clip bg-nx-canvas py-24 sm:py-28 lg:py-36" aria-labelledby="home-about-heading">
      <div className="page-container">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Collage */}
          <div className="relative pb-16 pr-10 sm:pb-20 sm:pr-24 lg:col-span-6 lg:pr-20">
            <ImageReveal className="rounded-[32px] shadow-[var(--nx-shadow-md)]">
              <Photo
                name="classroom-teacher"
                alt="A teacher with a class of students in uniform working at their desks"
                aspect="aspect-[4/3]"
                sizes="(min-width: 1024px) 640px, 100vw"
                position="object-[40%_50%]"
              />
            </ImageReveal>
            <Rise delay={0.25} className="absolute bottom-0 right-0 w-[52%] sm:w-[46%]">
              <div className="overflow-hidden rounded-[26px] border-[6px] border-nx-canvas shadow-[var(--nx-shadow-lg)]">
                <Photo
                  name="student-chalkboard"
                  alt="A student in school uniform writing on a classroom chalkboard"
                  aspect="aspect-[4/5]"
                  sizes="320px"
                  position="object-[72%_40%]"
                />
              </div>
            </Rise>
            <Rise delay={0.4} className="absolute -top-6 left-6 sm:left-10">
              <div className="nx-glass nx-float flex items-center gap-3 rounded-full py-2 pl-2 pr-5">
                <span className="rounded-full bg-white p-1 shadow-[var(--nx-shadow-sm)]">
                  <Logo showWordmark={false} imageClassName="h-8 w-8" />
                </span>
                <span className="text-[13.5px] font-semibold text-nx-ink">Maaptrix Private Limited</span>
              </div>
            </Rise>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6">
            <Rise y={10}>
              <p className="nx-eyebrow">About Maaptrix</p>
            </Rise>
            <RevealLines delay={0.12} id="home-about-heading" className="nx-h2 mt-6">
              Practical Technology for <span className="nx-grad">Real-World Needs</span>
            </RevealLines>
            <BlurFadeText
              delay={0.35}
              className="nx-font mt-8 text-[20px] font-medium leading-[1.55] tracking-[-0.015em] text-nx-ink sm:text-[23px]"
            >
              Maaptrix Private Limited is an Indian technology company building practical digital products that simplify
              everyday operations. We focus on intuitive experiences, dependable technology and solutions designed around
              real-world needs.
            </BlurFadeText>
            <Rise delay={0.3}>
              <p className="nx-lead mt-6">Our products are built for long-term use and continuously evolve as customer needs change.</p>
              <Link href="/about" className="nx-link mt-7">
                Learn More About Us
                <ArrowRight aria-hidden />
              </Link>
            </Rise>
          </div>
        </div>

        {/* Principles */}
        <Stagger as="ul" className="mt-20 grid gap-4 md:grid-cols-3 lg:mt-24 lg:gap-5">
          {PRINCIPLES.map(({ icon: Icon, title, desc }, i) => (
            <StaggerItem
              as="li"
              hoverLift
              key={title}
              className="group relative overflow-hidden rounded-[24px] border border-nx-line bg-white p-7 transition-shadow duration-500 ease-[var(--nx-ease)] hover:shadow-[var(--nx-shadow-md)] sm:p-8"
            >
              <span
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[linear-gradient(90deg,var(--nx-blue),var(--nx-electric))] transition-transform duration-500 ease-[var(--nx-ease)] group-hover:scale-x-100"
                aria-hidden
              />
              <span className="flex items-center justify-between">
                <span className="nx-icon-tile h-12 w-12">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="nx-num text-[14px] text-nx-muted">0{i + 1}</span>
              </span>
              <p className="nx-h4 mt-8">{title}</p>
              <p className="nx-text mt-2">{desc}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
