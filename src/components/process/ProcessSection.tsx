import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const PHASES = [
  {
    step: "01",
    name: "Discover",
    description:
      "Audit operational workflows, compliance constraints, and existing systems to define clear scope boundaries.",
  },
  {
    step: "02",
    name: "Architect",
    description:
      "Establish system context, relational data models, security controls, and integration contracts before implementation.",
  },
  {
    step: "03",
    name: "Engineer",
    description:
      "Deliver strictly typed, reviewed software in predictable milestones with automated testing and staging verification.",
  },
  {
    step: "04",
    name: "Scale",
    description:
      "Deploy to production with observability, operational runbooks, and complete documentation for long-term ownership.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-white py-20 sm:py-24 border-b border-[#E2E8F0] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D4DDE6] mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
                06 // DELIVERY MODEL
              </div>

              <h2
                id="process-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#080E17] leading-[1.1] tracking-tight"
              >
                Predictable delivery,{" "}
                <span className="font-editorial italic font-normal text-[#9A7218]">
                  from discovery to scale.
                </span>
              </h2>
            </div>

            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080E17] hover:text-[#9A7218] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Full Methodology</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Clean 4-Phase Delivery Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
          {PHASES.map((phase, idx) => (
            <RevealOnScroll key={phase.step} delayMs={idx * 40}>
              <div className="pt-6 sm:pt-0 sm:px-6 lg:px-8 first:pt-0 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="font-mono text-xs font-bold text-[#9A7218]">
                    {phase.step}
                  </span>
                  <span className="h-[1px] w-6 bg-[#C99A2E]/60" />
                </div>

                <h3 className="font-sans text-xl font-bold text-[#080E17] mb-2.5">
                  {phase.name}
                </h3>

                <p className="font-sans text-sm text-[#475569] leading-relaxed">
                  {phase.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
