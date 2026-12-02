"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { dropdownItem, dropdownPanel } from "@/components/motion/variants";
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

// Full horizontal navigation from 1024px (Tailwind `lg`); hamburger drawer below that.
// Keep in sync with the `lg:` classes in this file.
const DESKTOP_QUERY = "(min-width: 1024px)";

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

  // The drawer exists only below the desktop breakpoint. If the viewport grows into desktop
  // (window resize, zoom, rotation) while it is open, close it so the open state (and the body
  // scroll lock) can never leak into the desktop layout or reappear when shrinking again.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (mq.matches) {
        setOpen(false);
        setMobileProductsOpen(false);
      } else {
        setSearchOpen(false);
        setProductsOpen(false);
      }
    };
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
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
    setMobileProductsOpen(false);
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const raised = scrolled || open || searchOpen;

  return (
    // The header is a transparent 76px band holding a floating glass capsule. Only the capsule
    // uses backdrop-filter; the fixed mobile menu is its sibling, so it is not trapped inside it.
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="page-container pt-2.5">
      <nav
        aria-label="Main"
        className={`pointer-events-auto flex h-[60px] items-center justify-between gap-3 rounded-full border pl-4 pr-2 transition-[background-color,box-shadow,border-color] duration-500 ease-[var(--nx-ease)] sm:pl-5 xl:gap-6 ${
          open
            ? "border-nx-line bg-white"
            : raised
              ? "border-nx-line/80 bg-white/92 shadow-[0_18px_40px_-24px_rgba(10,23,48,0.35)] backdrop-blur-xl backdrop-saturate-150"
              : "border-white bg-white/85 shadow-[0_8px_24px_-20px_rgba(10,23,48,0.3)] backdrop-blur-xl backdrop-saturate-150"
        }`}
      >
        {/* Original logo file, unchanged; only its size and spacing are set here. */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nx-blue"
          aria-label="Maaptrix Home"
        >
          <Logo
            imageClassName="h-11 w-11 lg:h-10 lg:w-10 xl:h-12 xl:w-12"
            wordmarkClassName="nx-font text-[1.5rem] font-extrabold tracking-[-0.04em] text-nx-ink lg:text-[1.35rem] xl:text-[1.65rem]"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            const cls = `relative isolate inline-flex h-10 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-[14.5px] font-medium tracking-[-0.005em] transition-colors duration-200 xl:px-3.5 xl:text-[15.5px] 2xl:px-4 focus-visible:outline-2 focus-visible:outline-nx-blue ${
              active ? "font-semibold text-nx-blue" : "text-nx-ink/75 hover:bg-nx-canvas hover:text-nx-ink"
            }`;
            // Active pill slides between links when the route changes.
            const indicator = active ? (
              <motion.span
                layoutId="nav-active-pill"
                className="absolute inset-0 -z-10 rounded-full bg-nx-tint ring-1 ring-[#d8e5fa]"
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
                aria-hidden
              />
            ) : null;

            if (link.href !== "/products") {
              return (
                <li key={link.label}>
                  <Link href={link.href} className={cls} aria-current={active ? "page" : undefined}>
                    {indicator}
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
                  {indicator}
                  {link.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${productsOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </Link>
                <AnimatePresence>
                  {productsOpen && (
                    // Outer box keeps its centring classes; the panel and its rows carry the motion
                    // (panel scales from the top, rows follow with a short stagger; exit is quicker).
                    <motion.div
                      initial="hidden"
                      animate="show"
                      exit="hidden"
                      className="absolute left-1/2 top-full z-50 w-[360px] -translate-x-1/2 pt-5"
                    >
                      <motion.div
                        variants={dropdownPanel}
                        style={{ transformOrigin: "top center" }}
                        className="rounded-[22px] border border-nx-line bg-white/95 p-2 shadow-[var(--nx-shadow-lg)] backdrop-blur-xl"
                      >
                        {PRODUCT_LINKS.map(({ label, desc, href, icon: Icon }) => (
                          <motion.div key={href} variants={dropdownItem}>
                          <Link
                            href={href}
                            className={`flex items-start gap-3.5 rounded-[14px] p-3 transition-colors hover:bg-nx-canvas focus-visible:bg-nx-canvas focus-visible:outline-none ${
                              pathname === href ? "bg-nx-tint" : ""
                            }`}
                          >
                            <span className="nx-icon-tile h-10 w-10 rounded-[11px]">
                              <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} aria-hidden />
                            </span>
                            <span>
                              <span className="block text-[15px] font-semibold text-nx-ink">{label}</span>
                              <span className="mt-0.5 block text-[13.5px] leading-snug text-nx-muted">{desc}</span>
                            </span>
                          </Link>
                          </motion.div>
                        ))}
                        <motion.div variants={dropdownItem}>
                        <Link
                          href="/products"
                          className="mt-1 flex items-center justify-between rounded-[14px] border-t border-nx-line px-3.5 py-3 text-[13.5px] font-semibold text-nx-blue hover:bg-nx-canvas"
                        >
                          View all products
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* Right: quick search + Request a Demo */}
        <div className="hidden shrink-0 items-center gap-1 lg:flex xl:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-nx-ink/80 transition-colors hover:bg-nx-canvas hover:text-nx-ink focus-visible:outline-2 focus-visible:outline-nx-blue"
            aria-label="Search site"
            aria-expanded={searchOpen}
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
          </button>
          <Link href="/contact?type=demo" className="nx-btn nx-btn-primary nx-btn-sm">
            Request a Demo
            <ArrowRight className="hidden xl:inline" aria-hidden />
          </Link>
        </div>

        {/* Tablet: keep the primary CTA visible beside the menu button */}
        <div className="ml-auto hidden items-center md:flex lg:hidden">
          <Link href="/contact?type=demo" className="nx-btn nx-btn-primary nx-btn-sm">
            Request a Demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-nx-line bg-white text-nx-ink transition-colors hover:bg-nx-canvas lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </nav>
      </div>

      {/* Quick search drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="page-container pointer-events-auto mt-2 hidden lg:block"
          >
            <div className="flex items-center gap-3 rounded-[24px] border border-nx-line bg-white/95 p-2.5 shadow-[var(--nx-shadow-md)] backdrop-blur-xl">
              <label className="flex flex-1 items-center gap-3 rounded-full border border-nx-line bg-nx-canvas px-4 py-2.5">
                <Search className="h-4 w-4 text-nx-muted" aria-hidden />
                <span className="sr-only">Search</span>
                <input
                  type="text"
                  placeholder="Search products, capabilities, or company information..."
                  className="w-full bg-transparent text-[14.5px] text-nx-ink placeholder:text-nx-muted focus:outline-hidden"
                  autoFocus
                />
              </label>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-full px-3 py-2 text-[12px] font-semibold tracking-wide text-nx-muted hover:bg-nx-canvas hover:text-nx-ink"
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
            className="pointer-events-auto fixed inset-x-0 bottom-0 top-[76px] flex flex-col overflow-y-auto overscroll-contain border-t border-nx-line bg-white lg:hidden"
          >
            <ul className="page-container flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                const cls = `flex w-full items-center justify-between rounded-[14px] px-4 py-3.5 text-left text-[17px] font-semibold ${
                  active ? "bg-nx-tint text-nx-blue" : "text-nx-ink hover:bg-nx-canvas"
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
                          <div className="ml-4 mt-1 grid gap-1 border-l border-nx-line pl-3">
                            <Link
                              href="/products"
                              onClick={() => setOpen(false)}
                              className="rounded-[12px] px-4 py-3 text-[15.5px] font-medium text-nx-body hover:bg-nx-canvas"
                            >
                              All products
                            </Link>
                            {PRODUCT_LINKS.map(({ label, href, icon: Icon }) => (
                              <Link
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-[12px] px-4 py-3 text-[15.5px] font-medium hover:bg-nx-canvas ${
                                  pathname === href ? "text-nx-blue" : "text-nx-body"
                                }`}
                              >
                                <Icon className="h-[18px] w-[18px] text-nx-blue" strokeWidth={1.75} aria-hidden />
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
            <div className="page-container mt-auto border-t border-nx-line pb-8 pt-5">
              <Link href="/contact?type=demo" onClick={() => setOpen(false)} className="nx-btn nx-btn-primary w-full">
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
