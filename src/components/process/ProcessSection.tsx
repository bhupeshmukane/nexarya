import React from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const STAGES = [
  {
    step: "STAGE 01",
    name: "Discover",
    description: "Map operations, constraints and the systems already in place.",
  },
  {
    step: "STAGE 02",
    name: "Architect",
    description: "Define boundaries, data models and integration contracts.",
  },
  {
    step: "STAGE 03",
    name: "Build",
    description: "Ship in reviewed increments with a working build every cycle.",
  },
  {
    step: "STAGE 04",
    name: "Launch",
    description: "Deploy with monitoring, runbooks and a rollback plan.",
  },
  {
    step: "STAGE 05",
    name: "Evolve",
    description: "Maintain, extend and hand over with full documentation.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-white py-20 sm:py-24 border-b border-[#E5E7EB] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        
        {/* Section Header (Figma reference) */}
        <RevealOnScroll>
          <div className="max-w-2xl mb-12 sm:mb-16">
            <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
              06 // PROCESS
            </div>

            <h2
              id="process-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#080E17] leading-[1.08] tracking-tight"
            >
              From first conversation to production.
            </h2>
          </div>
        </RevealOnScroll>

        {/* 5 Columns Grid (Figma reference) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
          {STAGES.map((s, idx) => (
            <RevealOnScroll key={s.step} delayMs={idx * 30}>
              <div className="pt-6 sm:pt-0 sm:px-4 lg:px-5 first:pl-0">
                <div className="font-mono text-xs font-bold text-[#D4A72C] mb-3">
                  {s.step}
                </div>

                <h3 className="font-sans text-xl font-bold text-[#080E17] mb-2.5">
                  {s.name}
                </h3>

                <p className="font-sans text-sm text-[#64748B] leading-relaxed">
                  {s.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
