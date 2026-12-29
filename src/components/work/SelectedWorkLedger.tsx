import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SHIPPED_WORK } from "@/lib/constants/workData";

type DrawerView = "architecture" | "schema";

const ARCHITECTURE_NODES: Record<string, { title: string; detail: string }[]> = {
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

const SCHEMA_FLOWS: Record<
  string,
  { heading: string; steps: { role: string; rule: string }[] }
> = {
  railway: {
    heading: "PERMISSION & APPROVAL FLOW",
    steps: [
      { role: "Student", rule: "OTP login -> submit route & enrollment docs" },
      { role: "Officer", rule: "Verify institutional roll -> approve or return" },
      { role: "Authority", rule: "Issue concession pass -> immutable audit entry" },
    ],
  },
  stemfusion: {
    heading: "CURRICULUM TAXONOMY SCHEMA",
    steps: [
      { role: "Domain", rule: "9 STEM tracks (AI, Robotics, IoT, Arduino, Drones)" },
      { role: "Track", rule: "Grade 3-12 sequential learning milestones" },
      { role: "Module", rule: "Downloadable project specs & workshop routing" },
    ],
  },
};

export default function SelectedWorkLedger() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [drawerView, setDrawerView] = useState<DrawerView>("architecture");

  const activeWork = SHIPPED_WORK[activeIdx] || SHIPPED_WORK[0];
  const chapterNum = String(activeIdx + 1).padStart(2, "0");
  const flowNodes = ARCHITECTURE_NODES[activeWork.id] || ARCHITECTURE_NODES.railway;
  const schemaFlow = SCHEMA_FLOWS[activeWork.id] || SCHEMA_FLOWS.railway;

  const handleChapterKeyDown = (e: React.KeyboardEvent, idx: number) => {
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
        {/* Section Header + Chapter Selector */}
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
                    onKeyDown={(e) => handleChapterKeyDown(e, idx)}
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

        {/* Split Blueprint & Schema/Role Drawer */}
        <div
          key={activeWork.id}
          role="tabpanel"
          className="animate-spec-enter grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Left Column: Index + Title + 2-Sentence Thesis */}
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

          {/* Right Column: Glassmorphic Preview Frame with 2-Tab Toggle */}
          <div className="lg:col-span-7">
            <div className="group relative rounded-2xl border border-white/12 bg-white/[0.03] backdrop-blur-md shadow-2xl overflow-hidden hover:border-[#C99A2E]/45 transition-all duration-300 ease-enterprise">
              <div
                aria-hidden="true"
                className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-40"
              />

              {/* Top Window Bar + 2-Tab Toggle */}
              <div className="relative z-10 px-5 py-3.5 border-b border-white/10 bg-[#080E17]/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E5B53B]" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8] ml-2">
                    {activeWork.code}
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Preview Mode"
                  className="inline-flex p-0.5 rounded-lg bg-[#0C1420] border border-white/10"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={drawerView === "architecture"}
                    onClick={() => setDrawerView("architecture")}
                    className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                      drawerView === "architecture"
                        ? "bg-[#C99A2E]/20 text-[#E5B53B]"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    Architecture View
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={drawerView === "schema"}
                    onClick={() => setDrawerView("schema")}
                    className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                      drawerView === "schema"
                        ? "bg-[#C99A2E]/20 text-[#E5B53B]"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    Schema / Role View
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="relative z-10 p-6 sm:p-8 space-y-6">
                {drawerView === "architecture" ? (
                  <div key="arch" className="animate-spec-enter">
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
                            >
                              {node.detail}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                ) : (
                  <div key="schema" className="animate-spec-enter space-y-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5B53B] mb-3">
                      {schemaFlow.heading}
                    </div>
                    {schemaFlow.steps.map((step, sIdx) => (
                      <div
                        key={step.role}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 px-4 py-3 rounded-lg bg-[#080E17]/85 border border-white/10"
                      >
                        <span className="font-mono text-xs font-bold text-[#E5B53B] tabular-nums shrink-0">
                          0{sIdx + 1} &middot; {step.role}
                        </span>
                        <span className="font-sans text-xs sm:text-sm text-[#E2E8F0]">
                          {step.rule}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Stack Line + Read Case Study */}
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
