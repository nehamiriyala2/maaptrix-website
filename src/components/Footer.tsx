"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";
import Logo from "./Logo";
import RevealLines from "./text/RevealLines";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Why Maaptrix", href: "/why-maaptrix" },
  { label: "Products", href: "/products" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_LINKS = [
  { label: "School Transport Management", href: "/products/school-transport" },
  { label: "Small School Management Module", href: "/products/school-management" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Data & Security", href: "/data-security" },
];

const HEAD = "text-[12px] font-semibold uppercase tracking-[0.16em] text-white/45";
const LINK =
  "inline-flex min-h-10 items-center rounded-sm text-[15px] text-white/75 transition-colors duration-200 hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mx-sky lg:min-h-9";

export default function Footer() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact" || pathname === "/contact/";

  return (
    <footer className="relative overflow-hidden bg-mx-ink text-white">
      <div className="pointer-events-none absolute inset-0 mx-grid-bg-dark [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" aria-hidden />

      <div className="page-container relative pb-10 pt-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mx-sky"
              aria-label="Maaptrix Home"
            >
              {/* The original logo file has a white background, so it sits on a clean white tile. */}
              <span className="rounded-[12px] bg-white p-1.5">
                <Logo showWordmark={false} imageClassName="h-9 w-9" />
              </span>
              <span className="font-display text-[24px] font-extrabold tracking-[-0.035em]">Maaptrix</span>
            </Link>
            <p className="mt-6 max-w-[380px] text-[15px] leading-[1.75] text-white/70">
              Maaptrix builds and operates focused software products for real-world operations, delivered through
              dependable subscription-based models.
            </p>
            <RevealLines
              as="p"
              stagger={0.05}
              className="mt-6 max-w-[380px] border-l-2 border-mx-sky pl-4 font-display text-[15.5px] font-semibold leading-snug text-white"
            >
              Building Practical Digital Products for Everyday Operations.
            </RevealLines>
          </div>

          <nav aria-labelledby="footer-company" className="lg:col-span-2">
            <p id="footer-company" className={HEAD}>
              Company
            </p>
            <ul className="mt-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <nav aria-labelledby="footer-products">
              <p id="footer-products" className={HEAD}>
                Products
              </p>
              <ul className="mt-4">
                {PRODUCT_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={LINK}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="footer-legal" className="mt-10">
              <p id="footer-legal" className={HEAD}>
                Legal
              </p>
              <ul className="mt-4">
                {LEGAL_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={LINK}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <div className="rounded-[20px] border border-white/10 bg-white/[0.04] p-6">
              <p className={HEAD}>Get in Touch</p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                Ready to modernize and simplify your school operations?
              </p>
              <a href={CONTACT_PHONE_HREF} className={`${LINK} mt-3 gap-3 font-semibold text-white`}>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                  <Phone className="h-4 w-4 text-mx-sky" strokeWidth={1.75} aria-hidden />
                </span>
                {CONTACT_PHONE}
              </a>
              {!isContactPage && (
                <Link href="/contact?type=demo" className="mx-btn mx-btn-light mt-5 w-full">
                  Request a Demo
                  <ArrowRight aria-hidden />
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-[13.5px] text-white/55">&copy; 2026 Maaptrix Private Limited. All rights reserved.</p>
          <p className="text-[13.5px] text-white/55">Software products designed and built for real-world operations.</p>
        </div>
      </div>
    </footer>
  );
}
