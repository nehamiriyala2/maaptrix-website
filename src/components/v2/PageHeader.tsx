import type { ReactNode } from "react";
import { HeroGroup, HeroItem, HeroMedia } from "@/components/motion/Motion";
import type { PageTone } from "@/components/motion/presets";
import RevealLines from "@/components/text/RevealLines";
import Photo from "./Photo";

/**
 * Shared inner-page header: overline, H1, lead, actions, optional visual.
 * `tone` sets the page's own entrance (see motion/presets.ts), so pages that share this
 * layout do not share one animation. The "story" tone reveals the title word by word.
 */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  actions,
  photo,
  visual,
  children,
  tone = "minimal",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  photo?: { name: string; alt: string; aspect?: string; position?: string };
  visual?: ReactNode;
  children?: ReactNode;
  tone?: PageTone;
}) {
  const media =
    visual ??
    (photo ? (
      <Photo
        name={photo.name}
        alt={photo.alt}
        aspect={photo.aspect ?? "aspect-[4/3] lg:aspect-[4/5]"}
        position={photo.position}
        priority
        sizes="(min-width: 1024px) 560px, 100vw"
        className="rounded-[24px]"
      />
    ) : null);

  return (
    <section className="relative overflow-hidden border-b border-[#DDF1FF] bg-[linear-gradient(180deg,#F7FAFE_0%,#FFFFFF_100%)]">
      <div className="page-container pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-24 lg:pt-16">
        <div className={media ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-16" : "max-w-3xl"}>
          <HeroGroup tone={tone} className={media ? "lg:col-span-7" : ""}>
            <HeroItem as="p" className="ds-eyebrow">{eyebrow}</HeroItem>
            {tone === "story" ? (
              <RevealLines as="h1" trigger="load" delay={0.35} stagger={0.08} duration={0.9} className="ds-h1 mt-6 max-w-[17ch]">
                {title}
              </RevealLines>
            ) : (
              <HeroItem>
                <h1 className="ds-h1 mt-6 max-w-[17ch]">{title}</h1>
              </HeroItem>
            )}
            {lead && <HeroItem className="ds-lead mt-6 max-w-[58ch]">{lead}</HeroItem>}
            {actions && <HeroItem className="mt-9 flex flex-col gap-3 sm:flex-row">{actions}</HeroItem>}
            {children && <HeroItem>{children}</HeroItem>}
          </HeroGroup>
          {media && (
            <HeroMedia tone={tone} className="min-w-0 lg:col-span-5">
              {media}
            </HeroMedia>
          )}
        </div>
      </div>
    </section>
  );
}
