import { Check, CircleAlert, Lightbulb } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/v2/SectionTitle";

interface Block {
  title: string;
  text: string;
  points: string[];
}

interface ProductStoryProps {
  id: string;
  problem: Block;
  solution: Block;
  workflow: { title: string; desc: string }[];
}

/** Problem → Solution → How it works, shared by the product detail pages. */
export default function ProductStory({ id, problem, solution, workflow }: ProductStoryProps) {
  return (
    <>
      <section id={id} className="scroll-mt-24 bg-white py-20 sm:py-24 lg:py-28" aria-label="Problem and solution">
        <div className="page-container">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full rounded-[28px] border border-[#DDF1FF] bg-white p-8 sm:p-10">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#475569]">
                <CircleAlert className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                The Problem
              </p>
              <h2 className="mt-5 font-display text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#10233F] sm:text-[30px]">{problem.title}</h2>
              <p className="mt-4 text-[16.5px] leading-[1.7] text-[#475569]">{problem.text}</p>
              <ul className="mt-6 space-y-3">
                {problem.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15.5px] leading-[1.6] text-[#475569]">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B6B80]" aria-hidden />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="ds-on-dark h-full rounded-[28px] bg-[#0B1B36] p-8 sm:p-10">
              <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
                <Lightbulb className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                The Solution
              </p>
              <h2 className="mt-5 font-display text-[26px] font-semibold leading-[1.2] tracking-[-0.02em] text-white sm:text-[30px]">{solution.title}</h2>
              <p className="mt-4 text-[16.5px] leading-[1.7] text-slate-300">{solution.text}</p>
              <ul className="mt-6 space-y-3">
                {solution.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15.5px] font-medium leading-[1.6] text-white">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1683F7]/20 text-[#38BDF8]">
                      <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-[#DDF1FF] bg-[#F7FAFE] py-20 sm:py-24 lg:py-28" aria-labelledby={`${id}-workflow`}>
        <div className="page-container">
          <Reveal>
            <SectionTitle
              eyebrow="How It Works"
              id={`${id}-workflow`}
              title={<>A day with the product, <span className="text-[#1683F7]">step by step.</span></>}
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ol className="mt-14 grid border-t border-[#BFE3FF] sm:grid-cols-2 lg:grid-cols-5">
              {workflow.map(({ title, desc }, i) => (
                <li key={title} className="relative border-b border-[#DDF1FF] py-8 sm:pr-6 lg:border-b-0">
                  <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2 border-[#F7FAFE] bg-[#1683F7] ring-1 ring-[#1683F7]" aria-hidden />
                  <span className="font-display text-[40px] font-semibold leading-none tracking-[-0.04em] text-[#0757C9]">0{i + 1}</span>
                  <h3 className="mt-5 font-display text-[19px] font-semibold text-[#10233F]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#475569]">{desc}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </>
  );
}
