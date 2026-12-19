import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { SHIPPED_WORK } from "@/lib/constants/workData";

export default function SelectedWorkBento() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#090A0D] text-white py-20 sm:py-24 border-b border-white/10 select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C99A2E]">
                02 // SELECTED ENGAGEMENTS
              </div>
              <h2
                id="selected-work-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-white leading-[1.1] tracking-tight"
              >
                Production systems,{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  delivered with clarity.
                </span>
              </h2>
            </div>

            <Link
              to="/work"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded border border-white/15 bg-[#111318] hover:border-[#C99A2E]/60 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:text-[#E5B53B] transition-all duration-300 ease-enterprise shrink-0 self-start lg:self-auto"
            >
              <span>All Case Studies</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Clean Typographic Editorial Engagement Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {SHIPPED_WORK.map((work, idx) => (
            <RevealOnScroll key={work.id} delayMs={idx * 65}>
              <article className="bento-card-dark rounded-xl p-7 sm:p-8 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise flex flex-col justify-between h-full">
                <div>
                  {/* Sector & Code Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E5B53B]">
                      {work.sector}
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {work.code}
                    </span>
                  </div>

                  {/* Engagement Title */}
                  <h3 className="font-sans text-2xl sm:text-[1.65rem] font-bold text-white mb-6 leading-snug">
                    {work.title}
                  </h3>

                  {/* Challenge -> Approach -> Outcome */}
                  <dl className="space-y-4 mb-7 text-sm">
                    <div className="border-l-2 border-white/15 pl-4">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] mb-1">
                        Challenge
                      </dt>
                      <dd className="font-sans text-[#CBD5E1] leading-relaxed">
                        {work.challenge}
                      </dd>
                    </div>

                    <div className="border-l-2 border-[#C99A2E]/60 pl-4">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] mb-1">
                        Approach
                      </dt>
                      <dd className="font-sans text-[#CBD5E1] leading-relaxed">
                        {work.approach}
                      </dd>
                    </div>

                    <div className="border-l-2 border-[#E5B53B] pl-4">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-[#E5B53B] mb-1">
                        Outcome
                      </dt>
                      <dd className="font-sans text-white font-medium leading-relaxed">
                        {work.outcome}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Footer: Stack & Read Case Study */}
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {work.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 font-mono text-[10px] text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {work.externalUrl && (
                      <a
                        href={work.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#94A3B8] hover:text-white transition-colors"
                      >
                        <span>{work.externalLabel}</span>
                        <ExternalLink size={11} />
                      </a>
                    )}

                    <Link
                      to={`/work/${work.slug}`}
                      className="group/link inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-semibold text-[#E5B53B] hover:text-white transition-colors shrink-0"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 ease-enterprise group-hover/link:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
