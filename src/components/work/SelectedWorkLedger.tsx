import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SHIPPED_WORK } from "@/lib/constants/workData";

export default function SelectedWorkLedger() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeWork = SHIPPED_WORK[activeIdx] || SHIPPED_WORK[0];

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#080E17] text-white py-16 sm:py-24 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-30"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-10 sm:mb-12">
            <div>
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B] tabular-nums">
                02 / SELECTED WORK LEDGER
              </div>
              <h2
                id="selected-work-heading"
                className="font-editorial text-balance text-3xl sm:text-5xl font-normal text-white leading-[1.08]"
              >
                Shipped{" "}
                <span className="italic text-[#E5B53B]">engagements.</span>
              </h2>
            </div>

            <Link
              to="/work"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white hover:text-[#E5B53B] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span className="link-brass-wipe">All Case Studies</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        {/* Interactive Ledger: Left Selectable Rows + Right Chamfered Architecture Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Ledger Rows */}
          <div
            role="tablist"
            aria-label="Shipped Case Studies"
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {SHIPPED_WORK.map((work, idx) => {
              const isSelected = idx === activeIdx;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <button
                  key={work.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-6 rounded-xl border transition-all duration-300 ease-enterprise cursor-pointer ${
                    isSelected
                      ? "bg-[#0E1624] border-[#C99A2E]/70 border-l-4 border-l-[#E5B53B] shadow-lg"
                      : "bg-white/[0.02] border-white/10 hover:bg-[#0E1624]/60 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isSelected ? "text-[#E5B53B]" : "text-[#94A3B8]"
                      }`}
                    >
                      {num} // {work.sector}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      {work.category}
                    </span>
                  </div>

                  <h3 className="font-sans text-lg sm:text-xl font-bold text-white mb-2">
                    {work.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed line-clamp-2 mb-3">
                    {work.summary}
                  </p>

                  <div className="font-mono text-[11px] text-[#94A3B8]">
                    {work.stack.join(" · ")}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Animated Chamfered Architecture Preview Panel */}
          <div className="lg:col-span-7">
            <div
              key={activeWork.id}
              role="tabpanel"
              className="animate-spec-enter chamfer-frame h-full border border-white/15 bg-[#0E1624] p-7 sm:p-9 shadow-2xl flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-white/10">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5B53B] block mb-1">
                      ARCHITECTURE PREVIEW // {activeWork.code}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-white font-normal">
                      {activeWork.title}
                    </h3>
                  </div>

                  {activeWork.externalUrl && (
                    <a
                      href={activeWork.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 hover:border-[#E5B53B] font-mono text-[11px] text-[#E5B53B] transition-colors"
                    >
                      <span>{activeWork.externalLabel}</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>

                {/* Challenge -> Outcome */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-lg bg-[#080E17]/80 border border-white/10">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8] mb-1.5">
                      Challenge
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      {activeWork.challenge}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-[#080E17]/80 border border-[#C99A2E]/35">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#E5B53B] mb-1.5">
                      Outcome
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-white font-medium leading-relaxed">
                      {activeWork.outcome}
                    </p>
                  </div>
                </div>

                {/* 3-Layer System Architecture */}
                <div className="space-y-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                    SYSTEM ARCHITECTURE LAYERS
                  </div>
                  {activeWork.architectureLayers.map((layer, lIdx) => (
                    <div
                      key={layer.layer}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 px-4 py-3 rounded-lg bg-[#080E17]/90 border border-white/10"
                    >
                      <span className="font-mono text-xs font-semibold text-[#E5B53B] tabular-nums">
                        0{lIdx + 1} · {layer.layer}
                      </span>
                      <span className="font-sans text-xs sm:text-sm text-[#E2E8F0]">
                        {layer.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeWork.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-white/5 border border-white/10 font-mono text-[10px] text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/work/${activeWork.slug}`}
                  className="group btn-brass-glow inline-flex items-center gap-2 px-5 py-2.5 rounded font-sans text-xs sm:text-sm font-bold"
                >
                  <span>Read Case Study</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
