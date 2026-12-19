import React from "react";
import { Link } from "react-router-dom";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const CAPABILITIES = [
  {
    num: "01",
    title: "Custom Software Engineering",
    description: "Purpose-built platforms and internal tools engineered around how your business actually operates.",
    tags: "BIZ PLATFORMS • APIS • SYSTEMS • TOOLS",
    href: "/solutions/custom-software",
  },
  {
    num: "02",
    title: "AI & Automation",
    description: "Practical automation and AI layers applied into existing workflows, with clear boundaries and human review.",
    tags: "WORKFLOWS • CLOUD AGENTS • INGESTION PIPELINES",
    href: "/solutions/ai-automation",
  },
  {
    num: "03",
    title: "Business Systems",
    description: "Operational systems for records, approvals, scheduling and reporting that replace spreadsheets and manual handoffs.",
    tags: "ERP • WMS • SCHEDULING • REPORTING",
    href: "/solutions/business-systems",
  },
  {
    num: "04",
    title: "Digital Products",
    description: "Customer-facing web and mobile products designed, built and maintained as long-lived software.",
    tags: "WEB • MOBILE • DESIGN SYSTEMS",
    href: "/solutions/digital-products",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-white py-20 sm:py-24 border-b border-[#E5E7EB] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        
        {/* Section Header (Figma reference) */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E5E7EB] mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                01 // CAPABILITIES
              </div>

              <h2
                id="capabilities-heading"
                className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#080E17] leading-[1.08] tracking-tight"
              >
                Four disciplines, one engineering standard.
              </h2>
            </div>

            <p className="font-sans text-sm sm:text-base text-[#64748B] max-w-md font-normal leading-relaxed">
              Every engagement is scoped, architectured and delivered by the same team — from the system blueprint to production release.
            </p>
          </div>
        </RevealOnScroll>

        {/* 4 Cards Grid (Figma reference) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((cap, idx) => (
            <RevealOnScroll key={cap.num} delayMs={idx * 40}>
              <Link
                to={cap.href}
                className="group h-full rounded-lg border border-[#E5E7EB] bg-white p-7 hover:border-[#D4A72C] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Docket: Number + Diagonal Arrow */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#F1F5F9] mb-5">
                    <span className="font-mono text-xs font-bold text-[#D4A72C]">
                      {cap.num}
                    </span>
                    <span className="text-sm text-[#94A3B8] group-hover:text-[#D4A72C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">
                      ↗
                    </span>
                  </div>

                  <h3 className="font-sans text-xl font-bold text-[#080E17] mb-3 group-hover:text-[#D4A72C] transition-colors">
                    {cap.title}
                  </h3>

                  <p className="font-sans text-sm text-[#64748B] leading-relaxed mb-6">
                    {cap.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F1F5F9]">
                  <span className="font-mono text-[10px] text-[#94A3B8] tracking-wider uppercase block">
                    {cap.tags}
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
