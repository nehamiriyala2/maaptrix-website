import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { ClipReveal, ImageReveal } from "./motion/Motion";
import Photo from "./v2/Photo";

type Action = { href: string; label: string };

/**
 * Closing call-to-action used across inner pages (each page keeps its own copy).
 * Deep-navy panel paired with an approved photograph; matches the homepage CTA.
 * `above` is kept for backward compatibility and ignored.
 * `reveal` lets each page open the photo its own way (mask from below, sideways wipe);
 * without it the photo settles from a gentle zoom.
 */
export default function BlueCTA({
  id,
  eyebrow,
  title,
  text,
  primary,
  secondary,
  photo = { name: "students-uniform", alt: "Young students in school uniform in their classroom" },
  reveal,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  text: string;
  primary: Action;
  secondary?: Action;
  above?: string;
  photo?: { name: string; alt: string; position?: string };
  reveal?: "bottom" | "right";
}) {
  const image = (
    <Photo
      name={photo.name}
      alt={photo.alt}
      position={photo.position}
      aspect="aspect-[16/10] lg:aspect-auto"
      sizes="(min-width: 1024px) 560px, 100vw"
      className="lg:h-full"
    />
  );
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28" aria-labelledby={id}>
      <div className="page-container">
        <Reveal>
          <div className="ds-on-dark grid overflow-hidden rounded-[28px] bg-[#0B1B36] lg:grid-cols-[1.1fr_0.9fr]">
            <div className="order-2 px-7 py-12 sm:px-12 sm:py-16 lg:order-1 lg:px-16 lg:py-20">
              {eyebrow && <p className="ds-eyebrow">{eyebrow}</p>}
              <h2 id={id} className="ds-h2 mt-5 max-w-[18ch]">
                {title}
              </h2>
              <p className="ds-lead mt-5 max-w-[48ch]">{text}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={primary.href} className="ds-btn ds-btn-light ds-btn-lg">
                  {primary.label}
                  <ArrowRight aria-hidden />
                </Link>
                {secondary ? (
                  <Link href={secondary.href} className="ds-btn ds-btn-outline-light ds-btn-lg">
                    {secondary.label}
                  </Link>
                ) : (
                  <a href="tel:+919940636798" className="ds-btn ds-btn-outline-light ds-btn-lg">
                    <Phone aria-hidden />
                    +91 99406 36798
                  </a>
                )}
              </div>
            </div>
            {reveal ? (
              <ClipReveal from={reveal} radius={0} delay={0.15} className="order-1 lg:order-2 lg:h-full">
                {image}
              </ClipReveal>
            ) : (
              <ImageReveal className="order-1 lg:order-2 lg:h-full">{image}</ImageReveal>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
