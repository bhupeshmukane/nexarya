import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SHIPPED_WORK } from "@/lib/constants/workData";

type DrawerView = "architecture" | "schema" | "contract";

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

const CONTRACT_TRACES: Record<
  string,
  { endpoint: string; lines: { key: string; value: string; tone: string }[] }
> = {
  railway: {
    endpoint: "POST /api/v1/concessions/verify",
    lines: [
      { key: "authGate", value: '"JWT_BEARER + OTP_VERIFIED"', tone: "text-sky-300" },
      { key: "requiredRole", value: '"STAFF_VERIFIER"', tone: "text-[#FBBF24]" },
      { key: "stateTransition", value: '"PENDING_REVIEW -> APPROVED"', tone: "text-emerald-300" },
      { key: "auditRecord", value: '"MYSQL_APPEND_ONLY"', tone: "text-[#CBD5E1]" },
    ],
  },
  stemfusion: {
    endpoint: "GET /api/v1/curriculum/tracks",
    lines: [
      { key: "domains", value: '"AI | Robotics | IoT | Arduino | Drones"', tone: "text-sky-300" },
      { key: "gradeBand", value: '"GRADES_3_TO_12"', tone: "text-[#FBBF24]" },
      { key: "inquiryRoute", value: '"SCHOOL_WORKSHOP_DISPATCH"', tone: "text-emerald-300" },
      { key: "persistence", value: '"MYSQL_RELATIONAL_CATALOG"', tone: "text-[#CBD5E1]" },
    ],
  },
};

const LIFECYCLE_STATES: Record<string, string[]> = {
  railway: [
    "01 STUDENT_SUBMIT",
    "02 OTP_VERIFIED",
    "03 OFFICER_APPROVED",
    "04 PASS_ISSUED",
  ],
  stemfusion: [
    "01 DOMAIN_FILTER",
    "02 TRACK_SELECTED",
    "03 MODULE_LOADED",
    "04 INQUIRY_ROUTED",
  ],
};

export default function SelectedWorkLedger() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [drawerView, setDrawerView] = useState<DrawerView>("architecture");
  const [tickerIdx, setTickerIdx] = useState(0);
  const [isPreviewPaused, setIsPreviewPaused] = useState(false);

  const activeWork = SHIPPED_WORK[activeIdx] || SHIPPED_WORK[0];
  const chapterNum = String(activeIdx + 1).padStart(2, "0");
  const flowNodes = ARCHITECTURE_NODES[activeWork.id] || ARCHITECTURE_NODES.railway;
  const schemaFlow = SCHEMA_FLOWS[activeWork.id] || SCHEMA_FLOWS.railway;
  const contractTrace = CONTRACT_TRACES[activeWork.id] || CONTRACT_TRACES.railway;
  const lifecycleStates = LIFECYCLE_STATES[activeWork.id] || LIFECYCLE_STATES.railway;

  useEffect(() => {
    setTickerIdx(0);
  }, [activeIdx]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || isPreviewPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % lifecycleStates.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPreviewPaused, lifecycleStates.length]);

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
      className="relative bg-[#060B14] text-white py-16 sm:py-24 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Vivid Dual-Glow Backdrop (Sky Cyan + Warm Amber) */}
      <div
        aria-hidden="true"
        className="animate-bloom-drift-a pointer-events-none absolute -top-24 right-[8%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-bloom-drift-b pointer-events-none absolute -bottom-24 left-[8%] w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.12)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Chapter Selector */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-12">
            <div>
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-300 tabular-nums">
                02 / SELECTED WORK
              </div>
              <h2
                id="selected-work-heading"
                className="font-editorial text-balance text-3xl sm:text-5xl font-normal text-white leading-[1.08]"
              >
                Shipped{" "}
                <span className="italic text-luminous-gradient">engagements.</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Case Study Chapters"
              className="flex flex-wrap items-center gap-3"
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
                    className={`px-4 py-2 rounded-full border font-mono text-xs transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-sky-500/15 border-sky-400/50 text-sky-300 font-bold shadow-sm"
                        : "bg-white/[0.03] border-white/10 text-[#94A3B8] hover:text-white hover:border-white/25"
                    }`}
                  >
                    <span className="tabular-nums mr-1.5">{num}</span>
                    <span>{work.title}</span>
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
              <span className="font-mono text-4xl sm:text-5xl font-bold text-luminous-gradient tabular-nums leading-none">
                {chapterNum}
              </span>
              <div className="h-8 w-[1px] bg-white/15" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-sky-300">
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
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-sky-300 hover:text-white transition-colors"
                >
                  <span>Live deployment: {activeWork.externalLabel}</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Luminous Glassmorphic Preview Frame */}
          <div className="lg:col-span-7">
            <div
              onMouseEnter={() => setIsPreviewPaused(true)}
              onMouseLeave={() => setIsPreviewPaused(false)}
              className="group relative rounded-2xl border border-sky-400/25 bg-[#0A111F]/90 backdrop-blur-xl shadow-[0_24px_80px_rgba(2,132,199,0.16)] overflow-hidden hover:border-sky-400/50 transition-all duration-300 ease-enterprise"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-[#FBBF24]/90 to-transparent animate-beam-travel"
              />
              <div
                aria-hidden="true"
                className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-35"
              />

              {/* Top Window Bar + 2-Tab Toggle */}
              <div className="relative z-10 px-5 py-3.5 border-b border-white/10 bg-[#060B14]/85 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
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
                        ? "bg-sky-500/20 text-sky-300"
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
                        ? "bg-[#FBBF24]/20 text-[#FBBF24]"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    Schema / Role
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={drawerView === "contract"}
                    onClick={() => setDrawerView("contract")}
                    className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                      drawerView === "contract"
                        ? "bg-emerald-400/20 text-emerald-300"
                        : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    Contract
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="relative z-10 p-6 sm:p-8 space-y-6">
                {drawerView === "architecture" ? (
                  <div key="arch" className="animate-spec-enter">
                    {/* Mobile Readable Architecture Stack */}
                    <div className="sm:hidden space-y-2.5">
                      {flowNodes.map((node, idx) => {
                        const dotColors = ["bg-sky-400", "bg-[#FBBF24]", "bg-emerald-400"];
                        const textColors = ["text-sky-300", "text-[#FBBF24]", "text-emerald-300"];
                        return (
                          <div
                            key={node.title}
                            className="flex items-start gap-3 p-3 rounded-lg bg-[#060B14]/85 border border-white/10"
                          >
                            <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${dotColors[idx]}`} />
                            <div className="min-w-0">
                              <div className={`font-sans text-xs font-bold ${textColors[idx]}`}>
                                0{idx + 1} &middot; {node.title}
                              </div>
                              <div className="font-sans text-xs text-[#CBD5E1] mt-0.5 leading-snug">
                                {node.detail}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Desktop Animated Flow SVG */}
                    <svg
                      viewBox="0 0 540 124"
                      className="hidden sm:block w-full h-auto overflow-visible"
                      role="img"
                      aria-label={`${activeWork.title} data flow architecture`}
                    >
                      <defs>
                        <linearGradient id="ledgerFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#38BDF8" />
                          <stop offset="50%" stopColor="#FBBF24" />
                          <stop offset="100%" stopColor="#34D399" />
                        </linearGradient>
                      </defs>
                      <line
                        x1="68"
                        y1="36"
                        x2="472"
                        y2="36"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="68"
                        y1="36"
                        x2="472"
                        y2="36"
                        stroke="url(#ledgerFlow)"
                        strokeWidth="2.5"
                        className="animate-dash-flow"
                      />
                      <circle
                        cx="68"
                        cy="36"
                        r="4"
                        fill="#38BDF8"
                        className="animate-transit-dot"
                      />

                      {flowNodes.map((node, idx) => {
                        const cx = 68 + idx * 202;
                        const strokeColors = ["#38BDF8", "#FBBF24", "#34D399"];
                        const nodeColor = strokeColors[idx] || "#38BDF8";
                        return (
                          <g key={node.title} className="group/flow cursor-default">
                            <circle
                              cx={cx}
                              cy="36"
                              r="19"
                              fill="#0A111F"
                              stroke={nodeColor}
                              strokeWidth="2"
                            />
                            <text
                              x={cx}
                              y="40"
                              textAnchor="middle"
                              fill={nodeColor}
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
                            >
                              {node.title}
                            </text>
                            <text
                              x={cx}
                              y="102"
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
                ) : drawerView === "schema" ? (
                  <div key="schema" className="animate-spec-enter space-y-3">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FBBF24] mb-3">
                      {schemaFlow.heading}
                    </div>
                    {schemaFlow.steps.map((step, sIdx) => (
                      <div
                        key={step.role}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 px-4 py-3 rounded-lg bg-[#060B14]/85 border border-white/10"
                      >
                        <span className="font-mono text-xs font-bold text-sky-300 tabular-nums shrink-0">
                          0{sIdx + 1} &middot; {step.role}
                        </span>
                        <span className="font-sans text-xs sm:text-sm text-[#E2E8F0]">
                          {step.rule}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div key="contract" className="animate-spec-enter rounded-xl bg-[#060B14]/95 border border-emerald-400/25 p-4 sm:p-5 font-mono text-xs overflow-x-auto">
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/10">
                      <span className="text-emerald-300 font-semibold">{contractTrace.endpoint}</span>
                      <span className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                        TYPED CONTRACT
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {contractTrace.lines.map((line, lIdx) => {
                        const isSynced = lIdx === tickerIdx;
                        return (
                          <div
                            key={line.key}
                            className={`flex flex-wrap gap-x-2 px-2 py-0.5 rounded transition-colors duration-200 ${
                              isSynced ? "bg-emerald-400/10" : ""
                            }`}
                          >
                            <span className="text-[#94A3B8]">{line.key}:</span>
                            <span className={line.tone}>{line.value},</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-white/10 text-[10px] text-emerald-300 flex items-center justify-between">
                      <span>
                        &gt; contract_verify: PASS
                        <span className="inline-block w-1.5 h-3 ml-1 align-middle bg-emerald-400 animate-cursor-blink" />
                      </span>
                      <span className="text-[#64748B]">STEP 0{tickerIdx + 1}</span>
                    </div>
                  </div>
                )}

                {/* Live State-Transition Ticker */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#94A3B8]">
                      RUNTIME STATE TRACE
                    </span>
                    <span className="font-mono text-[9px] text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {isPreviewPaused ? "INSPECTING" : "CYCLE"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {lifecycleStates.map((stateLabel, sIdx) => {
                      const isCurrent = sIdx === tickerIdx;
                      return (
                        <button
                          key={stateLabel}
                          type="button"
                          onClick={() => setTickerIdx(sIdx)}
                          className={`px-2.5 py-1.5 rounded-md border text-left font-mono text-[10px] tracking-wide transition-all duration-200 cursor-pointer ${
                            isCurrent
                              ? "bg-sky-400/15 border-sky-400/60 text-sky-200 shadow-[0_0_16px_rgba(56,189,248,0.15)]"
                              : "bg-[#060B14]/70 border-white/10 text-[#64748B] hover:text-[#CBD5E1] hover:border-white/20"
                          }`}
                        >
                          <span className="block truncate">{stateLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stack Line + Read Case Study */}
                <div className="pt-6 mt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <span className="font-mono text-xs text-[#94A3B8]">
                    {activeWork.stack.join(" · ")}
                  </span>

                  <Link
                    to={`/work/${activeWork.slug}`}
                    className="group/link inline-flex items-center gap-2 font-sans text-sm font-bold text-[#FBBF24] hover:text-sky-300 transition-colors shrink-0"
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
