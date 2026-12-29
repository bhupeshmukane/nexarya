import React from "react";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface TriageItem {
  code: string;
  issue: string;
  solution: string;
  targetId: string;
  targetLabel: string;
}

const TRIAGE_ITEMS: TriageItem[] = [
  {
    code: "ISSUE 01",
    issue: "Manual Approvals",
    solution: "Role-Governed Workflows",
    targetId: "work",
    targetLabel: "Inspect Railway Concession",
  },
  {
    code: "ISSUE 02",
    issue: "Slow Legacy Portals",
    solution: "Typed React / Next.js UI",
    targetId: "capabilities",
    targetLabel: "View Engagement Scopes",
  },
  {
    code: "ISSUE 03",
    issue: "Late Security",
    solution: "JWT / OTP + Audit Trails",
    targetId: "work",
    targetLabel: "Inspect RBAC Architecture",
  },
];

export default function DiagnosticTriage() {
  const handleSelect = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      aria-label="Diagnostic Triage"
      className="relative bg-[#0C1422] text-white py-10 sm:py-12 border-y border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#E5B53B] tabular-nums">
          01 / DIAGNOSTIC TRIAGE
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {TRIAGE_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.code} delayMs={idx * 50}>
              <button
                type="button"
                onClick={() => handleSelect(item.targetId)}
                className="group w-full text-left py-4 md:py-2 md:px-6 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 cursor-pointer flex items-center justify-between gap-4"
              >
                <div>
                  <div className="font-mono text-[11px] text-[#94A3B8] tabular-nums mb-1">
                    <span className="text-[#E5B53B] font-bold">{item.code}</span>{" "}
                    &middot; {item.issue}
                  </div>
                  <div className="font-sans text-base font-bold text-white group-hover:text-[#E5B53B] transition-colors">
                    &rarr; {item.solution}
                  </div>
                  <div className="font-mono text-[10px] text-[#94A3B8] mt-1 group-hover:text-white transition-colors">
                    {item.targetLabel}
                  </div>
                </div>

                <ArrowRight
                  size={15}
                  className="text-[#94A3B8] group-hover:text-[#E5B53B] group-hover:translate-x-1 transition-all duration-300 ease-enterprise shrink-0"
                />
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
