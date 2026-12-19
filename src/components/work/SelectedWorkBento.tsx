import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import CaseStudyPreviewFrame from "@/components/work/CaseStudyPreviewFrame";
import { SHIPPED_WORK } from "@/lib/constants/workData";

export default function SelectedWorkBento() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#090A0D] text-white py-20 sm:py-24 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
                02 // SELECTED WORK
              </div>
              <h2
                id="selected-work-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-white leading-[1.1] tracking-tight"
              >
                Shipped systems,{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  verified in production.
                </span>
              </h2>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded border border-white/15 bg-[#111318] hover:border-[#C99A2E]/60 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:text-[#E5B53B] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>All Case Files</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </RevealOnScroll>

        {/* 1px Hairline Bento Grid of 4 Shipped Builds */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {SHIPPED_WORK.map((work, idx) => (
            <RevealOnScroll key={work.id} delayMs={idx * 40}>
              <article className="bento-card-dark rounded-xl p-5 sm:p-7 flex flex-col justify-between h-full">
                <div>
                  {/* Top Metadata Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#E5B53B]">
                        {work.code}
                      </span>
                      <span className="text-white/20">/</span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                        {work.category}
                      </span>
                    </div>

                    {work.externalUrl && (
                      <a
                        href={work.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#E5B53B] hover:text-white transition-colors"
                      >
                        <span>{work.externalLabel}</span>
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>

                  {/* 16:10 Framed Preview */}
                  <div className="mb-6">
                    <CaseStudyPreviewFrame work={work} theme="dark" />
                  </div>

                  {/* Title & 1-line Problem -> Outcome */}
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-white mb-2">
                    {work.title}
                  </h3>

                  <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-[#090A0D] border border-white/10 font-sans text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] mr-2">
                      Problem &rarr; Outcome:
                    </span>
                    <span>
                      {work.problem} &rarr;{" "}
                      <span className="text-white font-medium">{work.outcome}</span>
                    </span>
                  </div>
                </div>

                {/* Footer: Concise Stack Pills + Link */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {work.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 font-mono text-[10px] text-[#CBD5E1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/work/${work.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E5B53B] hover:text-white transition-colors shrink-0"
                  >
                    <span>Case File</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
