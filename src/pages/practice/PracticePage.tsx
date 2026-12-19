import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import SEOHead from "@/components/seo/SEOHead";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const PILLARS = [
  {
    num: "01",
    title: "Architecture Before Code",
    tagline: "System context, boundaries, and failure modes mapped upfront.",
    description:
      "Every build begins with explicit system boundaries, schema design, and dataflow modeling. We eliminate architectural uncertainty before a single line of production code is written.",
    deliverables: ["System Context Map", "Interface Contract Definitions", "Component Boundary Specification"],
  },
  {
    num: "02",
    title: "Security by Default",
    tagline: "Least-privilege access, managed secrets, and zero implicit trust.",
    description:
      "Security is not a final checklist item; it is enforced across every layer. From server-evaluated RBAC gates and cryptographic ingress to strict timing-safe comparisons and parameterized queries.",
    deliverables: ["Role-Based Access Control (RBAC)", "HMAC Webhook Ingress Validation", "Parameterized SQL Defense"],
  },
  {
    num: "03",
    title: "Typed, Tested & Reviewed",
    tagline: "Strict typing and automated testing on every commit.",
    description:
      "Every commit to the main branch passes rigorous automated unit tests, strict TypeScript compilation, and comprehensive peer review to guarantee deterministic execution in production.",
    deliverables: ["End-to-End TypeScript Validation", "Automated Regression Test Suites", "Branch Protection & CI Verification"],
  },
  {
    num: "04",
    title: "Documented for Handover",
    tagline: "Your internal team owns 100% of the code and documentation.",
    description:
      "We design software for long-term operational durability. When we deliver a system, your team receives complete architecture decision records (ADRs), runbooks, and zero vendor lock-in.",
    deliverables: ["Architecture Decision Records (ADRs)", "Deployment & Recovery Runbooks", "Complete Source & Schema IP Transfer"],
  },
  {
    num: "05",
    title: "Observable in Production",
    tagline: "Telemetry, health probes, and structured audit logs.",
    description:
      "Systems are built with deep operational observability. Structured audit journals, error logging, and latency metrics provide full visibility into runtime performance before issues surface to users.",
    deliverables: ["Synchronous Mutation Audit Trails", "Health Probes & Telemetry Monitors", "Runtime Error Instrumentation"],
  },
  {
    num: "06",
    title: "Integrates, Not Replaces",
    tagline: "Extending your existing infrastructure without forcing rewrites.",
    description:
      "We build modular architectures designed to interface cleanly with your existing relational databases, third-party APIs, and legacy operational systems rather than demanding risky full rewrites.",
    deliverables: ["API Gateway Orchestration", "Relational Database Extensions", "Backward-Compatible Data Pipelines"],
  },
];

export default function PracticePage() {
  return (
    <div className="bg-[#F8F9FA] min-h-screen text-[#080E17] select-none">
      <SEOHead
        title="Engineering Practice — NEXARYA"
        description="Our engineering standards, architectural principles, security practices, and delivery philosophy."
        canonicalPath="/practice"
      />

      {/* Header Banner */}
      <section className="relative bg-[#080E17] text-white pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-6 font-mono text-[11px] text-[#C99A2E] uppercase tracking-[0.2em]">
              <span className="w-6 h-[1px] bg-[#C99A2E]" />
              <span>ENGINEERING PRACTICE // STANDARDS</span>
            </div>
            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-[-0.025em] text-white mb-6">
              Engineering discipline.{" "}
              <span className="font-editorial italic font-normal text-[#E5B53B]">
                Held to one standard.
              </span>
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#CBD5E1] leading-relaxed max-w-2xl">
              We treat software engineering as a documented, verifiable discipline. Below are the six operational standards governing architecture, security, and handover.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Engineering Pillars */}
      <section className="py-16 sm:py-24 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PILLARS.map((p, idx) => (
            <RevealOnScroll key={p.num} delayMs={idx * 40}>
              <div className="rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs hover:border-[#C99A2E] hover:shadow-lg transition-all duration-200 h-full flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-bold text-[#9A7218] pb-4 mb-5 border-b border-[#E2E8F0]">
                    {p.num} // PRINCIPLE
                  </div>
                  <h2 className="font-sans text-xl font-bold text-[#080E17] mb-2">
                    {p.title}
                  </h2>
                  <div className="font-sans text-xs text-[#9A7218] font-semibold mb-4">
                    {p.tagline}
                  </div>
                  <p className="font-sans text-sm text-[#475569] leading-relaxed mb-6">
                    {p.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] space-y-2 font-mono text-xs text-[#080E17]">
                  {p.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
                      <span className="text-[11px] text-[#334155]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-[#080E17] text-white py-20 border-t border-white/10 select-none">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h3 className="font-serif text-3xl sm:text-4xl text-white mb-2">
              Ready to review your system architecture?
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#94A3B8]">
              Speak directly with our senior systems engineers. No outsourced teams or delegate layers.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3.5 bg-[#E5B53B] hover:bg-[#F3C44E] text-[#080E17] font-sans text-sm font-bold rounded flex items-center gap-2 transition-all shrink-0"
          >
            <span>Start a Project</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
}
