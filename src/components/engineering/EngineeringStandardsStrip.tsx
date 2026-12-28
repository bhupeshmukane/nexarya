import React from "react";
import {
  CodeIcon,
  TrendingUpIcon,
  ShieldIcon,
  CloudIcon,
} from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

const STANDARDS = [
  {
    title: "Fast Modern Builds",
    desc: "React, Next.js, and typed APIs engineered for clean responsiveness.",
    icon: CodeIcon,
  },
  {
    title: "SEO & Performance Ready",
    desc: "Semantic markup, canonical URLs, and lean production bundles.",
    icon: TrendingUpIcon,
  },
  {
    title: "Security-Minded Engineering",
    desc: "Role-based access gates, JWT/OTP auth, and safe data handling.",
    icon: ShieldIcon,
  },
  {
    title: "End-to-End Launch & DNS/SSL",
    desc: "Domain routing, Cloudflare SSL, deployment, and full handover.",
    icon: CloudIcon,
  },
];

export default function EngineeringStandardsStrip() {
  return (
    <section
      aria-label="Engineering Standards"
      className="bg-white py-10 sm:py-12 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A7218] tabular-nums">
          01 / CAPABILITIES
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STANDARDS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delayMs={idx * 50}>
                <div className="flex items-start gap-3.5 p-4 rounded-xl border border-[#E2E8F0] bg-[#F8F9FA]">
                  <div className="w-9 h-9 rounded-lg bg-[#080E17] text-[#E5B53B] flex items-center justify-center shrink-0">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h2 className="font-sans text-sm font-bold text-[#080E17]">
                      {item.title}
                    </h2>
                    <p className="font-sans text-xs text-[#475569] leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
