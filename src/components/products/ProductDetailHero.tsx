import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import PageHeader from "@/components/v2/PageHeader";
import type { PageTone } from "@/components/motion/presets";

interface ProductDetailHeroProps {
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  pills: string[];
  /** Approved photo from /public/photos. */
  photo?: { name: string; alt: string; position?: string };
  /** id of the section the secondary CTA scrolls to */
  detailsId: string;
  /** The page's motion personality (transport: "dynamic", management: "dashboard"). */
  tone?: PageTone;
}

export default function ProductDetailHero({ eyebrow, title, titleAccent, description, pills, photo, detailsId, tone }: ProductDetailHeroProps) {
  return (
    <PageHeader
      tone={tone}
      eyebrow={eyebrow}
      crumbs={[{ label: "Products", href: "/products" }, { label: `${title} ${titleAccent}` }]}
      title={
        <>
          {title} <span className="text-[#1683F7]">{titleAccent}</span>
        </>
      }
      lead={description}
      actions={
        <>
          <Link href="/contact?type=demo" className="ds-btn ds-btn-primary ds-btn-lg">
            Request a Demo
            <ArrowRight aria-hidden />
          </Link>
          <a href={`#${detailsId}`} className="ds-btn ds-btn-secondary ds-btn-lg">
            See How It Works
            <ArrowDown aria-hidden />
          </a>
        </>
      }
      photo={photo ? { ...photo, aspect: "aspect-[4/3] lg:aspect-[4/5]" } : undefined}
    >
      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Key capabilities">
        {pills.map((p) => (
          <li key={p} className="rounded-full border border-[#BFE3FF] bg-white px-3.5 py-1.5 text-[13.5px] font-medium text-[#0757C9]">
            {p}
          </li>
        ))}
      </ul>
    </PageHeader>
  );
}
