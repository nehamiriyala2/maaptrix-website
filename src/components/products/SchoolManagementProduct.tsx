import Reveal from "@/components/Reveal";
import { SchoolFeatureScroll } from "@/components/products/ProductFeatureScrolls";
import { SchoolAdminUI } from "@/components/home/ProductUIs";
import SectionTitle from "@/components/v2/SectionTitle";

export default function SchoolManagementProduct() {
  return (
    <>
      {/* Product preview — dark stage */}
      <section id="school" className="ds-on-dark scroll-mt-24 bg-[#0B1B36] py-20 sm:py-24 lg:py-28" aria-labelledby="school-console-heading">
        <div className="page-container">
          <Reveal y={12} duration={0.5}>
            <SectionTitle eyebrow="Product Preview" id="school-console-heading" title="The school dashboard, at a glance" />
          </Reveal>
          {/* Crisp entrance: the frame settles, then the tiles, bars and rows inside take over. */}
          <Reveal y={16} duration={0.6} delay={0.05} className="mx-auto mt-12 max-w-5xl">
            <div className="rounded-[24px] bg-white/[0.04] p-2 ring-1 ring-white/10 sm:p-3">
              <SchoolAdminUI />
            </div>
            <p className="mt-3 text-right text-[12px] font-medium text-slate-300">Sample data</p>
          </Reveal>
        </div>
      </section>

      {/* Inside the module — existing feature scroll */}
      <section className="bg-[#F7FAFE] py-20 sm:py-24 lg:py-28" aria-labelledby="module-heading">
        <div className="page-container">
          <Reveal y={12} duration={0.5}>
            <SectionTitle
              eyebrow="Inside the Module"
              id="module-heading"
              align="center"
              title={<>Everything a smaller school <span className="text-[#1683F7]">needs, in one place.</span></>}
            />
          </Reveal>
          <div className="mt-10 lg:mt-6">
            <SchoolFeatureScroll />
          </div>
          <Reveal className="mx-auto mt-16 max-w-4xl text-center">
            <p className="font-display text-[24px] font-medium leading-[1.4] tracking-[-0.015em] text-[#10233F] sm:text-[30px]">
              &ldquo;Essential digital school operations in a simple, affordable and easy-to-adopt product.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
