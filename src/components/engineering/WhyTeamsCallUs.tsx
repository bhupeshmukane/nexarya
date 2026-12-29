import React from "react";
import { GridIcon, TrendingUpIcon, ShieldIcon } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

const PAIN_POINTS = [
  {
    num: "01",
    problem: "Manual bottlenecks",
    solution:
      "Paper queues, scattered spreadsheets, and ad-hoc email approvals replaced with structured, auditable digital workflows.",
    icon: GridIcon,
  },
  {
    num: "02",
    problem: "Fragile or slow portals",
    solution:
      "Clunky internal tools and outdated websites rebuilt as fast, responsive React & Next.js applications.",
    icon: TrendingUpIcon,
  },
  {
    num: "03",
    problem: "Security bolted on late",
    solution:
      "Role-based access control, JWT/OTP verification, and parameterized database queries engineered from day one.",
    icon: ShieldIcon,
  },
];

export default function WhyTeamsCallUs() {
  return (
    <section
      id="why-nexarya"
      aria-labelledby="why-heading"
      className="relative bg-[#080E17] text-white py-14 sm:py-18 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10 mb-8 sm:mb-10">
            <div>
              <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5B53B] tabular-nums">
                01 / PROBLEM &rarr; SOLUTION
              </div>
              <h2
                id="why-heading"
                className="font-editorial text-balance text-3xl sm:text-4xl font-normal text-white leading-[1.1]"
              >
                Why teams bring us{" "}
                <span className="italic text-[#E5B53B]">in.</span>
              </h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#94A3B8] max-w-md">
              Focused engineering for operational bottlenecks, portal modernization, and role-governed security.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.num} delayMs={idx * 60}>
                <div className="chamfer-frame h-full border border-white/10 bg-[#0E1624] p-6 sm:p-7 hover:border-[#C99A2E]/60 transition-colors duration-300">
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[#C99A2E]/15 border border-[#C99A2E]/35 text-[#E5B53B] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#94A3B8] tabular-nums">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="font-sans text-lg font-bold text-white mb-2.5">
                    {item.problem}
                  </h3>

                  <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                    {item.solution}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
