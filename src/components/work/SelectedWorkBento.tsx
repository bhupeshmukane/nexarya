import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { SHIPPED_WORK } from "@/lib/constants/workData";

function WorkVisualHeader({ id }: { id: string }) {
  if (id === "railway") {
    return (
      <div className="relative h-28 w-full bg-[#080E17] border-b border-white/10 overflow-hidden flex items-center justify-center px-6">
        <div className="blueprint-grid-dark absolute inset-0 opacity-35" aria-hidden="true" />
        <svg
          viewBox="0 0 260 44"
          className="relative z-10 w-full max-w-[260px] h-11 overflow-visible"
          aria-hidden="true"
        >
          <line x1="22" y1="22" x2="238" y2="22" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
          <line
            x1="22"
            y1="22"
            x2="238"
            y2="22"
            stroke="rgba(229,181,59,0.55)"
            strokeWidth="1.5"
            className="animate-dash-flow"
          />
          {[22, 94, 166, 238].map((cx, i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy="22"
                r="6"
                fill="#0C1420"
                stroke={i === 3 ? "#E5B53B" : "rgba(201,154,46,0.55)"}
                strokeWidth="1.5"
              />
              <circle
                cx={cx}
                cy="22"
                r="2"
                fill={i === 3 ? "#E5B53B" : "rgba(255,255,255,0.45)"}
              />
            </g>
          ))}
          <circle
            cx="22"
            cy="22"
            r="3.5"
            fill="#E5B53B"
            className="animate-transit-dot"
          />
        </svg>
      </div>
    );
  }

  if (id === "stemfusion") {
    const dots = [
      { x: 40, y: 18, active: true },
      { x: 85, y: 18, active: false },
      { x: 130, y: 18, active: true },
      { x: 175, y: 18, active: false },
      { x: 220, y: 18, active: false },
      { x: 40, y: 42, active: false },
      { x: 85, y: 42, active: true },
      { x: 130, y: 42, active: false },
      { x: 175, y: 42, active: true },
      { x: 220, y: 42, active: true },
      { x: 40, y: 66, active: true },
      { x: 85, y: 66, active: false },
      { x: 130, y: 66, active: true },
      { x: 175, y: 66, active: false },
      { x: 220, y: 66, active: false },
    ];
    return (
      <div className="relative h-28 w-full bg-[#080E17] border-b border-white/10 overflow-hidden flex items-center justify-center px-6">
        <div className="blueprint-grid-dark absolute inset-0 opacity-35" aria-hidden="true" />
        <svg viewBox="0 0 260 84" className="relative z-10 w-full max-w-[260px] h-20" aria-hidden="true">
          <path
            d="M40 18 L85 42 L130 18 L175 42 L220 42 M40 66 L85 42 L130 66"
            fill="none"
            stroke="rgba(201,154,46,0.45)"
            strokeWidth="1.25"
            className="animate-dash-flow transition-all duration-500 ease-enterprise group-hover:stroke-[#E5B53B]"
          />
          {dots.map((d, idx) => (
            <rect
              key={idx}
              x={d.x - 5}
              y={d.y - 5}
              width="10"
              height="10"
              rx="2.5"
              fill={d.active ? "rgba(201,154,46,0.35)" : "rgba(255,255,255,0.08)"}
              stroke={d.active ? "#E5B53B" : "rgba(255,255,255,0.2)"}
              strokeWidth="1"
              className={`transition-all duration-300 ease-enterprise ${
                d.active
                  ? "group-hover:fill-[#E5B53B] group-hover:scale-110"
                  : "group-hover:stroke-[#C99A2E]/60"
              }`}
              style={{ transformOrigin: `${d.x}px ${d.y}px` }}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (id === "datastraw") {
    return (
      <div className="relative h-28 w-full bg-[#080E17] border-b border-white/10 overflow-hidden flex items-center justify-center px-6">
        <div className="blueprint-grid-dark absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative z-10 w-full max-w-[240px] space-y-2.5" aria-hidden="true">
          <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[58%] group-hover:w-[82%] rounded-full bg-[#E5B53B]/85 transition-all duration-500 ease-enterprise" />
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden flex justify-end">
            <div className="h-full w-[48%] group-hover:w-[72%] rounded-full bg-emerald-400/75 transition-all duration-500 delay-75 ease-enterprise" />
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[38%] group-hover:w-[66%] rounded-full bg-[#C99A2E]/70 transition-all duration-500 delay-150 ease-enterprise" />
          </div>
        </div>
      </div>
    );
  }

  // briefready: Raw lines -> Structured outline with smooth scan bar
  return (
    <div className="relative h-28 w-full bg-[#080E17] border-b border-white/10 overflow-hidden flex items-center justify-center px-6">
      <div className="blueprint-grid-dark absolute inset-0 opacity-35" aria-hidden="true" />
      <div className="relative z-10 w-full max-w-[240px] grid grid-cols-2 gap-4 items-center" aria-hidden="true">
        {/* Raw lines */}
        <div className="space-y-1.5 opacity-60 group-hover:opacity-40 transition-opacity duration-300">
          <div className="h-1.5 w-full rounded bg-white/40" />
          <div className="h-1.5 w-4/5 rounded bg-white/30" />
          <div className="h-1.5 w-3/5 rounded bg-white/30" />
        </div>
        {/* Structured outline */}
        <div className="p-2 rounded border border-[#C99A2E]/40 bg-[#0C1420] space-y-1.5 group-hover:border-[#E5B53B] transition-colors duration-300">
          <div className="h-1.5 w-2/3 rounded bg-[#E5B53B]" />
          <div className="h-1.5 w-full rounded bg-white/60" />
          <div className="h-1.5 w-4/5 rounded bg-white/40" />
        </div>
        {/* Smooth scan bar */}
        <div className="pointer-events-none absolute inset-y-0 left-6 w-0.5 bg-gradient-to-b from-transparent via-[#E5B53B] to-transparent opacity-60 transition-transform duration-700 ease-enterprise group-hover:translate-x-[132px]" />
      </div>
    </div>
  );
}

export default function SelectedWorkBento() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#F8F9FA] py-16 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#D4DDE6] mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
                SELECTED WORK
              </div>
              <h2
                id="selected-work-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.12] tracking-tight"
              >
                Shipped platforms &amp;{" "}
                <span className="font-editorial italic font-normal text-[#9A7218]">
                  production systems.
                </span>
              </h2>
            </div>

            <Link
              to="/work"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080E17] hover:text-[#9A7218] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span className="link-brass-wipe">All Case Studies</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        {/* 2x2 Clean Editorial Grid with Animated SVG Headers & Spotlight Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SHIPPED_WORK.map((work, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            return (
              <ScrollReveal key={work.id} delayMs={idx * 60}>
                <SpotlightCard className="h-full rounded-xl">
                  <article className="group h-full rounded-xl border border-[#D4DDE6] bg-white overflow-hidden shadow-xs hover:shadow-lg hover:border-[#C99A2E]/70 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise flex flex-col justify-between">
                    <div>
                      <WorkVisualHeader id={work.id} />

                      <div className="p-7 sm:p-8">
                        <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E8F0] group-hover:border-[#C99A2E]/30 transition-colors">
                          <span className="font-mono text-xs font-bold text-[#9A7218]">
                            {num} // {work.category}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] group-hover:text-[#080E17] transition-colors">
                            {work.sector}
                          </span>
                        </div>

                        <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#080E17] mb-3 group-hover:text-[#9A7218] transition-colors">
                          {work.title}
                        </h3>

                        <p className="font-sans text-sm text-[#475569] leading-relaxed line-clamp-2 mb-5">
                          {work.summary}
                        </p>

                        <div className="text-xs font-sans text-[#334155] border-l-2 border-[#E2E8F0] group-hover:border-[#C99A2E] pl-3.5 py-0.5 transition-colors">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] block mb-0.5">
                            Outcome
                          </span>
                          <span className="font-medium text-[#080E17]">
                            {work.outcome}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-7 sm:px-8 pb-6 pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="font-mono text-[11px] text-[#64748B] truncate">
                        {work.stack.join(" · ")}
                      </span>

                      <Link
                        to={`/work/${work.slug}`}
                        className="relative z-10 inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-bold text-[#080E17] group-hover:text-[#9A7218] transition-colors shrink-0"
                      >
                        <span className="link-brass-wipe">View Case Study</span>
                        <ArrowRight
                          size={13}
                          className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
