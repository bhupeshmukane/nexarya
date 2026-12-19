import React from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const PRINCIPLES = [
  {
    code: "P.01",
    title: "Architecture before code",
    description: "Every build starts with a system map: boundaries, data flows and failure modes agreed before implementation.",
  },
  {
    code: "P.02",
    title: "Typed, tested, reviewed",
    description: "Strict typing, automated tests and peer review on every change that reaches the main branch.",
  },
  {
    code: "P.03",
    title: "Documented for handover",
    description: "Decision records, runbooks and onboarding resources your team can own the system after launch.",
  },
  {
    code: "P.04",
    title: "Secure by default",
    description: "Least-privilege access, managed secrets and dependency hygiene built in from the first commit.",
  },
  {
    code: "P.05",
    title: "Observable in production",
    description: "Logging, metrics and alerting configured across surfaces. Before your customers notice them.",
  },
  {
    code: "P.06",
    title: "Integrates, not replaces",
    description: "We extend the systems and toolchains you already use rather than forcing a rewrite.",
  },
];

export default function EngineeringPrinciples() {
  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className="relative bg-[#F8F9FA] py-14 sm:py-20 border-b border-[#E5E7EB] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        
        {/* Section Header (Figma reference) */}
        <RevealOnScroll>
          <div className="max-w-2xl mb-10 sm:mb-12">
            <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
              04 // ENGINEERING PRACTICE
            </div>

            <h2
              id="principles-heading"
              className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#080E17] leading-[1.08] tracking-tight"
            >
              How we hold the standard.
            </h2>
          </div>
        </RevealOnScroll>

        {/* 6 Cards Grid (2 rows of 3 columns, Figma reference) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRINCIPLES.map((p, idx) => (
            <RevealOnScroll key={p.code} delayMs={idx * 55}>
              <div className="h-full rounded-xl border border-[#D4DDE6] bg-white p-7 shadow-xs hover:border-[#C99A2E]/60 hover:-translate-y-[2px] hover:shadow-md transition-all duration-300 ease-enterprise flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-bold text-[#D4A72C] mb-4">
                    {p.code}
                  </div>

                  <h3 className="font-sans text-lg sm:text-xl font-bold text-[#080E17] mb-2.5">
                    {p.title}
                  </h3>

                  <p className="font-sans text-sm text-[#64748B] leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
