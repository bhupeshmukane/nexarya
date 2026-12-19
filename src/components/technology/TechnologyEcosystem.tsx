import React from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const ECOSYSTEM_ROWS = [
  {
    layer: "FRONTENDS",
    stack: "React • TypeScript • Tailwind CSS • React Native",
  },
  {
    layer: "SERVICES",
    stack: "Node.js • Python • REST & GraphQL APIs",
  },
  {
    layer: "AI & AUTOMATION",
    stack: "LLM APIs • Retrieval pipelines • Workflow automation",
  },
  {
    layer: "DATA",
    stack: "PostgreSQL • Redis • Object storage",
  },
  {
    layer: "INFRASTRUCTURE",
    stack: "Docker • Cloud platforms • CI/CD • Monitoring",
  },
];

export default function TechnologyEcosystem() {
  return (
    <section
      id="technology"
      aria-labelledby="tech-ecosystem-heading"
      className="relative bg-white py-14 sm:py-20 border-b border-[#E5E7EB] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16 items-start">
          
          {/* Left Column (Figma reference) */}
          <div>
            <RevealOnScroll>
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                03 // TECHNOLOGY ECOSYSTEM
              </div>

              <h2
                id="tech-ecosystem-heading"
                className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#080E17] leading-[1.08] tracking-tight"
              >
                Chosen for the system, not the trend.
              </h2>

              <p className="mt-5 max-w-md font-sans text-sm sm:text-base text-[#64748B] leading-relaxed">
                We select proven, well-supported tools for each layer and document every decision for the team that inherits it.
              </p>
            </RevealOnScroll>
          </div>

          {/* Right Column: 5 Clean Specification Rows (Figma reference) */}
          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {ECOSYSTEM_ROWS.map((row, idx) => (
              <RevealOnScroll key={row.layer} delayMs={idx * 30}>
                <div className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F8F9FA] px-3 -mx-3 rounded transition-colors">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#94A3B8] w-40 shrink-0">
                    {row.layer}
                  </span>
                  <span className="font-sans text-base sm:text-lg font-bold text-[#080E17]">
                    {row.stack}
                  </span>
                </div>
              </RevealOnScroll>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
