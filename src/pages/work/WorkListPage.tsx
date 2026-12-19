import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import CaseStudyPreviewFrame from "@/components/work/CaseStudyPreviewFrame";
import { SHIPPED_WORK } from "@/lib/constants/workData";

export default function WorkListPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#090A0D] text-white min-h-screen select-none">
      <SEOHead
        title="Our Work — Production Case Studies | Nexarya"
        description="Explore production software systems engineered by Nexarya: STEMFUSION, Railway Concession Management System, DataStraw Roster, and BriefReady."
        canonicalPath="/work"
      />

      {/* Clean Dark-Navy / Charcoal Typographic Header (No generic stock building photo) */}
      <section
        id="work-hero"
        aria-label="Nexarya Selected Work"
        className="relative bg-[#080E17] pt-32 sm:pt-40 lg:pt-44 pb-14 sm:pb-20 border-b border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[480px] h-[480px] bg-[radial-gradient(circle_at_top_right,rgba(201,154,46,0.12),transparent_65%)] blur-3xl"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded border border-white/10 bg-[#0C1420] mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5B53B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5B53B]" />
                <span>OUR WORK // PRODUCTION BUILDS</span>
              </div>

              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[1.06] tracking-[-0.025em] text-white mb-6">
                Real systems.{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  Real workflows.
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] max-w-2xl font-normal leading-relaxed">
                Production platforms, role-governed portals, and full-stack operational tools engineered for institutional clarity and daily reliability.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Shipped Builds Grid with 16:10 Framed Previews */}
      <section className="py-16 sm:py-24 bg-[#090A0D]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-20">
          {SHIPPED_WORK.map((work, idx) => (
            <RevealOnScroll key={work.id} delayMs={idx * 40}>
              <article className="bento-card-dark rounded-2xl p-6 sm:p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left: Problem -> Outcome, Stack Pills, Deliverables */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#E5B53B]">
                        {work.code}
                      </span>
                      <span className="text-white/20">/</span>
                      <span className="font-mono text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider">
                        {work.category}
                      </span>
                    </div>

                    <h2 className="font-sans text-2xl sm:text-3xl font-bold text-white leading-tight">
                      {work.title}
                    </h2>

                    <p className="font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                      {work.summary}
                    </p>

                    {/* 1-Line Problem -> Outcome */}
                    <div className="px-3.5 py-2.5 rounded-lg bg-[#090A0D] border border-white/10 font-sans text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] block mb-1">
                        Problem &rarr; Outcome
                      </span>
                      <span>
                        {work.problem} &rarr;{" "}
                        <span className="text-white font-medium">{work.outcome}</span>
                      </span>
                    </div>

                    {/* Concise Stack Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {work.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#E2E8F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <Link
                        to={`/work/${work.slug}`}
                        className="btn-brass-glow inline-flex items-center gap-1.5 px-4 py-2.5 rounded font-sans text-xs sm:text-sm font-bold"
                      >
                        <span>View Case Study</span>
                        <ArrowRight size={13} />
                      </Link>
                      {work.externalUrl && (
                        <a
                          href={work.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E5B53B] hover:text-white transition-colors"
                        >
                          <span>{work.externalLabel}</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right: 16:10 Framed Preview Component */}
                  <div className="lg:col-span-7">
                    <CaseStudyPreviewFrame work={work} theme="dark" />
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-20 sm:pb-28 bg-[#090A0D]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-white">
                  Have a system worth building?
                </h3>
                <p className="font-sans text-sm text-[#94A3B8] mt-1">
                  Share your workflow constraints and we will map an architecture plan.
                </p>
              </div>

              <Link
                to="/contact"
                className="btn-brass-glow inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-sans text-xs sm:text-sm font-bold shrink-0 self-start sm:self-auto"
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
