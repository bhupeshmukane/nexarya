import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight } from "@/components/ui/Icons";

const PHASES = [
  {
    num: "01",
    name: "Discover",
    focus: "Operational Audit & Scope Definition",
    desc: "We map existing workflows, institutional constraints, user roles, and integration dependencies before proposing technology choices.",
    artifacts: ["Workflow & Role Matrix", "Constraint Specification", "Success Criteria"],
  },
  {
    num: "02",
    name: "Architect",
    focus: "System Boundaries & Data Contracts",
    desc: "We define relational schemas, RBAC security boundaries, API contracts, and deployment topology so engineering proceeds without ambiguity.",
    artifacts: ["System Context Blueprint", "Schema & API Contracts", "Security & Auth Plan"],
  },
  {
    num: "03",
    name: "Engineer",
    focus: "Typed, Reviewed Delivery Cycles",
    desc: "We build in structured milestones with strict TypeScript/backend typing, automated validation, and continuous staging verification.",
    artifacts: ["Milestone Releases", "Automated Test Coverage", "Staging Verification"],
  },
  {
    num: "04",
    name: "Scale",
    focus: "Production Launch & Handover",
    desc: "We deploy with observability, operational runbooks, and full architecture documentation so your internal team retains complete ownership.",
    artifacts: ["Production Runbooks", "Architecture Decision Records", "100% IP & Source Transfer"],
  },
];

export default function ProcessPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F8F9FA] text-[#080E17] min-h-screen select-none">
      <SEOHead
        title="Delivery Model & Engineering Process | Nexarya"
        description="Our 4-phase enterprise engineering lifecycle: Discover, Architect, Engineer, and Scale. Disciplined software delivery with full technical accountability."
        canonicalPath="/process"
      />

      {/* Executive Deep-Navy Header */}
      <section className="relative bg-[#080E17] text-white pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99A2E]">
                <span className="w-6 h-[1px] bg-[#C99A2E]" />
                <span>DELIVERY MODEL // METHODOLOGY</span>
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] text-white leading-[1.08] tracking-[-0.025em] font-bold mb-6">
                Disciplined engineering.{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  Predictable delivery.
                </span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] font-normal leading-relaxed max-w-2xl">
                A structured four-phase engagement model built to eliminate architectural guesswork and deliver production systems on verifiable milestones.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4-Phase Delivery Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PHASES.map((phase, idx) => (
              <RevealOnScroll key={phase.num} delayMs={idx * 40}>
                <div className="h-full rounded-xl border border-[#D4DDE6] bg-white p-7 shadow-xs hover:border-[#C99A2E] hover:shadow-lg transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E8F0]">
                      <span className="font-mono text-xs font-bold text-[#9A7218]">
                        PHASE {phase.num}
                      </span>
                      <span className="h-[1px] w-8 bg-[#C99A2E]/60" />
                    </div>

                    <h2 className="font-sans text-2xl font-bold text-[#080E17] mb-1.5">
                      {phase.name}
                    </h2>
                    <div className="font-mono text-[11px] font-semibold text-[#9A7218] uppercase tracking-wider mb-4">
                      {phase.focus}
                    </div>

                    <p className="font-sans text-sm text-[#475569] leading-relaxed mb-6">
                      {phase.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                      PHASE ARTIFACTS
                    </div>
                    {phase.artifacts.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 font-sans text-xs text-[#1E293B]"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#C99A2E] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Bottom CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="pt-8 border-t border-[#D4DDE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#080E17]">
                  Ready to scope Phase 01?
                </h3>
                <p className="font-sans text-sm text-[#475569] mt-1">
                  Schedule an initial technical discovery conversation with our engineering leads.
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
