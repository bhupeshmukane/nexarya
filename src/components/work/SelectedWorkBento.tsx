import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SHIPPED_WORK } from "@/lib/constants/workData";

export default function SelectedWorkBento() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#F8F9FA] py-16 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#D4DDE6] mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
                SELECTED WORK
              </div>
              <h2
                id="selected-work-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.12] tracking-tight"
              >
                Shipped platforms &amp;{" "}
                <span className="font-editorial italic font-normal text-[#9A7218]">
                  production systems.
                </span>
              </h2>
            </div>

            <Link
              to="/work"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080E17] hover:text-[#9A7218] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>All Case Studies</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        {/* 2x2 Clean Editorial Grid Numbered 01-04 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SHIPPED_WORK.map((work, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            return (
              <ScrollReveal key={work.id} delayMs={idx * 60}>
                <article className="group h-full rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs hover:shadow-lg hover:border-[#C99A2E]/70 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E8F0] group-hover:border-[#C99A2E]/30 transition-colors">
                      <span className="font-mono text-xs font-bold text-[#9A7218]">
                        {num} // {work.category}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] group-hover:text-[#080E17] transition-colors">
                        {work.sector}
                      </span>
                    </div>

                    <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#080E17] mb-3 group-hover:text-[#9A7218] transition-colors">
                      {work.title}
                    </h3>

                    <p className="font-sans text-sm text-[#475569] leading-relaxed line-clamp-2 mb-5">
                      {work.summary}
                    </p>

                    <div className="text-xs font-sans text-[#334155] border-l-2 border-[#E2E8F0] group-hover:border-[#C99A2E] pl-3.5 py-0.5 transition-colors mb-6">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] block mb-0.5">
                        Outcome
                      </span>
                      <span className="font-medium text-[#080E17]">
                        {work.outcome}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-[#64748B] truncate">
                      {work.stack.join(" · ")}
                    </span>

                    <Link
                      to={`/work/${work.slug}`}
                      className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-bold text-[#080E17] group-hover:text-[#9A7218] transition-colors shrink-0"
                    >
                      <span>View Case Study</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
