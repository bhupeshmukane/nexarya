import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  MonogramBadge,
  VisualStemfusionSchematic,
  VisualRailwaySchematic,
} from "@/components/ui/AtelierIcons";

const PRACTICE_PROJECTS = [
  {
    code: "CASE 01",
    badge: "SF",
    domain: "STEM EDUCATION",
    title: "STEMFUSION Learning Portal",
    subtitle: "Modular Curriculum Progression Platform",
    description: "Multi-device portal engineered for interactive STEM lesson progression and partner inquiry routing.",
    highlights: ["Interactive Catalog", "Optimistic State", "Inquiry Routing"],
    schematic: VisualStemfusionSchematic,
    href: "/work/stemfusion",
  },
  {
    code: "CASE 02",
    badge: "RC",
    domain: "TRANSIT ADMINISTRATION",
    title: "Railway Concession Management",
    subtitle: "Role-Governed Institutional Verification System",
    description: "Administrative console replacing physical queues with role-governed verification and immutable audit logs.",
    highlights: ["RBAC Security Gates", "Audit Journal", "ACID Compliance"],
    schematic: VisualRailwaySchematic,
    href: "/work/railway-concession-management",
  },
];

export default function EngineeringInPractice() {
  return (
    <section
      id="work"
      aria-labelledby="practice-heading"
      className="blueprint-grid-light relative bg-white py-16 sm:py-20 border-b border-[#D4DDE6] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#D4DDE6] mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C59A3D]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C59A3D]">
                  // 03 / PRODUCTION SYSTEMS
                </span>
              </div>

              <h2
                id="practice-heading"
                className="font-sans-primary text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0A121D] leading-tight tracking-tight"
              >
                Engineering in practice.
                <span className="font-editorial-serif font-normal italic text-[#C59A3D] ml-2 block sm:inline">
                  Deployed and verified in production.
                </span>
              </h2>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0A121D] hover:text-[#C59A3D] transition-colors shrink-0"
            >
              <span>All Systems</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Minimalist Aayu-style Rounded Case Cards with Custom Architecture Schematics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PRACTICE_PROJECTS.map((proj, idx) => {
            const SchematicComponent = proj.schematic;
            return (
              <RevealOnScroll key={proj.code} delayMs={idx * 50}>
                <div className="h-full rounded-2xl border border-[#D4DDE6] bg-[#F8F9FA] p-7 sm:p-8 hover:border-[#C59A3D]/70 hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    {/* Top Docket: Monogram Badge + Domain Chip */}
                    <div className="flex items-center justify-between pb-4 border-b border-[#D4DDE6] mb-5">
                      <div className="flex items-center gap-3">
                        <MonogramBadge letters={proj.badge} size="sm" />
                        <span className="font-mono text-xs font-bold text-[#C59A3D]">
                          {proj.code}
                        </span>
                      </div>

                      <span className="px-2.5 py-1 rounded-full bg-white border border-[#D4DDE6] font-mono text-[10px] font-semibold text-[#64748B] uppercase tracking-wider">
                        {proj.domain}
                      </span>
                    </div>

                    {/* Custom Vector Schematic Frame */}
                    <div className="mb-5">
                      <SchematicComponent />
                    </div>

                    <h3 className="font-sans-primary text-xl sm:text-2xl font-bold text-[#0A121D] mb-1.5 group-hover:text-[#C59A3D] transition-colors">
                      {proj.title}
                    </h3>
                    
                    <div className="font-sans text-xs text-[#64748B] font-medium mb-3">
                      {proj.subtitle}
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed mb-5">
                      {proj.description}
                    </p>

                    {/* Visual Verified Highlight Chips */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.highlights.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D4DDE6] font-mono text-[11px] text-[#0A121D]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#D4DDE6] flex items-center justify-between">
                    <Link
                      to={proj.href}
                      className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#0A121D] group-hover:text-[#C59A3D] transition-colors uppercase tracking-wider"
                    >
                      <span>Inspect Technical Case</span>
                      <ArrowRight size={12} />
                    </Link>
                    <span className="font-mono text-[10px] text-[#8D9CAA]">
                      PRODUCTION VERIFIED
                    </span>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

      </div>
    </section>
  );
}
