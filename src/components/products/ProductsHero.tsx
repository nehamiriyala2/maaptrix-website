"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import PageHeader from "@/components/v2/PageHeader";

export default function ProductsHero() {
  const scrollToProducts = () => {
    const el = document.getElementById("overview");
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
  };

  return (
    <PageHeader
      tone="showcase"
      eyebrow="Maaptrix Products"
      crumbs={[{ label: "Products" }]}
      title={
        <>
          Software Built Around <span className="text-[#1683F7]">Real Operational Needs.</span>
        </>
      }
      lead="Maaptrix develops focused digital products designed to help organizations manage everyday operations with greater visibility, simplicity and reliability."
      actions={
        <>
          <Link href="/contact?type=demo" className="ds-btn ds-btn-primary ds-btn-lg">
            Request a Demo
            <ArrowRight aria-hidden />
          </Link>
          <button type="button" onClick={scrollToProducts} className="ds-btn ds-btn-secondary ds-btn-lg">
            Explore Products
            <ArrowDown aria-hidden />
          </button>
        </>
      }
      photo={{ name: "smart-classroom", alt: "Students in uniform at their desks in a modern school classroom" }}
    />
  );
}
