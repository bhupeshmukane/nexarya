import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const SOLUTIONS = [
  {
    num: "01",
    tag: "CORE ENGINEERING",
    title: "Custom Software Engineering",
    desc: "Business platforms and internal tools engineered around your exact operational rules, data contracts, and security boundaries.",
    deliverables: [
      "Role-based Auth & RBAC portals",
      "Typed REST & GraphQL APIs",
      "Audit-logged transactional backends",
    ],
    linkedBuild: {
      title: "Railway Concession Management System",
      stack: "Spring Boot • React • MySQL • JWT/OTP",
      href: "/work/railway-concession-management",
    },
    href: "/solutions/custom-software",
  },
  {
    num: "02",
    tag: "INTELLIGENT WORKFLOWS",
    title: "AI & Automation",
    desc: "Deterministic workflow automation and structured AI ingestion layers integrated into existing operations with human-in-the-loop review.",
    deliverables: [
      "Automated document & brief intake",
      "Validated Python processing pipelines",
      "Background workers & queue orchestration",
    ],
    linkedBuild: {
      title: "BriefReady",
      stack: "React • Python • REST API • PostgreSQL",
      href: "/work/briefready",
    },
    href: "/solutions/ai-automation",
  },
  {
    num: "03",
    tag: "OPERATIONAL INFRASTRUCTURE",
    title: "Business Systems",
    desc: "Connected internal systems for scheduling, institutional approvals, records management, and reporting that replace brittle spreadsheets.",
    deliverables: [
      "Workforce & shift roster engines",
      "Row-level security & multi-role dashboards",
      "Real-time operational reporting & exports",
    ],
    linkedBuild: {
      title: "DataStraw Roster",
      stack: "Next.js • TypeScript • Supabase • PostgreSQL",
      href: "/work/datastraw-roster",
    },
    href: "/solutions/business-systems",
  },
  {
    num: "04",
    tag: "CLIENT-FACING PLATFORMS",
    title: "Digital Products",
    desc: "Responsive web applications and curriculum or SaaS platforms designed for clarity, sub-second navigation, and long-term maintainability.",
    deliverables: [
      "Interactive catalogs & user portals",
      "Accessible, mobile-first design systems",
      "Modular full-stack product architecture",
    ],
    linkedBuild: {
      title: "STEMFUSION",
      stack: "React • Python • Flask • MySQL",
      href: "/work/stemfusion",
    },
    href: "/solutions/digital-products",
  },
];

export default function SolutionsListPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F8F5EE] text-[#141B26] min-h-screen select-none">
      <SEOHead
        title="Solutions — Custom Software & Business Systems | Nexarya"
        description="We design and build custom software, internal portals, workflow automation, and digital platforms around the way your business actually operates."
        canonicalPath="/solutions"
      />

      {/* Clean Dark-Navy Typographic Header */}
      <section className="relative bg-[#080E17] text-white pt-32 sm:pt-40 lg:pt-44 pb-14 sm:pb-20 border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-white/10 bg-[#0C1420] mb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5B53B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5B53B]" />
                <span>OUR SOLUTIONS // CAPABILITIES</span>
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] text-white leading-[1.06] tracking-[-0.025em] font-bold mb-6">
                Software built around{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  real operations.
                </span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] font-normal leading-relaxed max-w-2xl">
                Four focused engineering disciplines. Every engagement pairs clear architectural deliverables with production-ready code owned 100% by your team.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Structured Bento Capability Cards with Deliverables + Linked Real Build */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {SOLUTIONS.map((sol, idx) => (
              <RevealOnScroll key={sol.num} delayMs={idx * 40}>
                <div className="h-full rounded-2xl border border-[#D4DDE6] bg-white p-6 sm:p-8 shadow-sm hover:border-[#C99A2E] transition-colors flex flex-col justify-between">
                  <div>
                    {/* Top Metadata */}
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E8F0]">
                      <span className="font-mono text-xs font-bold text-[#9A7218]">
                        {sol.num} // {sol.tag}
                      </span>
                      <Link
                        to={sol.href}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0F1725] hover:text-[#9A7218] transition-colors"
                      >
                        <span>Spec</span>
                        <ArrowRight size={12} />
                      </Link>
                    </div>

                    <h2 className="font-sans text-2xl sm:text-[1.65rem] font-bold text-[#0F1725] mb-3">
                      {sol.title}
                    </h2>

                    <p className="font-sans text-sm sm:text-base text-[#394352] leading-relaxed mb-6">
                      {sol.desc}
                    </p>

                    {/* Concrete Deliverables */}
                    <div className="mb-6">
                      <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                        CONCRETE DELIVERABLES
                      </div>
                      <ul className="space-y-2">
                        {sol.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#17202B]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Linked Real Build */}
                  <div className="pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                        LINKED PRODUCTION BUILD
                      </div>
                      <Link
                        to={sol.linkedBuild.href}
                        className="font-sans text-sm font-bold text-[#0F1725] hover:text-[#9A7218] transition-colors block truncate"
                      >
                        {sol.linkedBuild.title} &rarr;
                      </Link>
                      <div className="font-mono text-[10px] text-[#475569] mt-0.5 truncate">
                        {sol.linkedBuild.stack}
                      </div>
                    </div>

                    <Link
                      to={sol.href}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-[#0F1725] hover:bg-[#172436] text-white font-sans text-xs font-semibold transition-colors shrink-0 self-start sm:self-auto"
                    >
                      <span>Explore Scope</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Restrained Bottom CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="pt-8 border-t border-[#DED7C9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#0F1725]">
                  Discuss your system requirements.
                </h3>
                <p className="font-sans text-sm text-[#4A5363] mt-1">
                  Tell us what you are building and we will scope the architecture with you.
                </p>
              </div>

              <Link
                to="/contact"
                className="btn-brass-glow inline-flex items-center justify-center gap-2 px-5 py-3 rounded font-sans text-xs sm:text-sm font-bold shrink-0 self-start sm:self-auto"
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
