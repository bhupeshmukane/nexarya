import React from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  IconDirectSenior,
  IconCodeOwnership,
  IconMilestoneDelivery,
} from "@/components/ui/AtelierIcons";

const PILLARS = [
  {
    num: "01",
    tag: "SENIOR CRAFT",
    title: "Direct Senior Engineers",
    description: "Collaborate directly with the engineers designing your architecture and committing verified code.",
    icon: IconDirectSenior,
  },
  {
    num: "02",
    tag: "FULL OWNERSHIP",
    title: "100% Code & IP Transfer",
    description: "Complete ownership of every schema, repository, and deployment manifest with zero vendor lock-in.",
    icon: IconCodeOwnership,
  },
  {
    num: "03",
    tag: "ACCOUNTABILITY",
    title: "Verifiable Staging Demos",
    description: "Progress is demonstrated through functioning staging environments against concrete acceptance criteria.",
    icon: IconMilestoneDelivery,
  },
];

export default function StudioIntroduction() {
  return (
    <section
      id="about-studio"
      aria-labelledby="studio-intro-heading"
      className="blueprint-grid-light relative bg-[#F0F3F6] py-16 sm:py-20 border-b border-[#D4DDE6] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <RevealOnScroll>
          <div className="max-w-3xl mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59A3D]" />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C59A3D]">
                // 01 / STUDIO FOUNDATION
              </span>
            </div>

            <h2
              id="studio-intro-heading"
              className="font-sans-primary text-2xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#0A121D] leading-tight tracking-tight"
            >
              Software as an operational asset.
              <span className="font-editorial-serif italic font-normal text-[#C59A3D] block sm:inline ml-2">
                Not disposable code.
              </span>
            </h2>

            <p className="mt-3 font-sans text-sm sm:text-base text-[#475569] font-normal leading-relaxed max-w-xl">
              Independent engineering studio based in Mumbai. We build high-durability platforms designed for zero operational friction.
            </p>
          </div>
        </RevealOnScroll>

        {/* 3 Visual Rounded Cards with Bespoke Icon Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <RevealOnScroll key={pillar.num} delayMs={idx * 50}>
                <div className="h-full rounded-2xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs hover:border-[#C59A3D]/70 hover:shadow-md transition-all flex flex-col justify-between group">
                  <div>
                    {/* Top Row: Icon Badge & Number */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-full bg-[#F8F9FA] border border-[#D4DDE6] flex items-center justify-center group-hover:border-[#C59A3D]/60 transition-colors">
                        <IconComponent size={24} accent="#C59A3D" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#8D9CAA]">
                        {pillar.num} // {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-sans-primary text-lg sm:text-xl font-bold text-[#0A121D] mb-2.5 group-hover:text-[#C59A3D] transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F0F3F6] flex items-center justify-between font-mono text-[10px] text-[#8D9CAA]">
                    <span>STATUS: GUARANTEED</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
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
