import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import RevealLines from "@/components/text/RevealLines";
import BlurFadeText from "@/components/text/BlurFadeText";
import { Magnetic } from "@/components/motion/Motion";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-mx-line bg-mx-paper py-28 sm:py-32 lg:py-40" aria-labelledby="final-cta-heading">
      <div
        className="pointer-events-none absolute inset-0 mx-grid-bg [mask-image:radial-gradient(ellipse_55%_60%_at_50%_50%,#000_5%,transparent_75%)]"
        aria-hidden
      />
      <div className="page-container relative text-center">
        <Reveal y={10}>
          <p className="mx-eyebrow">Get Started with Maaptrix</p>
        </Reveal>
        <RevealLines
          delay={0.12}
          id="final-cta-heading"
          className="mx-display mx-auto mt-7 max-w-[18ch] text-[clamp(2.5rem,1.5rem+3.6vw,4.75rem)]"
        >
          Ready to Simplify Your <span className="mx-em">School Operations?</span>
        </RevealLines>
        <BlurFadeText delay={0.4} className="mx-lead mx-auto mt-7 max-w-[580px]">
          Discover how Maaptrix can help make school transportation safer and everyday school operations simpler.
        </BlurFadeText>
        <Reveal delay={0.55} className="mt-11">
          <Magnetic>
            <Link href="/contact?type=demo" className="mx-btn mx-btn-ink">
              Request a Free Demo
              <ArrowRight aria-hidden />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
