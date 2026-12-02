import type { Metadata } from "next";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CalendarDays, ChevronRight, FileText } from "lucide-react";
import Reveal from "@/components/Reveal";
import ReadingProgress from "./ReadingProgress";
import LegalToc from "./LegalToc";
import type { LegalBlock, LegalDocument } from "./legalContent";

/**
 * Keeps the draft legal pages out of search results while the policy text is
 * under business/legal review. Remove from each legal page's metadata once the
 * client has approved the final wording and effective date.
 */
export const LEGAL_DRAFT_ROBOTS: Metadata["robots"] = { index: false, follow: true };

/** Email addresses and international phone numbers (e.g. +91 99406 36798). */
const CONTACT = /([\w.+-]+@[\w-]+\.[\w.]+|\+\d[\d ]{8,}\d)/g;
const BODY = "text-[16px] leading-[1.8] text-[#334155] sm:text-[17px]";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Renders text with any email addresses / phone numbers turned into mailto / tel links. */
function withEmailLinks(text: string): ReactNode {
  return text.split(CONTACT).map((part, i) =>
    i % 2 === 1 ? (
      <a
        key={i}
        href={part.includes("@") ? `mailto:${part}` : `tel:${part.replace(/ /g, "")}`}
        className="rounded-sm font-semibold text-[#0757C9] underline decoration-[#0757C9]/30 underline-offset-[3px] transition-colors hover:text-[#10233F] hover:decoration-[#10233F]"
      >
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/*
 * Every element carrying policy text has data-legal, so content checks can
 * compare the rendered page with the source document.
 */
function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return (
      <p data-legal className={`mt-4 first:mt-0 ${BODY}`}>
        {withEmailLinks(block)}
      </p>
    );
  }
  if ("list" in block) {
    return (
      <ul className={`mt-4 space-y-2.5 first:mt-0 ${BODY}`}>
        {block.list.map((item) => (
          <li data-legal key={item} className="relative pl-6">
            <span className="absolute left-1 top-[0.72em] h-1.5 w-1.5 rounded-full bg-[#1683F7]" aria-hidden />
            {withEmailLinks(item)}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p data-legal className="mt-5 rounded-2xl border border-[#DDF1FF] bg-[#F7FAFE] px-5 py-4 text-[16px] leading-[1.8] text-[#10233F] first:mt-0 sm:text-[17px]">
      {block.lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && <br />}
          {withEmailLinks(line)}
        </Fragment>
      ))}
    </p>
  );
}

/** Section heading; a leading "1." style number is tinted but kept as text. */
function SectionHeading({ heading, id }: { heading: string; id: string }) {
  const numbered = heading.match(/^(\d+\.)\s+(.*)$/);
  return (
    <h2 id={id} data-legal className="scroll-mt-28 font-display text-[22px] font-semibold leading-snug tracking-[-0.015em] text-[#10233F] sm:text-[26px]">
      {numbered ? (
        <>
          <span className="text-[#0757C9]">{numbered[1]}</span> {numbered[2]}
        </>
      ) : (
        heading
      )}
    </h2>
  );
}

/*
 * Shared layout for the legal pages linked from the footer. The policy text
 * itself lives in legalContent.ts (verbatim client draft).
 */
export default function LegalPage({ eyebrow, document }: { eyebrow: string; document: LegalDocument }) {
  const toc = document.sections.map((s) => ({ id: slug(s.heading), label: s.heading }));

  return (
    <>
      <section className="border-b border-[#DDF1FF] bg-[linear-gradient(180deg,#F7FAFE_0%,#FFFFFF_100%)]">
        <div className="page-container py-14 sm:py-16 lg:py-20">
          <Reveal y={0} duration={0.6} className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-[#5B6B80]">
                <li>
                  <Link href="/" className="rounded-sm hover:text-[#0757C9]">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  <span aria-current="page" className="font-medium text-[#10233F]">
                    {document.title}
                  </span>
                </li>
              </ol>
            </nav>
            <p className="ds-eyebrow">{eyebrow}</p>
            <h1 data-legal className="ds-h1 mt-6">
              {document.title}
            </h1>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {document.lastUpdated && (
                <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#DDF1FF] bg-white px-4 py-2 text-[14px] font-medium text-[#10233F]">
                  <CalendarDays className="h-4 w-4 text-[#0757C9]" strokeWidth={1.75} aria-hidden />
                  <span data-legal>{document.lastUpdated}</span>
                </span>
              )}
            </div>
            <aside
              aria-label="Document status"
              className="mt-5 flex items-start gap-3 rounded-2xl border border-[#F5D9A0] bg-[#FFFBF0] px-5 py-4"
            >
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" strokeWidth={1.75} aria-hidden />
              <p className="text-[14.5px] leading-[1.6] text-[#5C3D00]">
                <strong className="font-semibold">Draft under review.</strong> This {document.title} is a draft that is
                currently being reviewed by Maaptrix Private Limited and may change before it is finalised.
              </p>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7FAFE] py-12 sm:py-16 lg:py-20">
        <div className="page-container">
          <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[280px_minmax(0,1fr)]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <LegalToc items={toc} />
            </div>

            <ReadingProgress>
            <article className="rounded-[28px] border border-[#DDF1FF] bg-white px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
              <div className="max-w-[72ch]">
                {document.intro.length > 0 && (
                  <div className="mb-2">
                    {document.intro.map((block, i) => (
                      <Block key={i} block={block} />
                    ))}
                  </div>
                )}

                {document.sections.map((section, i) => (
                  <section
                    key={section.heading}
                    className={i === 0 && document.intro.length === 0 ? "" : "mt-10 border-t border-[#DDF1FF] pt-10"}
                  >
                    <SectionHeading heading={section.heading} id={toc[i].id} />
                    <div className="mt-4">
                      {section.blocks.map((block, j) => (
                        <Block key={j} block={block} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </article>
            </ReadingProgress>
          </div>
        </div>
      </section>
    </>
  );
}
