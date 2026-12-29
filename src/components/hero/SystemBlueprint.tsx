import React, { useEffect, useState } from "react";

type BlueprintMode = "overview" | "security" | "data";

interface ModeSpec {
  key: BlueprintMode;
  label: string;
  activeLayers: number[];
  note: string;
  accentColor: string;
}

const MODES: ModeSpec[] = [
  {
    key: "overview",
    label: "Overview",
    activeLayers: [0, 1, 2, 3],
    note: "End-to-end delivery from responsive client edge through typed services and relational storage.",
    accentColor: "#38BDF8",
  },
  {
    key: "security",
    label: "Security Boundary",
    activeLayers: [1, 2],
    note: "JWT & OTP verification at the Auth Gate before requests reach role-governed domain services.",
    accentColor: "#FBBF24",
  },
  {
    key: "data",
    label: "Data Flow",
    activeLayers: [2, 3],
    note: "Schema-validated payloads persisted via parameterized queries and structured audit tables.",
    accentColor: "#34D399",
  },
];

const STRATA_NODES = [
  {
    num: "01",
    label: "Client Edge",
    sub: "React / Next.js",
    contract: "type RequestPayload = { routeId: string; role: Role };",
  },
  {
    num: "02",
    label: "Auth Gate",
    sub: "JWT / OTP / RBAC",
    contract: "verifySession(jwt) && requireRole('STAFF_VERIFIER');",
  },
  {
    num: "03",
    label: "Service Mesh",
    sub: "Spring / Python",
    contract: "transitionState(applicationId, 'APPROVED', actorId);",
  },
  {
    num: "04",
    label: "Relational Core",
    sub: "PostgreSQL / MySQL",
    contract: "INSERT INTO audit_log (entity_id, action) VALUES (?, ?);",
  },
];

const LIVE_SNIPPETS = [
  { lang: "TS", code: "const session = await verifyJWT(req.headers.authorization);" },
  { lang: "JAVA", code: '@PostMapping("/api/v1/concessions/approve") // RBAC: STAFF' },
  { lang: "SQL", code: "INSERT INTO audit_ledger (actor_id, action) VALUES ($1, $2);" },
  { lang: "PY", code: "tracks = catalog.filter(domain='Robotics', grade_band='3-12')" },
];

export default function SystemBlueprint() {
  const [mode, setMode] = useState<BlueprintMode>("overview");
  const [focusedNode, setFocusedNode] = useState<number | null>(null);
  const [snippetIdx, setSnippetIdx] = useState(0);
  const activeMode = MODES.find((m) => m.key === mode) || MODES[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setSnippetIdx((prev) => (prev + 1) % LIVE_SNIPPETS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setMode(MODES[(idx + 1) % MODES.length].key);
      setFocusedNode(null);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setMode(MODES[(idx - 1 + MODES.length) % MODES.length].key);
      setFocusedNode(null);
    }
  };

  const inspectedNode =
    focusedNode !== null ? STRATA_NODES[focusedNode] : null;

  return (
    <div className="relative rounded-2xl border border-sky-400/25 bg-[#0A111F]/90 backdrop-blur-xl p-5 sm:p-7 shadow-[0_24px_80px_rgba(2,132,199,0.18)] overflow-hidden">
      {/* Subtle Top Luminous Edge Highlight + Scanning Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-1/3 h-[2px] bg-gradient-to-r from-transparent via-sky-400/90 to-transparent animate-beam-travel"
      />

      {/* HUD Top Bar + 3-Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-white/10">
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
            <span
              className="w-2 h-2 rounded-full animate-telemetry-ping"
              style={{ backgroundColor: activeMode.accentColor }}
            />
            <span>HUD // SYSTEM STRATA</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-end gap-[2px] h-3" aria-hidden="true">
              {[45, 85, 60, 100, 50, 75].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%`, animationDelay: `${i * 180}ms` }}
                  className="w-[2px] rounded-full bg-sky-400/80 animate-pulse"
                />
              ))}
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/25 font-mono text-[9px] text-emerald-300">
              SYNCED
            </span>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="System Blueprint Mode"
          className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-[#060B14] border border-white/10"
        >
          {MODES.map((m, idx) => {
            const selected = m.key === mode;
            return (
              <button
                key={m.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setMode(m.key);
                  setFocusedNode(null);
                }}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`px-2.5 py-1 rounded-md font-mono text-[10px] font-semibold transition-all duration-200 cursor-pointer ${
                  selected
                    ? "bg-sky-500/20 text-sky-300 border border-sky-400/45 shadow-2xs"
                    : "text-[#94A3B8] hover:text-white border border-transparent"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile 2x2 Interactive Strata Cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:hidden py-1">
        {STRATA_NODES.map((node, idx) => {
          const isSelected = focusedNode === idx;
          const isActive =
            focusedNode !== null
              ? isSelected
              : activeMode.activeLayers.includes(idx);

          return (
            <button
              key={node.num}
              type="button"
              onClick={() => setFocusedNode(isSelected ? null : idx)}
              style={{
                borderColor: isSelected
                  ? activeMode.accentColor
                  : isActive
                  ? "rgba(56,189,248,0.35)"
                  : "rgba(255,255,255,0.1)",
                opacity: isActive ? 1 : 0.45,
              }}
              className="text-left p-3 rounded-xl bg-[#0B1628]/90 border transition-all duration-200 cursor-pointer"
            >
              <div
                className="font-mono text-[10px] font-bold mb-0.5"
                style={{ color: isActive ? activeMode.accentColor : "#94A3B8" }}
              >
                {node.num}
              </div>
              <div className="font-sans text-xs font-bold text-white leading-tight">
                {node.label}
              </div>
              <div className="font-mono text-[10px] text-[#94A3B8] mt-1 truncate">
                {node.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* Desktop Horizontal Architectural Strata SVG with Clickable Nodes */}
      <div className="hidden sm:block py-2">
        <svg
          viewBox="0 0 560 152"
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Interactive horizontal architectural strata diagram"
        >
          <defs>
            <linearGradient id="strataBeam" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>

          {/* HUD Tick Marks */}
          {[40, 120, 200, 280, 360, 440, 520].map((tx) => (
            <line
              key={tx}
              x1={tx}
              y1="6"
              x2={tx}
              y2="12"
              stroke="rgba(125,211,252,0.35)"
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
            strokeWidth="2.5"
          />

          {/* Animated Luminous Signal Line */}
          <line
            x1="70"
            y1="56"
            x2="490"
            y2="56"
            stroke="url(#strataBeam)"
            strokeWidth="2.5"
            className="animate-dash-flow"
          />

          {/* Traveling Signal Packet */}
          <circle
            cx="70"
            cy="56"
            r="4"
            fill={activeMode.accentColor}
            className="animate-transit-dot"
          />

          {/* Security Boundary Bracket */}
          {mode === "security" && (
            <rect
              x="148"
              y="22"
              width="264"
              height="108"
              rx="10"
              fill="rgba(251,191,36,0.08)"
              stroke="rgba(251,191,36,0.7)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          )}

          {/* 4 Clickable Strata Nodes */}
          {STRATA_NODES.map((node, idx) => {
            const cx = 70 + idx * 140;
            const isSelected = focusedNode === idx;
            const isActive =
              focusedNode !== null
                ? isSelected
                : activeMode.activeLayers.includes(idx);

            return (
              <g
                key={node.num}
                onClick={() => setFocusedNode(isSelected ? null : idx)}
                className="cursor-pointer"
                style={{
                  opacity: isActive ? 1 : 0.35,
                  transition: "opacity 280ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                {isSelected && (
                  <rect
                    x={cx - 53}
                    y="29"
                    width="106"
                    height="54"
                    rx="11"
                    fill="none"
                    stroke={activeMode.accentColor}
                    strokeWidth="1"
                    strokeOpacity="0.45"
                    className="animate-telemetry-ping"
                  />
                )}
                <rect
                  x={cx - 48}
                  y="34"
                  width="96"
                  height="44"
                  rx="8"
                  fill={isActive ? "#101D33" : "#060B14"}
                  stroke={isActive ? activeMode.accentColor : "rgba(255,255,255,0.2)"}
                  strokeWidth={isSelected ? "2" : isActive ? "1.6" : "1"}
                />
                <text
                  x={cx}
                  y="52"
                  textAnchor="middle"
                  fill={isActive ? activeMode.accentColor : "#94A3B8"}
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
                  fill="#CBD5E1"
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

      {/* Live Contract / Architectural Note + Running Code & Bit Stream */}
      <div
        key={inspectedNode ? inspectedNode.num : activeMode.key}
        className="animate-spec-enter mt-3 rounded-lg bg-[#060B14]/95 border border-white/10 overflow-hidden"
      >
        {/* Scrolling Binary / Protocol Bit Stream */}
        <div className="px-3 py-1.5 border-b border-white/10 bg-[#0A1220] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee motion-reduce:animate-none font-mono text-[9px] tracking-[0.2em] text-sky-400/70">
            {[0, 1].map((dup) => (
              <span key={dup} aria-hidden={dup === 1} className="pr-8 whitespace-nowrap">
                01001110 &middot; 0x7F &middot; TLS_1.3 &middot; JWT_HS256 &middot; 10110010 &middot; RBAC_OK &middot; HTTP/3 &middot; 0xA4 &middot; SQL_TX &middot;
              </span>
            ))}
          </div>
        </div>

        <div className="px-4 py-3 leading-relaxed">
          {inspectedNode ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-sky-300">
                <span>
                  {inspectedNode.num} // {inspectedNode.label} ({inspectedNode.sub})
                </span>
                <button
                  type="button"
                  onClick={() => setFocusedNode(null)}
                  className="text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  Reset
                </button>
              </div>
              <div className="font-mono text-xs text-[#FBBF24] overflow-x-auto">
                {inspectedNode.contract}
                <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-[#FBBF24] animate-cursor-blink" />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="font-sans text-xs sm:text-sm text-[#E2E8F0]">
                <span
                  className="font-mono text-[10px] uppercase tracking-wider mr-2 font-bold"
                  style={{ color: activeMode.accentColor }}
                >
                  {activeMode.label}:
                </span>
                <span>{activeMode.note}</span>
              </div>
              <div
                key={snippetIdx}
                className="animate-spec-enter pt-2 border-t border-white/10 flex items-center gap-2 font-mono text-[11px] overflow-x-auto"
              >
                <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 text-[9px] font-bold shrink-0">
                  {LIVE_SNIPPETS[snippetIdx].lang}
                </span>
                <span className="text-emerald-300 whitespace-nowrap">
                  {LIVE_SNIPPETS[snippetIdx].code}
                  <span className="inline-block w-1.5 h-3 ml-1 align-middle bg-emerald-400 animate-cursor-blink" />
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
