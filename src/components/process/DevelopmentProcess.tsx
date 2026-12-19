import React from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const PHASES = [
  {
    step: "01",
    phase: "DISCOVER",
    title: "Specification",
    objective: "Map operational boundaries, user workflows, and core technical requirements.",
    deliverable: "Scope Blueprint",
  },
  {
    step: "02",
    phase: "DESIGN",
    title: "Architecture",
    objective: "Define relational schemas, API boundaries, and responsive interface models.",
    deliverable: "Interface Contract",
  },
  {
    step: "03",
    phase: "BUILD",
    title: "Engineering",
    objective: "Commit verified source code with automated unit tests and isolated staging demos.",
    deliverable: "Tested Source Code",
  },
  {
    step: "04",
    phase: "LAUNCH",
    title: "Deployment",
    objective: "Execute zero-downtime cloud cutover with DNS verification and telemetry.",
    deliverable: "Production CI/CD",
  },
  {
    step: "05",
    phase: "EVOLVE",
    title: "Lifecycle",
    objective: "Continuous monitoring, dependency updates, and planned iterative improvements.",
    deliverable: "Senior Support",
  },
];

export default function DevelopmentProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="blueprint-grid-dark relative bg-[#080E17] py-16 sm:py-20 border-b border-white/10 select-none overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <RevealOnScroll>
          <div className="max-w-3xl mb-12 sm:mb-14">
            <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-xs text-[#C59A3D] uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59A3D]" />
              <span>// 05 / ENGAGEMENT PROTOCOL</span>
            </div>

            <h2
              id="process-heading"
              className="font-sans-primary text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#F8F9FA] leading-tight tracking-tight"
            >
              How we build.
              <span className="font-editorial-serif font-normal italic text-[#C59A3D] ml-2 block sm:inline">
                Five verifiable milestones.
              </span>
            </h2>

            <p className="mt-3 font-sans text-xs sm:text-sm text-[#8D9CAA] font-normal leading-relaxed max-w-xl">
              Progress is verified through functioning staging environments against concrete acceptance criteria, not status memos.
            </p>
          </div>
        </RevealOnScroll>

        {/* 5-Phase Horizontal Milestone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PHASES.map((p, idx) => (
            <RevealOnScroll key={p.step} delayMs={idx * 35}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#0C1420] p-5 lg:p-6 hover:border-[#C59A3D]/70 hover:bg-[#111C2B] transition-all flex flex-col justify-between group">
                <div>
                  {/* Step Monogram Circle */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-mono text-xs font-bold text-[#C59A3D] group-hover:border-[#C59A3D]/60 transition-colors">
                      {p.step}
                    </div>
                    <span className="font-mono text-[10px] text-[#64748B] uppercase tracking-wider">
                      {p.phase}
                    </span>
                  </div>

                  <h3 className="font-sans-primary text-base font-bold text-[#F8F9FA] mb-2 group-hover:text-[#C59A3D] transition-colors">
                    {p.title}
                  </h3>

                  <p className="font-sans text-xs text-[#8D9CAA] leading-relaxed mb-6">
                    {p.objective}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <span className="font-mono text-[10px] uppercase font-semibold text-[#CBD5E1] block">
                    {p.deliverable}
                  </span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
