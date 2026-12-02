import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Photo from "./Photo";

type Crumb = { label: string; href?: string };

/** Shared inner-page header: breadcrumb, overline, H1, lead, actions, optional visual. */
export default function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs = [],
  actions,
  photo,
  visual,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
  photo?: { name: string; alt: string; aspect?: string; position?: string };
  visual?: ReactNode;
  children?: ReactNode;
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
      <div className="page-container py-14 sm:py-16 lg:py-24">
        <div className={media ? "grid items-center gap-12 lg:grid-cols-12 lg:gap-16" : "max-w-3xl"}>
          <Reveal className={media ? "lg:col-span-7" : ""}>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#5B6B80]">
                <li>
                  <Link href="/" className="rounded-sm hover:text-[#0757C9]">
                    Home
                  </Link>
                </li>
                {crumbs.map((c) => (
                  <li key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    {c.href ? (
                      <Link href={c.href} className="rounded-sm hover:text-[#0757C9]">
                        {c.label}
                      </Link>
                    ) : (
                      <span aria-current="page" className="font-medium text-[#10233F]">
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="ds-eyebrow">{eyebrow}</p>
            <h1 className="ds-h1 mt-6 max-w-[17ch]">{title}</h1>
            {lead && <div className="ds-lead mt-6 max-w-[58ch]">{lead}</div>}
            {actions && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{actions}</div>}
            {children}
          </Reveal>
          {media && (
            <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
              {media}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
