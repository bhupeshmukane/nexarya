import React, { useEffect, useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface EditorFile {
  id: string;
  filename: string;
  lang: string;
  lines: { tokens: { text: string; color: string }[] }[];
  serverLogs: { tag: string; tagColor: string; message: string }[];
}

const EDITOR_FILES: EditorFile[] = [
  {
    id: "ts",
    filename: "authGate.ts",
    lang: "TypeScript",
    lines: [
      {
        tokens: [
          { text: "export async function ", color: "text-sky-300" },
          { text: "verifySession", color: "text-[#FBBF24]" },
          { text: "(token: string) {", color: "text-[#E2E8F0]" },
        ],
      },
      {
        tokens: [
          { text: "  const ", color: "text-sky-300" },
          { text: "claims", color: "text-white" },
          { text: " = ", color: "text-[#94A3B8]" },
          { text: "await ", color: "text-sky-300" },
          { text: "jwt.verify(token, ", color: "text-[#E2E8F0]" },
          { text: "EDGE_KEY", color: "text-emerald-300" },
          { text: ");", color: "text-[#E2E8F0]" },
        ],
      },
      {
        tokens: [
          { text: "  if ", color: "text-sky-300" },
          { text: "(!claims.otpVerified) ", color: "text-[#E2E8F0]" },
          { text: "throw new ", color: "text-sky-300" },
          { text: "AuthError", color: "text-[#FBBF24]" },
          { text: "();", color: "text-[#E2E8F0]" },
        ],
      },
      {
        tokens: [
          { text: "  return ", color: "text-sky-300" },
          { text: "{ actorId: claims.sub, role: claims.role };", color: "text-emerald-300" },
        ],
      },
      {
        tokens: [{ text: "}", color: "text-[#E2E8F0]" }],
      },
    ],
    serverLogs: [
      { tag: "EDGE", tagColor: "text-sky-300", message: "TLS 1.3 handshake verified · edge-bom" },
      { tag: "AUTH", tagColor: "text-[#FBBF24]", message: "JWT signature + OTP claim validated" },
      { tag: "RBAC", tagColor: "text-emerald-300", message: "Role policy matched: STAFF_VERIFIER" },
      { tag: "HTTP", tagColor: "text-sky-300", message: "200 OK · session context forwarded" },
    ],
  },
  {
    id: "java",
    filename: "ConcessionService.java",
    lang: "Spring Boot",
    lines: [
      {
        tokens: [
          { text: "@Transactional", color: "text-[#FBBF24]" },
        ],
      },
      {
        tokens: [
          { text: "public ", color: "text-sky-300" },
          { text: "PassRecord ", color: "text-emerald-300" },
          { text: "approvePass(Long id, Actor officer) {", color: "text-[#E2E8F0]" },
        ],
      },
      {
        tokens: [
          { text: "  var ", color: "text-sky-300" },
          { text: "req = repo.lockById(id).orElseThrow();", color: "text-[#E2E8F0]" },
        ],
      },
      {
        tokens: [
          { text: "  req.transition(", color: "text-[#E2E8F0]" },
          { text: "Status.APPROVED", color: "text-emerald-300" },
          { text: ", officer.id());", color: "text-[#E2E8F0]" },
        ],
      },
      {
        tokens: [
          { text: "  return ", color: "text-sky-300" },
          { text: "auditLedger.append(req);", color: "text-[#FBBF24]" },
        ],
      },
      {
        tokens: [{ text: "}", color: "text-[#E2E8F0]" }],
      },
    ],
    serverLogs: [
      { tag: "API", tagColor: "text-sky-300", message: "POST /api/v1/concessions/approve" },
      { tag: "LOCK", tagColor: "text-[#FBBF24]", message: "Row lock acquired on concession record" },
      { tag: "STATE", tagColor: "text-emerald-300", message: "Transitioned: PENDING -> APPROVED" },
      { tag: "MYSQL", tagColor: "text-sky-300", message: "Committed append-only audit_ledger row" },
    ],
  },
  {
    id: "sql",
    filename: "audit_ledger.sql",
    lang: "SQL",
    lines: [
      {
        tokens: [
          { text: "CREATE TABLE ", color: "text-sky-300" },
          { text: "audit_ledger (", color: "text-[#FBBF24]" },
        ],
      },
      {
        tokens: [
          { text: "  id ", color: "text-[#E2E8F0]" },
          { text: "BIGINT PRIMARY KEY AUTO_INCREMENT,", color: "text-emerald-300" },
        ],
      },
      {
        tokens: [
          { text: "  entity_id ", color: "text-[#E2E8F0]" },
          { text: "VARCHAR(64) NOT NULL,", color: "text-sky-300" },
        ],
      },
      {
        tokens: [
          { text: "  actor_role ", color: "text-[#E2E8F0]" },
          { text: "VARCHAR(32) NOT NULL,", color: "text-[#FBBF24]" },
        ],
      },
      {
        tokens: [
          { text: "  created_at ", color: "text-[#E2E8F0]" },
          { text: "TIMESTAMP DEFAULT CURRENT_TIMESTAMP", color: "text-emerald-300" },
        ],
      },
      {
        tokens: [{ text: ");", color: "text-[#E2E8F0]" }],
      },
    ],
    serverLogs: [
      { tag: "DB", tagColor: "text-sky-300", message: "Schema verified · relational constraints OK" },
      { tag: "INDEX", tagColor: "text-[#FBBF24]", message: "B-Tree lookup on entity_id ready" },
      { tag: "WRITE", tagColor: "text-emerald-300", message: "Parameterized insert executed safely" },
      { tag: "SYNC", tagColor: "text-sky-300", message: "Audit trail persisted & queryable" },
    ],
  },
];

export default function EngineeringConsoleSection() {
  const [fileIdx, setFileIdx] = useState(0);
  const [activeLine, setActiveLine] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeFile = EDITOR_FILES[fileIdx] || EDITOR_FILES[0];

  useEffect(() => {
    setActiveLine(0);
  }, [fileIdx]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || paused) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveLine((prev) => (prev + 1) % activeFile.lines.length);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [paused, activeFile.lines.length]);

  const activeLogIdx = activeLine % activeFile.serverLogs.length;

  return (
    <section
      aria-labelledby="console-heading"
      className="relative bg-[#0B1220] text-white py-16 sm:py-20 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-30"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-300 tabular-nums">
                02B / LIVE CODE &amp; SERVER RUNTIME
              </div>
              <h2
                id="console-heading"
                className="font-sans text-balance text-3xl sm:text-4xl font-bold text-white leading-[1.12] tracking-tight"
              >
                Clean code,{" "}
                <span className="font-editorial italic font-normal text-luminous-gradient">
                  predictable servers.
                </span>
              </h2>
            </div>
            <p className="font-sans text-sm sm:text-base text-[#94A3B8] max-w-md leading-relaxed">
              Inspect how typed TypeScript gates, transactional Java services, and relational SQL schemas execute together in production.
            </p>
          </div>
        </ScrollReveal>

        {/* 2-Screen IDE + Live Server Terminal Split */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Screen: Interactive IDE Code Editor */}
          <ScrollReveal className="lg:col-span-7">
            <div className="relative h-full rounded-2xl border border-sky-400/25 bg-[#060B14]/95 shadow-[0_24px_70px_rgba(2,132,199,0.14)] overflow-hidden flex flex-col">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-sky-400/90 to-transparent animate-beam-travel"
              />

              {/* IDE Tab Bar */}
              <div className="px-4 py-3 border-b border-white/10 bg-[#0A111F] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>

                <div role="tablist" aria-label="Source Files" className="flex flex-wrap gap-1.5">
                  {EDITOR_FILES.map((file, idx) => {
                    const selected = idx === fileIdx;
                    return (
                      <button
                        key={file.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setFileIdx(idx)}
                        className={`px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                          selected
                            ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                            : "text-[#94A3B8] hover:text-white border border-transparent"
                        }`}
                      >
                        {file.filename}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Code Lines with Active Execution Highlight */}
              <div className="p-4 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto flex-1">
                {activeFile.lines.map((line, idx) => {
                  const isCurrent = idx === activeLine;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveLine(idx)}
                      className={`flex items-start gap-4 px-2.5 py-1 rounded transition-colors duration-200 cursor-pointer ${
                        isCurrent
                          ? "bg-sky-400/12 border-l-2 border-sky-400"
                          : "border-l-2 border-transparent hover:bg-white/[0.03]"
                      }`}
                    >
                      <span className="text-[#475569] select-none tabular-nums w-5 text-right shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="whitespace-pre">
                        {line.tokens.map((tok, tIdx) => (
                          <span key={tIdx} className={tok.color}>
                            {tok.text}
                          </span>
                        ))}
                        {isCurrent && (
                          <span className="inline-block w-1.5 h-3.5 ml-1 align-middle bg-sky-400 animate-cursor-blink" />
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* IDE Status Footer */}
              <div className="px-4 py-2 border-t border-white/10 bg-[#0A111F] flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
                <span>{activeFile.lang} &middot; UTF-8</span>
                <span className="text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {paused ? "INSPECTING" : "LIVE TRACE"}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Screen: Animated Server Cluster + Execution Log */}
          <ScrollReveal delayMs={80} className="lg:col-span-5">
            <div className="relative h-full rounded-2xl border border-white/10 bg-[#060B14]/95 shadow-xl overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-white/10 bg-[#0A111F] flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FBBF24]">
                  SERVER // EXECUTION STREAM
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/25 font-mono text-[9px] text-emerald-300">
                  ONLINE
                </span>
              </div>

              {/* Animated Server Rack / Node Packet SVG */}
              <div className="px-4 pt-5 pb-3 border-b border-white/10 bg-[#080F1C]">
                <svg
                  viewBox="0 0 360 64"
                  className="w-full h-16"
                  fill="none"
                  aria-label="Server request pipeline"
                >
                  <line
                    x1="44"
                    y1="32"
                    x2="316"
                    y2="32"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="2"
                  />
                  <line
                    x1="44"
                    y1="32"
                    x2="316"
                    y2="32"
                    stroke="#38BDF8"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    className="animate-dash-flow"
                  />
                  <circle cx="44" cy="32" r="3.5" fill="#34D399" className="animate-transit-dot" />

                  {[
                    { x: 44, label: "CLIENT", color: "#38BDF8" },
                    { x: 135, label: "EDGE", color: "#FBBF24" },
                    { x: 225, label: "SERVER", color: "#38BDF8" },
                    { x: 316, label: "SQL DB", color: "#34D399" },
                  ].map((node) => (
                    <g key={node.label}>
                      <rect
                        x={node.x - 28}
                        y="14"
                        width="56"
                        height="36"
                        rx="6"
                        fill="#0A111F"
                        stroke={node.color}
                        strokeOpacity="0.65"
                        strokeWidth="1.4"
                      />
                      <text
                        x={node.x}
                        y="35"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="8.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="700"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Live Stepping Server Logs */}
              <div className="p-4 sm:p-5 space-y-2 font-mono text-[11px] flex-1">
                {activeFile.serverLogs.map((log, lIdx) => {
                  const isActiveLog = lIdx === activeLogIdx;
                  return (
                    <div
                      key={log.message}
                      className={`flex items-start gap-2.5 px-3 py-2 rounded-lg border transition-all duration-200 ${
                        isActiveLog
                          ? "bg-sky-500/12 border-sky-400/40 text-white"
                          : "bg-[#0A111F]/60 border-white/5 text-[#64748B]"
                      }`}
                    >
                      <span className={`font-bold shrink-0 ${isActiveLog ? log.tagColor : "text-[#475569]"}`}>
                        [{log.tag}]
                      </span>
                      <span className="leading-snug">{log.message}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
