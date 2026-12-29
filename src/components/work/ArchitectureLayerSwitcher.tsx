import React, { useState } from "react";

export interface ArchitectureLayerNote {
  key: "frontend" | "api" | "data";
  label: string;
  title: string;
  stack: string;
  notes: string[];
}

export default function ArchitectureLayerSwitcher({
  layers,
}: {
  layers: ArchitectureLayerNote[];
}) {
  const [activeKey, setActiveKey] = useState<ArchitectureLayerNote["key"]>(
    layers[0]?.key || "frontend"
  );

  const activeIdx = Math.max(
    0,
    layers.findIndex((l) => l.key === activeKey)
  );
  const activeLayer = layers[activeIdx] || layers[0];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveKey(layers[(idx + 1) % layers.length].key);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveKey(layers[(idx - 1 + layers.length) % layers.length].key);
    }
  };

  return (
    <div className="mb-10 rounded-xl border border-[#D4DDE6] bg-white p-6 sm:p-8 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E2E8F0]">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brass-ink block mb-1">
            INTERACTIVE ARCHITECTURE BREAKDOWN
          </span>
          <h3 className="font-sans text-lg font-bold text-[#080E17]">
            Inspect Layer Responsibilities
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Architecture Layers"
          className="inline-flex flex-wrap gap-1.5 p-1 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0]"
        >
          {layers.map((layer, idx) => {
            const selected = layer.key === activeKey;
            return (
              <button
                key={layer.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveKey(layer.key)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  selected
                    ? "bg-[#080E17] text-[#E5B53B] shadow-2xs"
                    : "text-[#475569] hover:text-[#080E17]"
                }`}
              >
                {layer.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={activeLayer.key}
        role="tabpanel"
        className="animate-spec-enter grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
      >
        <div className="md:col-span-5 space-y-2">
          <div className="font-mono text-xs font-bold text-brass-ink uppercase tracking-wider">
            {activeLayer.label}
          </div>
          <h4 className="font-sans text-xl font-bold text-[#080E17]">
            {activeLayer.title}
          </h4>
          <div className="font-mono text-xs text-[#475569] pt-1">
            {activeLayer.stack}
          </div>
        </div>

        <div className="md:col-span-7 space-y-2.5">
          {activeLayer.notes.map((note) => (
            <div
              key={note}
              className="flex items-start gap-2.5 px-4 py-3 rounded-lg bg-[#F8F9FA] border border-[#E2E8F0] font-sans text-sm text-[#1E293B]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-2 shrink-0" />
              <span>{note}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
