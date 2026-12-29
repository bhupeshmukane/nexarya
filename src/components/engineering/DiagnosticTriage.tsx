import React from "react";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface TriageItem {
  code: string;
  issue: string;
  solution: string;
  targetId: string;
  targetLabel: string;
  pillClass: string;
}

const TRIAGE_ITEMS: TriageItem[] = [
  {
    code: "ISSUE 01",
    issue: "Manual Approvals",
    solution: "Role-Governed Workflows",
    targetId: "work",
    targetLabel: "Inspect Railway Concession",
    pillClass: "bg-sky-400/10 text-sky-300 border-sky-400/30",
  },
  {
    code: "ISSUE 02",
    issue: "Slow Legacy Portals",
    solution: "Typed React / Next.js UI",
    targetId: "capabilities",
    targetLabel: "View Engagement Scopes",
    pillClass: "bg-[#FBBF24]/10 text-[#FBBF24] border-[#FBBF24]/30",
  },
  {
    code: "ISSUE 03",
    issue: "Late Security",
    solution: "JWT / OTP + Audit Trails",
    targetId: "work",
    targetLabel: "Inspect RBAC Architecture",
    pillClass: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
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
      className="relative bg-[#0B1220] text-white py-10 sm:py-12 border-y border-white/10 select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-sky-300 tabular-nums">
          01 / DIAGNOSTIC TRIAGE
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {TRIAGE_ITEMS.map((item, idx) => (
            <ScrollReveal key={item.code} delayMs={idx * 50}>
              <button
                type="button"
                onClick={() => handleSelect(item.targetId)}
                className="group w-full text-left p-5 rounded-xl border border-white/10 bg-[#0F192B]/85 hover:bg-[#132036] hover:border-sky-400/50 hover:shadow-[0_12px_32px_rgba(2,132,199,0.14)] hover:-translate-y-[2px] transition-all duration-300 ease-enterprise cursor-pointer flex items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 rounded-full border font-mono text-[10px] font-bold tabular-nums ${item.pillClass}`}
                    >
                      {item.code}
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {item.issue}
                    </span>
                  </div>
                  <div className="font-sans text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                    &rarr; {item.solution}
                  </div>
                  <div className="font-mono text-[10px] text-[#64748B] mt-1 group-hover:text-[#CBD5E1] transition-colors">
                    {item.targetLabel}
                  </div>
                </div>

                <ArrowRight
                  size={15}
                  className="text-[#64748B] group-hover:text-sky-300 group-hover:translate-x-1 transition-all duration-300 ease-enterprise shrink-0"
                />
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
