import React, { useState } from "react";

interface SystemNode {
  code: string;
  name: string;
  role: string;
  isDefaultActive?: boolean;
}

interface SystemLayer {
  name: string;
  num: string;
  nodes: SystemNode[];
}

const LAYERS: SystemLayer[] = [
  {
    name: "INTERFACE",
    num: "01",
    nodes: [
      { code: "01.01", name: "Web App", role: "High-performance client frontends" },
      { code: "01.02", name: "Operations Console", role: "Role-governed internal operations consoles", isDefaultActive: true },
      { code: "01.03", name: "Partner Client", role: "B2B client and API consumer endpoints" },
    ],
  },
  {
    name: "SERVICES",
    num: "02",
    nodes: [
      { code: "02.01", name: "Identity & Access Mgmt", role: "RBAC security boundaries and JWT auth" },
      { code: "02.02", name: "Workflow Engine", role: "State-machine-driven business processes", isDefaultActive: true },
      { code: "02.03", name: "Automation Agent", role: "Deterministic document processing pipelines" },
    ],
  },
  {
    name: "DATA",
    num: "03",
    nodes: [
      { code: "03.01", name: "Relational Schemas", role: "Strict typed schemas with ACID compliance", isDefaultActive: true },
      { code: "03.02", name: "Event Stream", role: "Synchronous mutation and audit logs" },
      { code: "03.03", name: "File Storage", role: "Encrypted object and document stores" },
    ],
  },
  {
    name: "INFRA",
    num: "04",
    nodes: [
      { code: "04.01", name: "Edge & CDN", role: "Global DNS routing and edge caching" },
      { code: "04.02", name: "Container Runtime", role: "Immutable containerized deployment environments", isDefaultActive: true },
      { code: "04.03", name: "Observability", role: "Continuous telemetry and health probes" },
    ],
  },
];

export default function SystemMapMatrix() {
  const [activeCode, setActiveCode] = useState<string>("01.02");

  // Lookup active node info
  let activeNode: SystemNode = LAYERS[0].nodes[1];
  for (const layer of LAYERS) {
    const found = layer.nodes.find((n) => n.code === activeCode);
    if (found) {
      activeNode = found;
      break;
    }
  }

  return (
    <div className="w-full max-w-[560px] mx-auto select-none">
      <div className="rounded-lg border border-white/10 bg-[#0C121D] p-5 sm:p-6 shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
        
        {/* Top Header Docket */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/10 mb-4 font-mono text-[11px]">
          <span className="text-[#94A3B8] font-semibold tracking-wider">
            01 // SYSTEM MAP
          </span>
          <span className="text-[#E5B53B] font-bold tracking-wider">
            4 LAYERS | DETERMINISTIC
          </span>
        </div>

        {/* 4 Layers Grid */}
        <div className="space-y-3.5">
          {LAYERS.map((layer) => (
            <div key={layer.name} className="flex items-center gap-3">
              {/* Layer Label on Left */}
              <div className="w-16 shrink-0 font-mono text-[10px] text-[#64748B] uppercase tracking-wider flex items-center gap-1">
                <span>0{layer.num}</span>
                <span className="hidden sm:inline">/</span>
                <span className="truncate">{layer.name}</span>
              </div>

              {/* 3 Node Boxes */}
              <div className="grid grid-cols-3 gap-2 flex-1">
                {layer.nodes.map((node) => {
                  const isSelected = activeCode === node.code;
                  const isGoldDefault = node.isDefaultActive;

                  return (
                    <button
                      key={node.code}
                      onClick={() => setActiveCode(node.code)}
                      className={`text-left p-2.5 rounded border transition-all relative group ${
                        isSelected
                          ? "bg-[#182234] border-[#E5B53B] shadow-[0_0_12px_rgba(229,181,59,0.25)] ring-1 ring-[#E5B53B]/50"
                          : isGoldDefault
                          ? "bg-[#101726] border-[#D4A72C]/70 text-[#F8F9FA] hover:border-[#E5B53B]"
                          : "bg-[#0E1522] border-white/10 text-[#94A3B8] hover:border-white/25 hover:text-[#F8F9FA]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[9px] text-[#64748B]">
                          {node.code}
                        </span>
                        {(isSelected || isGoldDefault) && (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E5B53B] animate-pulse" />
                        )}
                      </div>
                      <div className="font-sans text-[11px] sm:text-xs font-semibold leading-tight line-clamp-1 text-[#F8F9FA]">
                        {node.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Active Node Role Inspector Docket */}
        <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px]">
          <div className="flex items-center gap-2">
            <span className="text-[#E5B53B] font-bold">{activeNode.code}</span>
            <span className="text-white font-medium">{activeNode.name}:</span>
            <span className="text-[#94A3B8] font-sans text-xs">{activeNode.role}</span>
          </div>
          <span className="text-[#10B981] text-[10px] uppercase font-bold shrink-0">
            ● VERIFIED
          </span>
        </div>

        {/* Bottom Footer Bar (From Figma reference) */}
        <div className="mt-3.5 pt-2.5 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-[#64748B]">
          <span>— TYPED SCHEMAS</span>
          <span>•</span>
          <span>SAFE DEFAULTS</span>
          <span>•</span>
          <span className="text-[#E5B53B]">CI/CD VERIFIED</span>
        </div>

      </div>
    </div>
  );
}
