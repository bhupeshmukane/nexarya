import React, { useState } from "react";
import type { ShippedWorkItem } from "@/lib/constants/workData";

interface CaseStudyPreviewFrameProps {
  work: ShippedWorkItem;
  theme?: "dark" | "light";
  showArchitectureTab?: boolean;
}

function ArchitecturalPreviewPlaceholder({
  variant,
  theme,
}: {
  variant: "datastraw" | "briefready";
  theme: "dark" | "light";
}) {
  const isDark = theme === "dark";

  if (variant === "datastraw") {
    const rows = [
      { team: "Ops Desk A", shift: "08:00 - 16:00", assigned: "4 / 4", state: "CONFIRMED" },
      { team: "Field Support", shift: "12:00 - 20:00", assigned: "3 / 3", state: "CONFIRMED" },
      { team: "Night Watch", shift: "20:00 - 04:00", assigned: "2 / 2", state: "ACTIVE" },
    ];
    return (
      <div
        className={`w-full h-full p-5 sm:p-6 flex flex-col justify-between ${
          isDark ? "bg-[#0D1017] text-white" : "bg-[#F8FAFC] text-[#0F1725]"
        }`}
      >
        <div className="flex items-center justify-between border-b border-current/10 pb-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#C99A2E]">
              WORKFORCE ROSTER // SUPABASE RLS
            </div>
            <div className="font-sans text-sm sm:text-base font-semibold mt-0.5">
              Weekly Shift Matrix
            </div>
          </div>
          <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-[#C99A2E]/15 text-[#C99A2E] border border-[#C99A2E]/30">
            NEXT.JS + SUPABASE
          </span>
        </div>

        <div className="space-y-2.5 my-auto py-3">
          {rows.map((r) => (
            <div
              key={r.team}
              className={`grid grid-cols-12 items-center px-3 py-2.5 rounded border text-xs ${
                isDark
                  ? "bg-[#141821] border-white/10"
                  : "bg-white border-[#E2E8F0]"
              }`}
            >
              <span className="col-span-4 font-sans font-semibold truncate">{r.team}</span>
              <span className="col-span-4 font-mono text-[11px] opacity-75">{r.shift}</span>
              <span className="col-span-2 font-mono text-[11px]">{r.assigned}</span>
              <span className="col-span-2 text-right font-mono text-[10px] text-[#C99A2E]">
                {r.state}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-current/10 font-mono text-[10px] opacity-65">
          <span>ROLE-SCOPED SCHEDULE SYNC</span>
          <span>POSTGRESQL PERSISTENCE</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full p-5 sm:p-6 flex flex-col justify-between ${
        isDark ? "bg-[#0D1017] text-white" : "bg-[#F8FAFC] text-[#0F1725]"
      }`}
    >
      <div className="flex items-center justify-between border-b border-current/10 pb-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-[#C99A2E]">
            INTAKE WORKSPACE // PYTHON API
          </div>
          <div className="font-sans text-sm sm:text-base font-semibold mt-0.5">
            Structured Brief Composer
          </div>
        </div>
        <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-[#C99A2E]/15 text-[#C99A2E] border border-[#C99A2E]/30">
          REACT + PYTHON
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
        {[
          { step: "01", title: "Scope & Goals", status: "VALIDATED" },
          { step: "02", title: "Constraints", status: "STRUCTURED" },
          { step: "03", title: "API Export", status: "READY" },
        ].map((card) => (
          <div
            key={card.step}
            className={`p-3 rounded border flex flex-col justify-between min-h-[96px] ${
              isDark
                ? "bg-[#141821] border-white/10"
                : "bg-white border-[#E2E8F0]"
            }`}
          >
            <span className="font-mono text-[10px] text-[#C99A2E]">{card.step}</span>
            <div>
              <div className="font-sans text-xs font-semibold mb-1">{card.title}</div>
              <div className="font-mono text-[9px] opacity-65">{card.status}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-current/10 font-mono text-[10px] opacity-65">
        <span>SCHEMA-VALIDATED PAYLOADS</span>
        <span>FULL-STACK WORKFLOW</span>
      </div>
    </div>
  );
}

export default function CaseStudyPreviewFrame({
  work,
  theme = "dark",
  showArchitectureTab = true,
}: CaseStudyPreviewFrameProps) {
  const [activeTab, setActiveTab] = useState<string>(work.views[0]?.id || "preview");
  const isDark = theme === "dark";

  const currentView =
    work.views.find((v) => v.id === activeTab) || work.views[0];
  const isArchitectureMode = activeTab === "architecture";

  return (
    <div
      className={`rounded-xl overflow-hidden border shadow-lg transition-colors ${
        isDark
          ? "bg-[#111318] border-white/10 shadow-black/40"
          : "bg-white border-[#D4DDE6] shadow-[#0F1725]/5"
      }`}
    >
      {/* Clean Framed Header Bar (Zero OS taskbar, zero localhost) */}
      <div
        className={`px-3.5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${
          isDark
            ? "bg-[#090A0D] border-white/10"
            : "bg-[#F8FAFC] border-[#E2E8F0]"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-[#C99A2E]/70" />
          </div>
          <span
            className={`font-mono text-[10px] sm:text-[11px] truncate ${
              isDark ? "text-[#94A3B8]" : "text-[#475569]"
            }`}
          >
            {isArchitectureMode
              ? `${work.domainLabel} // architecture`
              : currentView?.routeLabel || work.domainLabel}
          </span>
        </div>

        {/* Interactive View / Architecture Switcher */}
        <div className="flex items-center gap-1 flex-wrap">
          {work.views.map((view) => {
            const active = activeTab === view.id;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => setActiveTab(view.id)}
                className={`px-2 py-1 rounded font-mono text-[10px] transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C99A2E]/20 text-[#C99A2E] border border-[#C99A2E]/40 font-semibold"
                    : isDark
                    ? "text-[#94A3B8] hover:text-white border border-transparent"
                    : "text-[#64748B] hover:text-[#0F1725] border border-transparent"
                }`}
              >
                {view.label}
              </button>
            );
          })}
          {showArchitectureTab && (
            <button
              type="button"
              onClick={() => setActiveTab("architecture")}
              className={`px-2 py-1 rounded font-mono text-[10px] transition-colors cursor-pointer ${
                isArchitectureMode
                  ? "bg-[#C99A2E]/20 text-[#C99A2E] border border-[#C99A2E]/40 font-semibold"
                  : isDark
                  ? "text-[#94A3B8] hover:text-white border border-transparent"
                  : "text-[#64748B] hover:text-[#0F1725] border border-transparent"
              }`}
            >
              Architecture
            </button>
          )}
        </div>
      </div>

      {/* Strict 16:10 Framed Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {isArchitectureMode ? (
          <div
            className={`w-full h-full p-5 sm:p-6 flex flex-col justify-between ${
              isDark ? "bg-[#090A0D] text-white" : "bg-[#0F1725] text-white"
            }`}
          >
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#C99A2E] mb-1.5">
                SYSTEM ARCHITECTURE // {work.code}
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                {work.architectureSummary}
              </p>
            </div>

            <div className="space-y-2 my-auto py-3">
              {work.architectureLayers.map((item, idx) => (
                <div
                  key={item.layer}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded bg-white/[0.04] border border-white/10"
                >
                  <span className="font-mono text-[11px] font-semibold text-[#E5B53B] shrink-0">
                    0{idx + 1} · {item.layer}
                  </span>
                  <span className="font-sans text-xs text-[#E2E8F0] text-right truncate">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
              {work.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-[#94A3B8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ) : currentView?.src ? (
          <img
            src={currentView.src}
            alt={currentView.alt}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <ArchitecturalPreviewPlaceholder
            variant={work.fallbackVariant || "datastraw"}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
}
