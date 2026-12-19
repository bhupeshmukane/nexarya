import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import { SHIPPED_WORK } from "@/lib/constants/workData";

export default function WorkListPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F8F9FA] text-[#080E17] min-h-screen select-none">
      <SEOHead
        title="Selected Engagements — Case Studies | Nexarya"
        description="Explore enterprise and institutional software engagements delivered by Nexarya across transit administration, education technology, workforce operations, and applied AI."
        canonicalPath="/work"
      />

      {/* Executive Deep-Navy Typographic Header */}
      <section
        id="work-hero"
        aria-label="Nexarya Selected Engagements"
        className="relative bg-[#080E17] text-white pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 border-b border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99A2E]">
                <span className="w-6 h-[1px] bg-[#C99A2E]" />
                <span>SELECTED ENGAGEMENTS // CASE BRIEFS</span>
              </div>

              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-[-0.025em] text-white mb-6">
                Systems built for{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  measurable operations.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-2xl font-normal leading-relaxed">
                Representative client and product engagements spanning role-governed portals, educational infrastructure, workforce coordination, and structured workflow automation.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Clean Editorial Case Study Brief Cards */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {SHIPPED_WORK.map((work, idx) => (
            <RevealOnScroll key={work.id} delayMs={idx * 65}>
              <article className="h-full rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-9 shadow-xs hover:border-[#C99A2E]/60 hover:-translate-y-[2px] hover:shadow-lg transition-all duration-300 ease-enterprise flex flex-col justify-between">
                <div>
                  {/* Sector Tag & Engagement Number */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#E2E8F0]">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A7218]">
                      {work.sector}
                    </span>
                    <span className="font-mono text-[11px] text-[#64748B]">
                      {work.code}
                    </span>
                  </div>

                  <h2 className="font-sans text-2xl sm:text-[1.75rem] font-bold text-[#080E17] mb-6 leading-snug">
                    {work.title}
                  </h2>

                  {/* Challenge -> Approach -> Outcome */}
                  <dl className="space-y-4 mb-7 text-sm">
                    <div className="border-l-2 border-[#CBD5E1] pl-4">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                        Challenge
                      </dt>
                      <dd className="font-sans text-[#334155] leading-relaxed">
                        {work.challenge}
                      </dd>
                    </div>

                    <div className="border-l-2 border-[#C99A2E]/70 pl-4">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] mb-1">
                        Approach
                      </dt>
                      <dd className="font-sans text-[#334155] leading-relaxed">
                        {work.approach}
                      </dd>
                    </div>

                    <div className="border-l-2 border-[#080E17] pl-4">
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9A7218] mb-1">
                        Outcome
                      </dt>
                      <dd className="font-sans text-[#080E17] font-semibold leading-relaxed">
                        {work.outcome}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Footer: Stack & Case Study Link */}
                <div className="pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {work.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded bg-[#F1F5F9] border border-[#E2E8F0] font-mono text-[10px] text-[#334155]"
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
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[#475569] hover:text-[#080E17] transition-colors"
                      >
                        <span>{work.externalLabel}</span>
                        <ExternalLink size={11} />
                      </a>
                    )}

                    <Link
                      to={`/work/${work.slug}`}
                      className="group/link inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-bold text-[#080E17] hover:text-[#9A7218] transition-colors shrink-0"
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
      </section>

      {/* Executive Bottom CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="pt-8 border-t border-[#D4DDE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#080E17]">
                  Planning a new system or modernization?
                </h3>
                <p className="font-sans text-sm text-[#475569] mt-1">
                  Share your operational requirements and we will outline a structured architecture plan.
                </p>
              </div>

              <Link
                to="/contact"
                className="btn-brass-glow inline-flex items-center justify-center gap-2 px-6 py-3 rounded font-sans text-xs sm:text-sm font-bold shrink-0 self-start sm:self-auto"
              >
                <span>Start a Project</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
