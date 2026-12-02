import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";
import Photo from "./Photo";

export default function FinalCta() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28" aria-labelledby="final-cta-heading">
      <div className="page-container">
        <Reveal>
          <div className="ds-on-dark grid overflow-hidden rounded-[28px] bg-[#0B1B36] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="order-2 px-7 py-12 sm:px-12 sm:py-16 lg:order-1 lg:px-16 lg:py-20">
              <p className="ds-eyebrow">Get Started</p>
              <h2 id="final-cta-heading" className="ds-h2 mt-5 max-w-[18ch]">
                Ready to Simplify Your School Operations?
              </h2>
              <p className="ds-lead mt-5 max-w-[50ch]">
                Discover how Maaptrix can help your institution manage transportation and everyday school operations more
                effectively.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact?type=demo" className="ds-btn ds-btn-light ds-btn-lg">
                  Request a Demo
                  <ArrowRight aria-hidden />
                </Link>
                <Link href="/contact" className="ds-btn ds-btn-outline-light ds-btn-lg">
                  Contact Our Team
                </Link>
              </div>
              <p className="mt-8 text-[14.5px] text-slate-300">
                Or call us at{" "}
                <a href={CONTACT_PHONE_HREF} className="font-semibold text-white underline-offset-4 hover:underline">
                  {CONTACT_PHONE}
                </a>
              </p>
            </div>
            <Photo
              name="students-uniform"
              alt="Young students in school uniform in their classroom"
              aspect="aspect-[16/10] lg:aspect-auto"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="order-1 lg:order-2 lg:h-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
