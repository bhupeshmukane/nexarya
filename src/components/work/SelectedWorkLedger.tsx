import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SHIPPED_WORK } from "@/lib/constants/workData";

export default function SelectedWorkLedger() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeWork = SHIPPED_WORK[activeIdx] || SHIPPED_WORK[0];
  const chapterNum = String(activeIdx + 1).padStart(2, "0");

  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#080E17] text-white py-16 sm:py-24 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Clean Chapter Selector */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-12">
            <div>
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B] tabular-nums">
                02 / SELECTED WORK
              </div>
              <h2
                id="selected-work-heading"
                className="font-editorial text-balance text-3xl sm:text-5xl font-normal text-white leading-[1.08]"
              >
                Shipped{" "}
                <span className="italic text-[#E5B53B]">engagements.</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Case Study Chapters"
              className="flex flex-wrap items-center gap-6"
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
                    className={`relative pl-3 pb-2 border-l-2 font-mono text-xs transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[#E5B53B] text-[#E5B53B] font-bold"
                        : "border-transparent text-[#94A3B8] hover:text-white hover:border-white/25"
                    }`}
                  >
                    <span className="tabular-nums mr-1.5">{num}</span>
                    <span>{work.title}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#E5B53B] transition-transform duration-300 ease-enterprise origin-left ${
                        isSelected ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Uncluttered 2-Column Editorial Chapter Layout */}
        <div
          key={activeWork.id}
          role="tabpanel"
          className="animate-spec-enter grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
        >
          {/* Left Column: Large Index + Title + 2-Sentence Thesis */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-4">
              <span className="font-mono text-4xl sm:text-5xl font-bold text-[#E5B53B]/90 tabular-nums leading-none">
                {chapterNum}
              </span>
              <div className="h-8 w-[1px] bg-white/15" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
                {activeWork.sector}
              </span>
            </div>

            <h3 className="font-editorial text-balance text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-white leading-[1.1]">
              {activeWork.title}
            </h3>

            <p className="font-sans text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              {activeWork.challenge} {activeWork.outcome}
            </p>

            {activeWork.externalUrl && (
              <div className="pt-1">
                <a
                  href={activeWork.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E5B53B] hover:text-white transition-colors"
                >
                  <span>Live deployment: {activeWork.externalLabel}</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            )}
          </div>

          {/* Right Column: One Crisp Architectural Diagram + Stack Line + Read Case Study */}
          <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-white/10 lg:pl-12">
            {/* Clean 3-Layer Architectural Diagram */}
            <div className="py-2">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] mb-5">
                SYSTEM ARCHITECTURE FLOW
              </div>

              <svg
                viewBox="0 0 540 126"
                className="w-full h-auto overflow-visible"
                role="img"
                aria-label={`${activeWork.title} system architecture diagram`}
              >
                {/* Connecting Flow Line */}
                <line
                  x1="68"
                  y1="38"
                  x2="472"
                  y2="38"
                  stroke="rgba(255,255,255,0.20)"
                  strokeWidth="2"
                />
                <line
                  x1="68"
                  y1="38"
                  x2="472"
                  y2="38"
                  stroke="rgba(229,181,59,0.9)"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />

                {activeWork.architectureLayers.slice(0, 3).map((layer, idx) => {
                  const cx = 68 + idx * 202;
                  return (
                    <g key={layer.layer} className="group/flow cursor-default">
                      <circle
                        cx={cx}
                        cy="38"
                        r="18"
                        fill="#0E1624"
                        stroke="#E5B53B"
                        strokeWidth="1.75"
                        className="transition-all duration-200 group-hover/flow:fill-[#C99A2E]/20"
                      />
                      <text
                        x={cx}
                        y="42"
                        textAnchor="middle"
                        fill="#E5B53B"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="700"
                      >
                        0{idx + 1}
                      </text>
                      <text
                        x={cx}
                        y="80"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="13"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontWeight="700"
                        className="transition-all duration-200 ease-enterprise group-hover/flow:fill-[#E5B53B] group-hover/flow:-translate-y-[1px]"
                      >
                        {layer.layer}
                      </text>
                      <text
                        x={cx}
                        y="102"
                        textAnchor="middle"
                        fill="#CBD5E1"
                        fontSize="10.5"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        className="transition-colors duration-200 group-hover/flow:fill-white"
                      >
                        {layer.detail.length > 32
                          ? `${layer.detail.slice(0, 30)}…`
                          : layer.detail}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Clean Stack Line + Read Case Study */}
            <div className="pt-6 mt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <span className="font-mono text-xs text-[#94A3B8]">
                {activeWork.stack.join(" · ")}
              </span>

              <Link
                to={`/work/${activeWork.slug}`}
                className="group inline-flex items-center gap-2 font-sans text-sm font-bold text-[#E5B53B] hover:text-white transition-colors shrink-0"
              >
                <span className="link-brass-wipe">Read Case Study</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
