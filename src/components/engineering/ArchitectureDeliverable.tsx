import React, { useState } from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const LIFECYCLE_NODES = [
  {
    num: "01",
    name: "Client",
    subtext: "Web & mobile interface endpoints",
    rule: "Optimistic state & typed schemas",
  },
  {
    num: "02",
    name: "API Gateway",
    subtext: "Rate-limiting and auth gateway",
    rule: "Strict JSON schema validation & CORS",
    isHighlighted: true,
  },
  {
    num: "03",
    name: "Domain Services",
    subtext: "Validated, typed interfaces",
    rule: "Deterministic business state machines",
  },
  {
    num: "04",
    name: "Persistence",
    subtext: "Strict prepared parameter queries",
    rule: "ACID transactions & immutable audit log",
  },
];

const DELIVERABLES = [
  { name: "System context map", code: "DOC 01" },
  { name: "Data model & integration contracts", code: "DOC 02" },
  { name: "Deployment & security plan", code: "DOC 03" },
];

export default function ArchitectureDeliverable() {
  const [selectedNode, setSelectedNode] = useState(1); // API Gateway by default

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="relative bg-[#080E17] py-20 sm:py-28 border-b border-white/10 select-none overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 lg:gap-16 items-center">
          
          {/* Left Column (Figma reference) */}
          <div>
            <RevealOnScroll>
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                05 // ARCHITECTURE
              </div>

              <h2
                id="architecture-heading"
                className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#F8F9FA] leading-[1.08] tracking-tight"
              >
                Architecture is a deliverable, not a by-product.
              </h2>

              <p className="mt-5 max-w-md font-sans text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                Before one line of production code, you receive a reviewed blueprint of how the system fits your existing stack.
              </p>

              {/* 3 Document Deliverables */}
              <div className="mt-8 space-y-3">
                {DELIVERABLES.map((doc) => (
                  <div
                    key={doc.code}
                    className="p-3.5 rounded border border-white/10 bg-white/5 flex items-center justify-between text-sm"
                  >
                    <span className="font-sans font-semibold text-[#F8F9FA]">
                      {doc.name}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#E5B53B]">
                      {doc.code}
                    </span>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Request Lifecycle Blueprint Card (Figma reference) */}
          <RevealOnScroll delayMs={120}>
            <div className="rounded-lg border border-white/10 bg-[#0C121D] p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              
              {/* Header */}
              <div className="flex items-center justify-between pb-3.5 border-b border-white/10 mb-6 font-mono text-[11px]">
                <span className="text-[#94A3B8] uppercase tracking-wider">
                  BLUEPRINT // REQUEST LIFECYCLE
                </span>
                <span className="text-[#E5B53B] font-bold">
                  VERIFIED PIPELINE
                </span>
              </div>

              {/* Horizontal Nodes Flow */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative mb-6">
                {LIFECYCLE_NODES.map((node, i) => {
                  const isSelected = selectedNode === i;
                  return (
                    <button
                      key={node.num}
                      onClick={() => setSelectedNode(i)}
                      className={`text-left p-3 rounded border transition-all ${
                        isSelected
                          ? "bg-[#182234] border-[#E5B53B] ring-1 ring-[#E5B53B]/50"
                          : node.isHighlighted
                          ? "bg-[#101726] border-[#D4A72C]/70"
                          : "bg-[#0E1522] border-white/10 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5 font-mono text-[10px]">
                        <span className="text-[#64748B]">{node.num}</span>
                        {(isSelected || node.isHighlighted) && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E5B53B]" />
                        )}
                      </div>
                      <div className="font-sans text-xs sm:text-sm font-bold text-[#F8F9FA] mb-1">
                        {node.name}
                      </div>
                      <div className="font-sans text-[11px] text-[#94A3B8] leading-tight line-clamp-2">
                        {node.subtext}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Inspection Box */}
              <div className="p-4 rounded border border-white/10 bg-white/3 font-sans text-xs">
                <div className="flex items-center justify-between mb-1 text-[11px] font-mono">
                  <span className="text-[#E5B53B] font-bold">
                    SPECIFICATION // {LIFECYCLE_NODES[selectedNode].num} {LIFECYCLE_NODES[selectedNode].name.toUpperCase()}
                  </span>
                  <span className="text-[#10B981] font-bold">● ACTIVE CONTRACT</span>
                </div>
                <div className="text-[#CBD5E1] font-medium">
                  {LIFECYCLE_NODES[selectedNode].rule}
                </div>
              </div>

            </div>
          </RevealOnScroll>

        </div>
      </div>
    </section>
  );
}
