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

function TriageMicroIcon({ code }: { code: string }) {
  if (code === "ISSUE 01") {
    return (
      <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" fill="none" aria-hidden="true">
        <circle cx="6" cy="12" r="3" fill="#38BDF8" />
        <path d="M9 12 H27" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash-flow" />
        <rect x="25" y="7" width="8" height="10" rx="2" fill="#0B1628" stroke="#34D399" strokeWidth="1.5" />
      </svg>
    );
  }
  if (code === "ISSUE 02") {
    return (
      <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="28" height="16" rx="3" stroke="#FBBF24" strokeOpacity="0.65" strokeWidth="1.5" />
        <line x1="9" y1="10" x2="21" y2="10" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
        <line x1="9" y1="15" x2="27" y2="15" stroke="#94A3B8" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 24" className="w-9 h-6 shrink-0" fill="none" aria-hidden="true">
      <path d="M18 3 L28 7 V13 C28 18 18 21 18 21 C18 21 8 18 8 13 V7 L18 3 Z" fill="#0B1628" stroke="#34D399" strokeWidth="1.5" />
      <circle cx="18" cy="12" r="2.5" fill="#34D399" className="animate-pulse" />
    </svg>
  );
}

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
                className="group relative overflow-hidden w-full text-left p-5 rounded-xl border border-white/10 bg-[#0F192B]/85 hover:bg-[#132036] hover:border-sky-400/50 hover:shadow-[0_12px_32px_rgba(2,132,199,0.14)] hover:-translate-y-[2px] transition-all duration-300 ease-enterprise cursor-pointer flex items-center justify-between gap-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent opacity-0 group-hover:opacity-100 animate-beam-travel transition-opacity"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`px-2 py-0.5 rounded-full border font-mono text-[10px] font-bold tabular-nums ${item.pillClass}`}
                    >
                      {item.code}
                    </span>
                    <span className="font-mono text-[11px] text-[#94A3B8] truncate">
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

                <div className="flex items-center gap-2.5 shrink-0">
                  <TriageMicroIcon code={item.code} />
                  <ArrowRight
                    size={15}
                    className="text-[#64748B] group-hover:text-sky-300 group-hover:translate-x-1 transition-all duration-300 ease-enterprise"
                  />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
