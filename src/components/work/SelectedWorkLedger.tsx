import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SHIPPED_WORK } from "@/lib/constants/workData";

const LEDGER_NODES: Record<string, { title: string; detail: string }[]> = {
  railway: [
    { title: "Auth & RBAC", detail: "JWT + OTP student & staff gates" },
    { title: "Core API", detail: "Spring Boot approval state engine" },
    { title: "Data Store", detail: "MySQL records & audit ledger" },
  ],
  stemfusion: [
    { title: "Learning Hub", detail: "Responsive STEM & AI catalog" },
    { title: "Curriculum API", detail: "Python/Flask routing & inquiries" },
    { title: "Progress Store", detail: "MySQL module & track catalog" },
  ],
};

export default function SelectedWorkLedger() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeWork = SHIPPED_WORK[activeIdx] || SHIPPED_WORK[0];
  const chapterNum = String(activeIdx + 1).padStart(2, "0");
  const flowNodes = LEDGER_NODES[activeWork.id] || LEDGER_NODES.railway;

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIdx((idx + 1) % SHIPPED_WORK.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIdx((idx - 1 + SHIPPED_WORK.length) % SHIPPED_WORK.length);
    }
  };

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
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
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

        {/* 2-Column Editorial Chapter + Rich Glassmorphic Layered Preview */}
        <div
          key={activeWork.id}
          role="tabpanel"
          className="animate-spec-enter grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Left Column: Large Index + Title + 2-Sentence Thesis */}
          <div className="lg:col-span-5 space-y-5">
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

          {/* Right Column: Sleek Glassmorphic Layered System Preview Frame */}
          <div className="lg:col-span-7">
            <div className="group relative rounded-2xl border border-white/12 bg-white/[0.03] backdrop-blur-md shadow-2xl overflow-hidden md:hover:[transform:perspective(1200px)_rotateX(1.5deg)_rotateY(-2deg)_translateY(-4px)] motion-reduce:hover:transform-none hover:border-[#C99A2E]/45 transition-all duration-300 ease-enterprise">
              {/* Restrained Specular Shine on Desktop Hover */}
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(125deg,rgba(255,255,255,0.06)_0%,transparent_42%,rgba(201,154,46,0.06)_100%)] z-10"
              />
              {/* Subtle Angled Grid + Brass Glow Backdrop */}
              <div
                aria-hidden="true"
                className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-40"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 right-0 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(201,154,46,0.14),transparent_70%)] blur-2xl"
              />

              {/* Crisp Top Window Chrome */}
              <div className="relative z-10 px-5 py-3.5 border-b border-white/10 bg-[#080E17]/75 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E5B53B]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  SYSTEM TOPOLOGY // {activeWork.code}
                </span>
              </div>

              {/* Animated SVG Data-Flow Connectors + Layered Cards */}
              <div className="relative z-10 p-6 sm:p-8 space-y-6">
                <svg
                  viewBox="0 0 540 124"
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label={`${activeWork.title} data flow architecture`}
                >
                  <line
                    x1="68"
                    y1="36"
                    x2="472"
                    y2="36"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="2"
                  />
                  <line
                    x1="68"
                    y1="36"
                    x2="472"
                    y2="36"
                    stroke="rgba(229,181,59,0.9)"
                    strokeWidth="2"
                    className="animate-dash-flow"
                  />

                  {flowNodes.map((node, idx) => {
                    const cx = 68 + idx * 202;
                    return (
                      <g key={node.title} className="group/flow cursor-default">
                        <circle
                          cx={cx}
                          cy="36"
                          r="18"
                          fill="#0E1624"
                          stroke="#E5B53B"
                          strokeWidth="1.75"
                          className="transition-all duration-200 group-hover/flow:fill-[#C99A2E]/25"
                        />
                        <text
                          x={cx}
                          y="40"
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
                          y="78"
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="13"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          fontWeight="700"
                          className="transition-all duration-200 ease-enterprise group-hover/flow:fill-[#E5B53B] group-hover/flow:-translate-y-[1px]"
                        >
                          {node.title}
                        </text>
                        <text
                          x={cx}
                          y="100"
                          textAnchor="middle"
                          fill="#CBD5E1"
                          fontSize="10.5"
                          fontFamily="Plus Jakarta Sans, sans-serif"
                          className="transition-colors duration-200 group-hover/flow:fill-white"
                        >
                          {node.detail}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Clean Stack Line + Read Case Study */}
                <div className="pt-6 mt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <span className="font-mono text-xs text-[#94A3B8]">
                    {activeWork.stack.join(" · ")}
                  </span>

                  <Link
                    to={`/work/${activeWork.slug}`}
                    className="group/link inline-flex items-center gap-2 font-sans text-sm font-bold text-[#E5B53B] hover:text-white transition-colors shrink-0"
                  >
                    <span className="link-brass-wipe">Read Case Study</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 ease-enterprise group-hover/link:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
