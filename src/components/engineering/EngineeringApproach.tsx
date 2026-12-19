import React, { useState } from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  IconTierClient,
  IconTierGateway,
  IconTierDomain,
  IconTierPersistence,
  IconTierCloud,
} from "@/components/ui/AtelierIcons";

const ARCH_TIERS = [
  {
    tier: "TIER 01",
    name: "Client Experience",
    metric: "Sub-40ms",
    spec: "React 19 frontends engineered for optimistic state and zero layout shift.",
    contract: "Accessible Ergonomics",
    icon: IconTierClient,
  },
  {
    tier: "TIER 02",
    name: "API Gateway",
    metric: "< 12ms",
    spec: "Strict ingress boundaries with JSON schema payload validation and rate limits.",
    contract: "Timing-Safe Ingress",
    icon: IconTierGateway,
  },
  {
    tier: "TIER 03",
    name: "Domain Engine",
    metric: "Deterministic",
    spec: "Role-governed permission gates and immutable state machine business rules.",
    contract: "RBAC Security",
    icon: IconTierDomain,
  },
  {
    tier: "TIER 04",
    name: "Relational Ledger",
    metric: "ACID WAL",
    spec: "Transactional durability with synchronous audit logging and prepared SQL.",
    contract: "Audit Journal",
    icon: IconTierPersistence,
  },
  {
    tier: "TIER 05",
    name: "Cloud Edge",
    metric: "99.9% Uptime",
    spec: "Containerized deployments, automated health checks, and continuous telemetry.",
    contract: "Container CI/CD",
    icon: IconTierCloud,
  },
];

const SECURITY_CONTRACTS = [
  {
    title: "Server-Side RBAC Enforcement",
    summary: "Strict role validation before route execution with typed user security contexts.",
    status: "ENFORCED",
  },
  {
    title: "Timing-Safe HMAC Ingress",
    summary: "Cryptographic hash verification eliminating side-channel analysis vulnerabilities.",
    status: "VERIFIED",
  },
  {
    title: "Synchronous Mutation Audit",
    summary: "Structured audit journals recorded synchronously within transaction boundaries.",
    status: "COMMITTED",
  },
  {
    title: "Parameterized SQL Defense",
    summary: "Zero dynamic string concatenation. Parameterized prepared queries only.",
    status: "SECURED",
  },
];

export default function EngineeringApproach() {
  const [activeIdx, setActiveIdx] = useState(2); // default to Domain Engine

  return (
    <section
      id="engineering"
      aria-labelledby="engineering-heading"
      className="blueprint-grid-dark relative bg-[#080E17] py-16 sm:py-20 border-b border-white/10 select-none overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <RevealOnScroll>
          <div className="max-w-3xl mb-12 sm:mb-14">
            <div className="mb-2.5 inline-flex items-center gap-2 font-mono text-xs text-[#C59A3D] uppercase tracking-[0.2em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59A3D]" />
              <span>// 04 / ARCHITECTURAL RIGOR</span>
            </div>

            <h2
              id="engineering-heading"
              className="font-sans-primary text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#F8F9FA] leading-tight tracking-tight"
            >
              Architecture by design.
              <span className="font-editorial-serif font-normal italic text-[#C59A3D] ml-2 block sm:inline">
                5-tier topology &amp; verified contracts.
              </span>
            </h2>

            <p className="mt-3 font-sans text-xs sm:text-sm text-[#8D9CAA] font-normal leading-relaxed max-w-xl">
              Every system is engineered across five explicit boundaries. Clean interfaces, verifiable contracts, and zero hidden dependencies.
            </p>
          </div>
        </RevealOnScroll>

        {/* 2-Column Visual Architecture Layout (Zero Walls of Code) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
          
          {/* Left: 5-Tier Interactive Topology */}
          <div className="space-y-3">
            {ARCH_TIERS.map((t, idx) => {
              const IconComponent = t.icon;
              const isSelected = activeIdx === idx;
              return (
                <RevealOnScroll key={t.tier} delayMs={idx * 30}>
                  <button
                    onClick={() => setActiveIdx(idx)}
                    className={`w-full text-left rounded-2xl p-5 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      isSelected
                        ? "bg-[#111C2B] border-[#C59A3D] shadow-[0_4px_20px_rgba(197,154,61,0.15)]"
                        : "bg-[#0C1420] border-white/10 hover:border-white/25 hover:bg-[#0F1826]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                          isSelected
                            ? "bg-[#C59A3D]/15 border-[#C59A3D] text-[#C59A3D]"
                            : "bg-white/5 border-white/10 text-[#8D9CAA]"
                        }`}
                      >
                        <IconComponent size={22} accent={isSelected ? "#C59A3D" : "#8D9CAA"} />
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-[11px] font-bold text-[#C59A3D]">
                            {t.tier}
                          </span>
                          <span className="text-white/30 text-xs">•</span>
                          <span className="font-sans text-sm sm:text-base font-bold text-[#F8F9FA]">
                            {t.name}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-[#8D9CAA] max-w-md">
                          {t.spec}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                      <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono text-[10px] text-[#C59A3D]">
                        {t.metric}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>
                  </button>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Right: Verified Security Protocol Dockets (Visual Cards) */}
          <RevealOnScroll delayMs={100}>
            <div className="rounded-2xl border border-white/10 bg-[#0C1420] p-6 sm:p-7 shadow-lg">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-5 font-mono text-xs">
                <span className="font-bold text-[#C59A3D] uppercase tracking-wider">
                  VERIFIED SECURITY CONTRACTS
                </span>
                <span className="text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-500/10">
                  ALL PASSING
                </span>
              </div>

              <div className="space-y-4">
                {SECURITY_CONTRACTS.map((contract, i) => (
                  <div
                    key={contract.title}
                    className="p-4 rounded-xl border border-white/5 bg-white/3 hover:border-[#C59A3D]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="font-sans text-sm font-bold text-[#F8F9FA]">
                        {contract.title}
                      </h4>
                      <span className="font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-[#C59A3D]">
                        {contract.status}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-[#8D9CAA] leading-relaxed">
                      {contract.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-[#8D9CAA]">
                <span>REPOSITORY TRANSPARENCY</span>
                <span>AUDIT READY // 2026</span>
              </div>
            </div>
          </RevealOnScroll>

        </div>

      </div>
    </section>
  );
}
