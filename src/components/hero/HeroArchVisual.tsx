import React from "react";

/**
 * Signature Editorial Arch Visual for NEXARYA
 * Directly inspired by Aayu's iconic arched poster visual language:
 * - Arched silhouette (rounded-t-[160px] rounded-b-2xl)
 * - Deep obsidian navy canvas with warm brass ambient glow
 * - Concentric precision CAD coordinate rings & telemetry reticles
 * - Editorial typography: studio mark, Sanskrit/Hindi etymology or transliteration, and motto
 */
export default function HeroArchVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px] select-none">
      {/* Outer ambient glow behind the arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-t-[180px] rounded-b-3xl bg-[#C59A3D]/15 blur-2xl transition-opacity duration-1000"
      />

      {/* The Iconic Arched Editorial Poster Container */}
      <div className="relative overflow-hidden rounded-t-[160px] rounded-b-2xl border border-white/15 bg-gradient-to-b from-[#090F19] via-[#0C1523] to-[#060A10] p-6 pt-16 sm:pt-20 pb-12 shadow-[0_24px_60px_rgba(8,14,23,0.3)]">
        
        {/* Concentric Architectural Drafting Arcs (SVG) */}
        <svg
          viewBox="0 0 400 480"
          className="absolute inset-0 h-full w-full pointer-events-none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle background coordinate grid */}
          <defs>
            <radialGradient id="archGlow" cx="50%" cy="85%" r="65%">
              <stop offset="0%" stopColor="#C59A3D" stopOpacity="0.45" />
              <stop offset="40%" stopColor="#C59A3D" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#C59A3D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="horizonGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E0BD68" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#C59A3D" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#8A6B1E" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Warm base illumination */}
          <rect x="0" y="0" width="400" height="480" fill="url(#archGlow)" />

          {/* Concentric arcs rising from the base */}
          <g stroke="#C59A3D" strokeWidth="1" strokeOpacity="0.25">
            <circle cx="200" cy="420" r="80" strokeDasharray="3 3" />
            <circle cx="200" cy="420" r="130" />
            <circle cx="200" cy="420" r="180" strokeDasharray="4 4" strokeOpacity="0.3" />
            <circle cx="200" cy="420" r="230" strokeOpacity="0.2" />
            <circle cx="200" cy="420" r="280" strokeDasharray="2 4" strokeOpacity="0.15" />
            <circle cx="200" cy="420" r="330" strokeOpacity="0.1" />
          </g>

          {/* Vertical & radial coordinate lines */}
          <line x1="200" y1="40" x2="200" y2="420" stroke="#C59A3D" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
          <line x1="60" y1="420" x2="340" y2="420" stroke="#C59A3D" strokeWidth="1" strokeOpacity="0.35" />

          {/* Precision telemetry crosshairs */}
          <g stroke="#C59A3D" strokeWidth="1.25" strokeOpacity="0.4">
            <path d="M195 90h10M200 85v10" />
            <path d="M110 240h8M114 236v8" />
            <path d="M290 240h8M294 236v8" />
          </g>

          {/* Glowing Horizon Sun Arc at the Bottom (Aayu signature) */}
          <ellipse cx="200" cy="430" rx="100" ry="60" fill="url(#horizonGlow)" />
          <ellipse cx="200" cy="430" rx="70" ry="40" fill="#FFE29A" fillOpacity="0.85" filter="blur(4px)" />
        </svg>

        {/* Foreground Editorial Studio Content */}
        <div className="relative z-10 flex flex-col items-center text-center">
          
          {/* Eyebrow Label */}
          <div className="mb-6 flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#C59A3D] font-semibold">
              नाम • THE NAME
            </span>
          </div>

          {/* Devanagari & Latin Studio Brandmark (like Aayu's "आयु") */}
          <div className="my-4">
            <div className="font-sans text-4xl sm:text-5xl font-black tracking-tight text-[#F8F9FA] drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
              नेक्सार्य
            </div>
            <div className="mt-2 font-mono text-sm sm:text-base font-bold uppercase tracking-[0.3em] text-[#C59A3D]">
              NEXARYA
            </div>
          </div>

          {/* Editorial Italic Subtitle (Aayu style) */}
          <div className="mt-3 font-editorial-serif text-sm sm:text-base italic text-[#CBD5E1] tracking-wide">
            beyond build • precision systems
          </div>

          {/* Micro Telemetry Badges (Floating on bottom arc) */}
          <div className="mt-16 sm:mt-20 pt-6 flex flex-col items-center gap-2 font-mono text-[10px] text-[#8D9CAA]">
            <div className="flex items-center gap-3">
              <span className="text-[#C59A3D] font-semibold">18.9220° N</span>
              <span>•</span>
              <span className="text-[#C59A3D] font-semibold">72.8347° E</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0C1523]/80 border border-white/10 text-[#F8F9FA]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>DETERMINISTIC // 2026</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
