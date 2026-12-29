import React, { useState } from "react";

type BlueprintMode = "overview" | "security" | "data";

interface ModeSpec {
  key: BlueprintMode;
  label: string;
  activeLayers: number[];
  note: string;
}

const MODES: ModeSpec[] = [
  {
    key: "overview",
    label: "Overview",
    activeLayers: [0, 1, 2, 3],
    note: "End-to-end delivery from responsive client edge through typed services and relational storage.",
  },
  {
    key: "security",
    label: "Security Boundary",
    activeLayers: [1, 2],
    note: "JWT & OTP verification at the Auth Gate before requests reach role-governed domain services.",
  },
  {
    key: "data",
    label: "Data Flow",
    activeLayers: [2, 3],
    note: "Schema-validated payloads persisted via parameterized queries and structured audit tables.",
  },
];

const STRATA_NODES = [
  { num: "01", label: "Client Edge", sub: "React / Next.js" },
  { num: "02", label: "Auth Gate", sub: "JWT / OTP / RBAC" },
  { num: "03", label: "Service Mesh", sub: "Spring / Python" },
  { num: "04", label: "Relational Core", sub: "PostgreSQL / MySQL" },
];

export default function SystemBlueprint() {
  const [mode, setMode] = useState<BlueprintMode>("overview");
  const activeMode = MODES.find((m) => m.key === mode) || MODES[0];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setMode(MODES[(idx + 1) % MODES.length].key);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setMode(MODES[(idx - 1 + MODES.length) % MODES.length].key);
    }
  };

  return (
    <div className="rounded-2xl border border-white/15 bg-[#0C1420]/90 backdrop-blur-md p-5 sm:p-7 shadow-2xl">
      {/* HUD Top Bar + 3-Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-white/10">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5B53B]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E5B53B] animate-telemetry-ping" />
          <span>HUD // SYSTEM STRATA</span>
        </div>

        <div
          role="tablist"
          aria-label="System Blueprint Mode"
          className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-[#080E17] border border-white/10"
        >
          {MODES.map((m, idx) => {
            const selected = m.key === mode;
            return (
              <button
                key={m.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(m.key)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-colors cursor-pointer ${
                  selected
                    ? "bg-[#C99A2E]/20 text-[#E5B53B] border border-[#C99A2E]/45"
                    : "text-[#94A3B8] hover:text-white border border-transparent"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Architectural Strata SVG */}
      <div className="py-2">
        <svg
          viewBox="0 0 560 150"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Horizontal architectural strata diagram"
        >
          {/* HUD Tick Marks */}
          {[40, 120, 200, 280, 360, 440, 520].map((tx) => (
            <line
              key={tx}
              x1={tx}
              y1="6"
              x2={tx}
              y2="12"
              stroke="rgba(148,163,184,0.28)"
              strokeWidth="1"
            />
          ))}

          {/* Base Connector Track */}
          <line
            x1="70"
            y1="56"
            x2="490"
            y2="56"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="2"
          />

          {/* Animated Signal Pulse Line */}
          <line
            x1="70"
            y1="56"
            x2="490"
            y2="56"
            stroke="rgba(229,181,59,0.85)"
            strokeWidth="2"
            className="animate-dash-flow"
          />

          {/* Security Boundary Bracket (when Security mode is active) */}
          {mode === "security" && (
            <rect
              x="148"
              y="22"
              width="264"
              height="108"
              rx="10"
              fill="rgba(201,154,46,0.06)"
              stroke="rgba(229,181,59,0.55)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
          )}

          {/* 4 Strata Nodes */}
          {STRATA_NODES.map((node, idx) => {
            const cx = 70 + idx * 140;
            const isActive = activeMode.activeLayers.includes(idx);
            return (
              <g
                key={node.num}
                style={{
                  opacity: isActive ? 1 : 0.35,
                  transition: "opacity 280ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <rect
                  x={cx - 48}
                  y="34"
                  width="96"
                  height="44"
                  rx="8"
                  fill={isActive ? "#111C2D" : "#080E17"}
                  stroke={isActive ? "#E5B53B" : "rgba(255,255,255,0.2)"}
                  strokeWidth={isActive ? "1.5" : "1"}
                />
                <text
                  x={cx}
                  y="52"
                  textAnchor="middle"
                  fill="#E5B53B"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  {node.num}
                </text>
                <text
                  x={cx}
                  y="68"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="700"
                >
                  {node.label}
                </text>
                <text
                  x={cx}
                  y="98"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live 1-Line Architectural Note */}
      <div
        key={activeMode.key}
        className="animate-spec-enter mt-3 px-4 py-3 rounded-lg bg-[#080E17]/90 border border-white/10 font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed"
      >
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#E5B53B] mr-2">
          {activeMode.label}:
        </span>
        <span>{activeMode.note}</span>
      </div>
    </div>
  );
}
