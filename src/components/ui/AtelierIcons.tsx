import React from "react";

interface AtelierIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  className?: string;
  accent?: string;
}

/**
 * Bespoke Visual Icon & Diagram Suite for NEXARYA
 * Designed around precision engineering, architectural geometry, and editorial poise.
 * Inspired by Aayu's airy, circular badges and TransformerZ's technical crispness.
 */

// 1. Direct Senior Engineers (Interlocking drafting calipers / precision nodes)
export function IconDirectSenior({ size = 24, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.25" />
      <path d="M12 4v4m0 8v4M4 12h4m8 0h4" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.4" />
      <circle cx="12" cy="12" r="4.5" stroke={accent} strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" fill={accent} />
    </svg>
  );
}

// 2. 100% IP & Code Ownership (Vault / Cryptographic Token / Bracket Seal)
export function IconCodeOwnership({ size = 24, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.3" />
      <path d="M8 9.5L5.5 12L8 14.5M16 9.5l2.5 2.5-2.5 2.5" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 8.5l-2 7" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}

// 3. Milestone Delivery / Verification (Reticle / Radar Pulse / Target)
export function IconMilestoneDelivery({ size = 24, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.25" />
      <path d="M12 7v5l3 2" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2" fill={accent} />
      <path d="M21 12a9 9 0 0 1-9 9" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" />
    </svg>
  );
}

// 4. Custom Software (Modular Architecture Blocks)
export function IconCustomSoftware({ size = 28, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} {...props}>
      <rect x="3.5" y="3.5" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <rect x="15.5" y="3.5" width="9" height="9" rx="2" stroke={accent} strokeWidth="1.5" />
      <rect x="3.5" y="15.5" width="9" height="9" rx="2" stroke={accent} strokeWidth="1.5" />
      <rect x="15.5" y="15.5" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" fillOpacity="0.5" />
      <circle cx="20" cy="8" r="1.5" fill={accent} />
      <circle cx="8" cy="20" r="1.5" fill={accent} />
      <circle cx="20" cy="20" r="1.5" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

// 5. AI & Automation (Algorithmic Processing Pipeline / Neural Nodes)
export function IconAIAutomation({ size = 28, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} {...props}>
      <circle cx="7" cy="14" r="3.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
      <circle cx="21" cy="7" r="3" stroke={accent} strokeWidth="1.5" />
      <circle cx="21" cy="21" r="3" stroke={accent} strokeWidth="1.5" />
      <path d="M10.5 14h3.5m0 0l4-5.5m-4 5.5l4 5.5" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="14" r="1.5" fill={accent} />
    </svg>
  );
}

// 6. Business Systems (Relational Data Schema / High-Integrity Ledger)
export function IconBusinessSystems({ size = 28, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} {...props}>
      <ellipse cx="14" cy="7" rx="9" ry="3.5" stroke={accent} strokeWidth="1.5" />
      <path d="M5 7v7c0 1.93 4.03 3.5 9 3.5s9-1.57 9-3.5V7" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.4" />
      <path d="M5 14v7c0 1.93 4.03 3.5 9 3.5s9-1.57 9-3.5v-7" stroke={accent} strokeWidth="1.5" />
      <line x1="14" y1="10.5" x2="14" y2="14" stroke={accent} strokeWidth="1.25" strokeDasharray="1 2" />
    </svg>
  );
}

// 7. Digital Products (Ergonomic Interactive Canvas)
export function IconDigitalProducts({ size = 28, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} {...props}>
      <rect x="3.5" y="4.5" width="21" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" />
      <path d="M9 23.5h10M14 19.5v4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="7" cy="8" r="1" fill={accent} />
      <circle cx="10" cy="8" r="1" fill="currentColor" fillOpacity="0.4" />
      <circle cx="13" cy="8" r="1" fill="currentColor" fillOpacity="0.4" />
      <path d="M7 12.5h14M7 15.5h8" stroke={accent} strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.75" />
    </svg>
  );
}

// 8. Tier: Client Experience
export function IconTierClient({ size = 20, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} {...props}>
      <rect x="2.5" y="3.5" width="15" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M6.5 16.5h7M10 13.5v3" stroke={accent} strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="5.5" cy="6.5" r="0.75" fill={accent} />
    </svg>
  );
}

// 9. Tier: API Gateway & Auth
export function IconTierGateway({ size = 20, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} {...props}>
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2 2" />
      <path d="M6 10h8m-3-3l3 3-3 3" stroke={accent} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// 10. Tier: Domain State Logic
export function IconTierDomain({ size = 20, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} {...props}>
      <path d="M10 2.5l6.5 4v7L10 17.5 3.5 13.5v-7L10 2.5z" stroke={accent} strokeWidth="1.25" />
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

// 11. Tier: Persistence & Ledger
export function IconTierPersistence({ size = 20, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} {...props}>
      <ellipse cx="10" cy="5" rx="6.5" ry="2.5" stroke={accent} strokeWidth="1.25" />
      <path d="M3.5 5v5c0 1.38 2.91 2.5 6.5 2.5s6.5-1.12 6.5-2.5V5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M3.5 10v5c0 1.38 2.91 2.5 6.5 2.5s6.5-1.12 6.5-2.5v-5" stroke={accent} strokeWidth="1.25" />
    </svg>
  );
}

// 12. Tier: Cloud Infrastructure
export function IconTierCloud({ size = 20, className = "", accent = "#C59A3D", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} {...props}>
      <rect x="2.5" y="3.5" width="15" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.25" />
      <rect x="2.5" y="11.5" width="15" height="5" rx="1.5" stroke={accent} strokeWidth="1.25" />
      <circle cx="5.5" cy="6" r="0.75" fill="currentColor" />
      <circle cx="5.5" cy="14" r="0.75" fill={accent} />
    </svg>
  );
}

// 13. Micro Location Pin
export function IconLocationPin({ size = 14, className = "", ...props }: AtelierIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} {...props}>
      <path
        d="M8 1.5C5.51 1.5 3.5 3.51 3.5 6c0 3.75 4.5 8.5 4.5 8.5s4.5-4.75 4.5-8.5c0-2.49-2.01-4.5-4.5-4.5z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="8" cy="6" r="1.75" fill="currentColor" />
    </svg>
  );
}

// 14. Monogram Badge Component (Aayu-style circular badge)
export function MonogramBadge({
  letters,
  className = "",
  size = "md",
}: {
  letters: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "w-8 h-8 text-[11px]",
    md: "w-11 h-11 text-xs",
    lg: "w-14 h-14 text-sm",
  }[size];

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full bg-[#0C1420] text-[#F8F9FA] font-mono font-bold border border-[#C59A3D]/40 shadow-xs select-none ${sizeClasses} ${className}`}
    >
      <span className="tracking-wider">{letters}</span>
    </div>
  );
}

// 15. Bespoke Visual Schematic: STEMFUSION (Educational Architecture)
export function VisualStemfusionSchematic({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full h-32 rounded-xl bg-gradient-to-br from-[#0C1420] to-[#142032] border border-white/10 p-4 overflow-hidden select-none flex items-center justify-between ${className}`}>
      {/* Background blueprint coordinate grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: "radial-gradient(#C59A3D 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
      
      {/* Left Node: Catalog Index */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/20 flex items-center justify-center text-[#C59A3D]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        </div>
        <span className="font-mono text-[9px] text-[#8D9CAA] mt-1.5 uppercase">Modular Index</span>
      </div>

      {/* Connecting Data Bus Line */}
      <div className="relative z-10 flex-1 mx-3 flex items-center justify-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C59A3D]/60 to-transparent relative">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#C59A3D] animate-ping" />
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#C59A3D]" />
        </div>
      </div>

      {/* Center Node: Progress Engine */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-[#080E17] border border-[#C59A3D]/70 flex items-center justify-center text-[#C59A3D] shadow-sm">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="8" strokeOpacity="0.4" />
            <path d="M12 8v4l3 3" strokeLinecap="round" />
          </svg>
        </div>
        <span className="font-mono text-[9px] text-[#F8F9FA] font-bold mt-1.5 uppercase">Progression Engine</span>
      </div>

      {/* Connecting Data Bus Line */}
      <div className="relative z-10 flex-1 mx-3 flex items-center justify-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C59A3D]/60 to-transparent" />
      </div>

      {/* Right Node: Inquiry Stream */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/20 flex items-center justify-center text-[#C59A3D]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </div>
        <span className="font-mono text-[9px] text-[#8D9CAA] mt-1.5 uppercase">Telemetry Out</span>
      </div>
    </div>
  );
}

// 16. Bespoke Visual Schematic: Railway Concession Management (Security & Transit Ledger)
export function VisualRailwaySchematic({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full h-32 rounded-xl bg-gradient-to-br from-[#0C1420] to-[#142032] border border-white/10 p-4 overflow-hidden select-none flex items-center justify-between ${className}`}>
      {/* Background blueprint coordinate grid */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: "radial-gradient(#C59A3D 1px, transparent 1px)", backgroundSize: "16px 16px" }} />

      {/* Left Node: Student Verification Ingress */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/20 flex items-center justify-center text-[#C59A3D]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="18" y1="8" x2="23" y2="8" />
            <line x1="18" y1="12" x2="23" y2="12" />
          </svg>
        </div>
        <span className="font-mono text-[9px] text-[#8D9CAA] mt-1.5 uppercase">Applicant RBAC</span>
      </div>

      {/* Connecting Data Bus Line */}
      <div className="relative z-10 flex-1 mx-3 flex items-center justify-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C59A3D]/60 to-transparent relative">
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-400" />
        </div>
      </div>

      {/* Center Node: Immutable Audit Journal */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-[#080E17] border border-[#C59A3D]/70 flex items-center justify-center text-[#C59A3D] shadow-sm">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="font-mono text-[9px] text-[#F8F9FA] font-bold mt-1.5 uppercase">Immutable Audit Gate</span>
      </div>

      {/* Connecting Data Bus Line */}
      <div className="relative z-10 flex-1 mx-3 flex items-center justify-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#C59A3D]/60 to-transparent" />
      </div>

      {/* Right Node: ACID SQLite WAL */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/20 flex items-center justify-center text-[#C59A3D]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
          </svg>
        </div>
        <span className="font-mono text-[9px] text-[#8D9CAA] mt-1.5 uppercase">ACID Journal</span>
      </div>
    </div>
  );
}

// 17. Studio Architectural Emblem (Aayu-inspired central emblem)
export function StudioEmblem({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className={className}>
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
      <circle cx="24" cy="24" r="16" stroke="#C59A3D" strokeWidth="1.25" strokeDasharray="3 3" />
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M24 2v6m0 32v6M2 24h6m32 0h6" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" />
      <path d="M20 20l8 8m0-8l-8 8" stroke="#C59A3D" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2" fill="#C59A3D" />
    </svg>
  );
}

// 18. Signature Aayu-style Line Drawing Trace: Signal Pulse to Verified Code Syntax
export function AtelierSignalTrace({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 44"
      className={`h-9 w-auto text-[#8D9CAA] select-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Input signal frequency wave */}
      <path d="M2 22h42l6-10 8 20 8-28 7 24 5-6h32" strokeOpacity="0.35" />
      
      {/* Transformation Node */}
      <circle cx="114" cy="22" r="3" fill="#C59A3D" stroke="#C59A3D" />
      <path d="M117 22h16" stroke="#C59A3D" strokeDasharray="2 2" />
      
      {/* Verified Code Output Syntax: </> in Warm Brass */}
      <g className="text-[#C59A3D]" stroke="#C59A3D">
        <path d="M144 12l-9 10 9 10" />
        <path d="M158 9l-7 26" />
        <path d="M165 12l9 10-9 10" />
      </g>
      
      {/* Verified execution line */}
      <path d="M182 22h94" strokeOpacity="0.35" />
      <circle cx="276" cy="22" r="2" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
}
