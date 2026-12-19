import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const PILLARS = [
  {
    num: "01",
    title: "Custom Software Engineering",
    description:
      "Tailored enterprise platforms and internal portals built around your exact operational rules and domain boundaries.",
    deliverables: [
      "Domain-driven system architecture",
      "Typed REST & GraphQL service layers",
      "Legacy system modernization",
    ],
    focus: "MODULAR BACKENDS • HIGH MAINTAINABILITY",
    href: "/solutions/custom-software",
  },
  {
    num: "02",
    title: "AI & Workflow Automation",
    description:
      "Deterministic workflow automation and structured AI pipelines embedded into existing operations with human review.",
    deliverables: [
      "Structured intake & document parsing",
      "Validated Python orchestration services",
      "Automated background workers",
    ],
    focus: "HUMAN-IN-THE-LOOP • AUDITABLE PIPELINES",
    href: "/solutions/ai-automation",
  },
  {
    num: "03",
    title: "Enterprise Business Systems",
    description:
      "Connected operational systems for approvals, workforce rosters, records management, and compliance reporting.",
    deliverables: [
      "Multi-role verification & approval engines",
      "Workforce scheduling & roster platforms",
      "Real-time audit logs & CSV/PDF reporting",
    ],
    focus: "ACID PERSISTENCE • OPERATIONAL CLARITY",
    href: "/solutions/business-systems",
  },
  {
    num: "04",
    title: "Secure Digital Platforms",
    description:
      "Client-facing web applications and institutional portals engineered with strict access control and long-term governance.",
    deliverables: [
      "JWT, OTP & role-based access control",
      "Row-level data isolation & security gates",
      "Accessible, responsive product interfaces",
    ],
    focus: "RBAC GOVERNANCE • PRODUCTION SECURITY",
    href: "/solutions/digital-products",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#F8F9FA] py-14 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D4DDE6] mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
                01 // ADVISORY &amp; ENGINEERING CAPABILITIES
              </div>
              <h2
                id="capabilities-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#080E17] leading-[1.1] tracking-tight"
              >
                Four pillars,{" "}
                <span className="font-editorial italic font-normal text-[#9A7218]">
                  one engineering standard.
                </span>
              </h2>
            </div>

            <p className="font-sans text-sm sm:text-base text-[#475569] max-w-md leading-relaxed">
              Every engagement is scoped, architected, and delivered with clear technical accountability from blueprint to production handover.
            </p>
          </div>
        </RevealOnScroll>

        {/* 4-Pillar Consulting Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => (
            <RevealOnScroll key={pillar.num} delayMs={idx * 65}>
              <Link
                to={pillar.href}
                className="group h-full rounded-xl border border-[#D4DDE6] bg-white p-7 hover:border-[#C99A2E]/60 hover:-translate-y-[2px] hover:shadow-lg transition-all duration-300 ease-enterprise flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0] mb-5">
                    <span className="font-mono text-xs font-bold text-[#9A7218]">
                      PILLAR {pillar.num}
                    </span>
                    <ArrowRight
                      size={14}
                      className="text-[#64748B] group-hover:text-[#9A7218] group-hover:translate-x-1 transition-all duration-300 ease-enterprise"
                    />
                  </div>

                  <h3 className="font-sans text-xl font-bold text-[#080E17] mb-3 group-hover:text-[#9A7218] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="font-sans text-sm text-[#475569] leading-relaxed mb-5">
                    {pillar.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {pillar.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-sans text-xs text-[#1E293B]"
                      >
                        <span className="w-1 h-1 rounded-full bg-[#C99A2E] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0]">
                  <span className="font-mono text-[10px] font-semibold text-[#64748B] tracking-wider uppercase block">
                    {pillar.focus}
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
