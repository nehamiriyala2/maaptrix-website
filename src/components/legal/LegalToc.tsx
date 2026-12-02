"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

type TocItem = { id: string; label: string };

/** Sticky table of contents with scroll-spy (desktop) and a collapsible list (mobile). */
export default function LegalToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-110px 0px -60% 0px", threshold: 0 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items]);

  const list = (onPick?: () => void) => (
    <ol className="space-y-0.5 border-l-2 border-[#DDF1FF]">
      {items.map(({ id, label }) => {
        const on = id === active;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={onPick}
              aria-current={on ? "true" : undefined}
              className={`-ml-[2px] block border-l-2 py-2 pl-4 pr-2 text-[14px] leading-snug transition-colors duration-200 ${
                on ? "border-[#0757C9] font-semibold text-[#10233F]" : "border-transparent text-[#475569] hover:border-[#BFE3FF] hover:text-[#10233F]"
              }`}
            >
              {label}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Mobile / tablet */}
      <details className="group rounded-[18px] border border-[#DDF1FF] bg-white lg:hidden">
        <summary className="flex min-h-12 list-none items-center justify-between gap-3 px-5 py-3 text-[15px] font-semibold text-[#10233F] [&::-webkit-details-marker]:hidden">
          On this page
          <ChevronDown className="h-4 w-4 text-[#5B6B80] transition-transform duration-300 group-open:rotate-180" aria-hidden />
        </summary>
        <nav aria-label="On this page" className="px-5 pb-4">
          {list()}
        </nav>
      </details>

      {/* Desktop */}
      <nav aria-label="On this page" className="hidden lg:block">
        <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6B80]">On this page</p>
        {list()}
      </nav>
    </>
  );
}
