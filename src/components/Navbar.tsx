"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bus, ChevronDown, GraduationCap, Menu, Search, X } from "lucide-react";
import Logo from "./Logo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Why Maaptrix", href: "/why-maaptrix" },
  { label: "Products", href: "/products" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_LINKS = [
  {
    label: "School Transport",
    desc: "Live tracking, routes, attendance and safety.",
    href: "/products/school-transport",
    icon: Bus,
  },
  {
    label: "School Management",
    desc: "Lightweight administration for smaller schools.",
    href: "/products/school-management",
    icon: GraduationCap,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open && !searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, searchOpen]);

  // Close menus on route change (adjusting state during render, not in an effect)
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setSearchOpen(false);
    setProductsOpen(false);
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const raised = scrolled || open || searchOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        // While the mobile menu is open the header must not use backdrop-filter:
        // it would become the containing block for the fixed menu panel and collapse it.
        open
          ? "border-mx-line bg-white"
          : raised
            ? "border-mx-line bg-white/85 shadow-[0_10px_30px_-22px_rgba(11,19,36,0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "border-transparent bg-white"
      }`}
    >
      <nav aria-label="Main" className="page-container flex h-[76px] items-center justify-between gap-6">
        {/* Original logo file, unchanged; only its size and spacing are set here. */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mx-azure"
          aria-label="Maaptrix Home"
        >
          <Logo
            imageClassName="h-11 w-11 xl:h-12 xl:w-12"
            wordmarkClassName="font-display text-[1.5rem] font-extrabold tracking-[-0.035em] text-mx-ink xl:text-[1.65rem]"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 xl:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const cls = `relative inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[15.5px] font-medium tracking-[-0.005em] transition-colors duration-200 2xl:px-4 focus-visible:outline-2 focus-visible:outline-mx-azure ${
              active ? "bg-mx-mist text-mx-azure" : "text-mx-ink/80 hover:bg-mx-paper hover:text-mx-ink"
            }`;

            if (link.href !== "/products") {
              return (
                <li key={link.label}>
                  <Link href={link.href} className={cls} aria-current={active ? "page" : undefined}>
                    {link.label}
                  </Link>
                </li>
              );
            }
            return (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => setProductsOpen(true)}
                onMouseLeave={() => setProductsOpen(false)}
                onFocus={() => setProductsOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setProductsOpen(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setProductsOpen(false);
                }}
              >
                <Link
                  href={link.href}
                  className={cls}
                  aria-haspopup="true"
                  aria-expanded={productsOpen}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </Link>
                <AnimatePresence>
                  {productsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      className="absolute left-1/2 top-full z-50 w-[360px] -translate-x-1/2 pt-4"
                    >
                      <div className="rounded-[20px] border border-mx-line bg-white p-2 shadow-[var(--mx-shadow-lg)]">
                        {PRODUCT_LINKS.map(({ label, desc, href, icon: Icon }) => (
                          <Link
                            key={href}
                            href={href}
                            className={`flex items-start gap-3.5 rounded-[14px] p-3 transition-colors hover:bg-mx-paper focus-visible:bg-mx-paper focus-visible:outline-none ${
                              pathname === href ? "bg-mx-mist" : ""
                            }`}
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-mx-mist text-mx-azure">
                              <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} aria-hidden />
                            </span>
                            <span>
                              <span className="block text-[15px] font-semibold text-mx-ink">{label}</span>
                              <span className="mt-0.5 block text-[13.5px] leading-snug text-mx-muted">{desc}</span>
                            </span>
                          </Link>
                        ))}
                        <Link
                          href="/products"
                          className="mt-1 flex items-center justify-between rounded-[14px] border-t border-mx-line px-3.5 py-3 text-[13.5px] font-semibold text-mx-azure hover:bg-mx-paper"
                        >
                          View all products
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* Right: quick search + Request a Demo */}
        <div className="hidden items-center gap-2 xl:flex">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-mx-ink/80 transition-colors hover:bg-mx-paper hover:text-mx-ink focus-visible:outline-2 focus-visible:outline-mx-azure"
            aria-label="Search site"
            aria-expanded={searchOpen}
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
          </button>
          <Link href="/contact?type=demo" className="mx-btn mx-btn-ink mx-btn-sm">
            Request a Demo
            <ArrowRight aria-hidden />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-1 inline-flex h-11 w-11 items-center justify-center rounded-full border border-mx-line bg-white text-mx-ink transition-colors hover:bg-mx-paper xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>

      {/* Quick search drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="hidden border-t border-mx-line bg-white xl:block"
          >
            <div className="page-container flex items-center gap-3 py-3">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-mx-line bg-mx-paper px-4 py-2.5">
                <Search className="h-4 w-4 text-mx-muted" aria-hidden />
                <span className="sr-only">Search</span>
                <input
                  type="text"
                  placeholder="Search products, capabilities, or company information..."
                  className="w-full bg-transparent text-[14.5px] text-mx-ink placeholder:text-mx-muted focus:outline-hidden"
                  autoFocus
                />
              </label>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full px-3 py-2 text-[12px] font-semibold tracking-wide text-mx-muted hover:bg-mx-paper hover:text-mx-ink"
              >
                ESC
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-[76px] flex flex-col overflow-y-auto overscroll-contain border-t border-mx-line bg-white xl:hidden"
          >
            <ul className="page-container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                const cls = `flex w-full items-center justify-between rounded-[14px] px-4 py-3.5 text-left text-[17px] font-semibold ${
                  active ? "bg-mx-mist text-mx-azure" : "text-mx-ink hover:bg-mx-paper"
                }`;
                return (
                  <li key={link.label}>
                    {link.href !== "/products" ? (
                      <Link href={link.href} onClick={() => setOpen(false)} className={cls} aria-current={active ? "page" : undefined}>
                        {link.label}
                      </Link>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen((v) => !v)}
                          aria-expanded={mobileProductsOpen}
                          className={cls}
                        >
                          {link.label}
                          <ChevronDown
                            className={`h-5 w-5 transition-transform ${mobileProductsOpen ? "rotate-180" : ""}`}
                            aria-hidden
                          />
                        </button>
                        {mobileProductsOpen && (
                          <div className="ml-4 mt-1 grid gap-1 border-l border-mx-line pl-3">
                            <Link
                              href="/products"
                              onClick={() => setOpen(false)}
                              className="rounded-[12px] px-4 py-3 text-[15.5px] font-medium text-mx-body hover:bg-mx-paper"
                            >
                              All products
                            </Link>
                            {PRODUCT_LINKS.map(({ label, href, icon: Icon }) => (
                              <Link
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-[12px] px-4 py-3 text-[15.5px] font-medium hover:bg-mx-paper ${
                                  pathname === href ? "text-mx-azure" : "text-mx-body"
                                }`}
                              >
                                <Icon className="h-[18px] w-[18px] text-mx-azure" strokeWidth={1.75} aria-hidden />
                                {label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
            <div className="page-container mt-auto border-t border-mx-line pb-8 pt-5">
              <Link href="/contact?type=demo" onClick={() => setOpen(false)} className="mx-btn mx-btn-primary w-full">
                Request a Demo
                <ArrowRight aria-hidden />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
