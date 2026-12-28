import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const SOLUTIONS = [
  {
    num: "01",
    tag: "PILLAR 01 // CUSTOM SOFTWARE",
    title: "Custom Software Engineering",
    desc: "Tailored enterprise applications and internal platforms engineered around your exact operational rules, domain models, and integration contracts.",
    deliverables: [
      "Domain-driven architecture & API design",
      "Strictly typed full-stack web applications",
      "Legacy system refactoring & cloud migration",
    ],
    archFocus: "Modular backends, clean separation of concerns, and full codebase ownership.",
    linkedBuild: {
      title: "STEMFUSION",
      sector: "Education Technology",
      href: "/work/stemfusion",
    },
    href: "/solutions/custom-software",
  },
  {
    num: "02",
    tag: "PILLAR 02 // APPLIED AUTOMATION",
    title: "AI & Workflow Automation",
    desc: "Deterministic workflow automation and structured AI ingestion pipelines integrated into existing operations with clear human-in-the-loop governance.",
    deliverables: [
      "Structured brief & document intake pipelines",
      "Validated Python processing & REST services",
      "Background job orchestration & audit logging",
    ],
    archFocus: "Schema-validated payloads, deterministic fallbacks, and observable execution.",
    linkedBuild: {
      title: "STEMFUSION",
      sector: "Education Technology",
      href: "/work/stemfusion",
    },
    href: "/solutions/ai-automation",
  },
  {
    num: "03",
    tag: "PILLAR 03 // OPERATIONS",
    title: "Enterprise Business Systems",
    desc: "Connected operational systems for workforce scheduling, multi-tier approvals, institutional records, and compliance reporting.",
    deliverables: [
      "Workforce roster & availability management",
      "Multi-stage approval & verification workflows",
      "Exportable audit trails & executive reporting",
    ],
    archFocus: "ACID relational integrity, row-level access policies, and predictable state transitions.",
    linkedBuild: {
      title: "Railway Concession Management System",
      sector: "Transit & Institutional",
      href: "/work/railway-concession-management",
    },
    href: "/solutions/business-systems",
  },
  {
    num: "04",
    tag: "PILLAR 04 // SECURITY & PLATFORMS",
    title: "Secure Digital Platforms",
    desc: "Role-governed client and institutional portals built with rigorous authentication, authorization boundaries, and long-term maintainability.",
    deliverables: [
      "JWT, OTP & multi-role RBAC enforcement",
      "Tamper-evident audit logs & record governance",
      "High-contrast, accessible enterprise interfaces",
    ],
    archFocus: "Zero-trust endpoint validation, encrypted sessions, and documented handover.",
    linkedBuild: {
      title: "Railway Concession Management System",
      sector: "Transit & Institutional",
      href: "/work/railway-concession-management",
    },
    href: "/solutions/digital-products",
  },
];

export default function SolutionsListPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F8F9FA] text-[#0F1725] min-h-screen select-none">
      <SEOHead
        title="Capabilities & Solutions — Enterprise Software Engineering | Nexarya"
        description="Four consulting and engineering pillars: Custom Software Engineering, AI & Workflow Automation, Enterprise Business Systems, and Secure Digital Platforms."
        canonicalPath="/solutions"
      />

      {/* Executive Deep-Navy Header */}
      <section className="relative bg-[#080E17] text-white pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99A2E]">
                <span className="w-6 h-[1px] bg-[#C99A2E]" />
                <span>CAPABILITIES &amp; SOLUTIONS</span>
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] text-white leading-[1.08] tracking-[-0.025em] font-bold mb-6">
                Software engineered for{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  enterprise operations.
                </span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] font-normal leading-relaxed max-w-2xl">
                Four focused consulting and engineering pillars. Each engagement delivers documented architecture, production-grade code, and complete IP ownership.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4-Pillar Consulting Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {SOLUTIONS.map((sol, idx) => (
              <RevealOnScroll key={sol.num} delayMs={idx * 65}>
                <div className="h-full rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs hover:border-[#C99A2E]/60 hover:-translate-y-[2px] hover:shadow-lg transition-all duration-300 ease-enterprise flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E8F0]">
                      <span className="font-mono text-xs font-bold text-[#9A7218]">
                        {sol.tag}
                      </span>
                      <Link
                        to={sol.href}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#080E17] hover:text-[#9A7218] transition-colors"
                      >
                        <span>Specification</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>

                    <h2 className="font-sans text-2xl font-bold text-[#080E17] mb-3">
                      {sol.title}
                    </h2>

                    <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                      {sol.desc}
                    </p>

                    <div className="mb-5">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                        KEY DELIVERABLES
                      </div>
                      <ul className="space-y-2">
                        {sol.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#1E293B]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#F8F9FA] border border-[#E2E8F0] mb-6">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] block mb-1">
                        ARCHITECTURAL FOCUS
                      </span>
                      <p className="font-sans text-xs text-[#334155] leading-relaxed">
                        {sol.archFocus}
                      </p>
                    </div>
                  </div>

                  {/* Linked Engagement */}
                  <div className="pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        REFERENCE ENGAGEMENT · {sol.linkedBuild.sector}
                      </div>
                      <Link
                        to={sol.linkedBuild.href}
                        className="font-sans text-sm font-bold text-[#080E17] hover:text-[#9A7218] transition-colors block truncate"
                      >
                        {sol.linkedBuild.title} &rarr;
                      </Link>
                    </div>

                    <Link
                      to={sol.href}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-[#080E17] hover:bg-[#141F30] text-white font-sans text-xs font-semibold transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <span>Explore Pillar</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Bottom CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="pt-8 border-t border-[#D4DDE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#080E17]">
                  Discuss your system requirements.
                </h3>
                <p className="font-sans text-sm text-[#475569] mt-1">
                  Share your operational scope and we will prepare an architectural engagement plan.
                </p>
              </div>

              <Link
                to="/contact"
                className="btn-brass-glow inline-flex items-center justify-center gap-2 px-6 py-3 rounded font-sans text-xs sm:text-sm font-bold shrink-0 self-start sm:self-auto"
              >
                <span>Start a Project</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
