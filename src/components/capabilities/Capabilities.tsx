import React from "react";
import { Link } from "react-router-dom";
import {
  CodeIcon,
  GlobeIcon,
  LinkIcon,
  AiBurstIcon,
  ShieldIcon,
  CloudIcon,
  DatabaseIcon,
  CheckCircleIcon,
} from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

const SERVICES = [
  {
    title: "Custom Software",
    desc: "Tailored business applications engineered around your exact operational workflows and domain rules.",
    icon: CodeIcon,
    accent: "bg-[#080E17] text-[#E5B53B]",
    href: "/solutions/custom-software",
  },
  {
    title: "Web & Digital Platforms",
    desc: "Responsive, high-contrast web portals and product interfaces built for daily institutional use.",
    icon: GlobeIcon,
    accent: "bg-[#C99A2E]/15 text-[#9A7218]",
    href: "/solutions/digital-products",
  },
  {
    title: "APIs & Backend Systems",
    desc: "Strictly typed REST and GraphQL service layers with clear contracts and role-based access control.",
    icon: LinkIcon,
    accent: "bg-[#080E17] text-[#E5B53B]",
    href: "/solutions/custom-software",
  },
  {
    title: "AI & Workflow Automation",
    desc: "Practical automation pipelines and structured data intake with deterministic validation and review.",
    icon: AiBurstIcon,
    accent: "bg-[#C99A2E]/15 text-[#9A7218]",
    href: "/solutions/ai-automation",
  },
  {
    title: "Application Security / VAPT",
    desc: "Least-privilege RBAC, JWT/OTP authentication, parameterized queries, and vulnerability hardening.",
    icon: ShieldIcon,
    accent: "bg-[#080E17] text-[#E5B53B]",
    href: "/practice",
  },
  {
    title: "Cloud & Deployment",
    desc: "Containerized production infrastructure, CI/CD release gates, and edge hosting on modern cloud.",
    icon: CloudIcon,
    accent: "bg-[#C99A2E]/15 text-[#9A7218]",
    href: "/solutions/business-systems",
  },
  {
    title: "Database Engineering",
    desc: "Normalized PostgreSQL and MySQL schemas, row-level security, and tamper-evident audit trails.",
    icon: DatabaseIcon,
    accent: "bg-[#080E17] text-[#E5B53B]",
    href: "/solutions/business-systems",
  },
  {
    title: "QA & Reliability",
    desc: "Automated test suites, staging verification, and full documentation for long-term team handover.",
    icon: CheckCircleIcon,
    accent: "bg-[#C99A2E]/15 text-[#9A7218]",
    href: "/process",
  },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#F8F9FA] py-16 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
              OUR SERVICES
            </div>
            <h2
              id="capabilities-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.12] tracking-tight mb-4"
            >
              End-to-end IT &amp; software{" "}
              <span className="font-editorial italic font-normal text-[#9A7218]">
                capabilities.
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
              Full-lifecycle engineering services designed to modernize operations, secure critical workflows, and ship reliable software.
            </p>
          </div>
        </ScrollReveal>

        {/* Elevated Icon Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <ScrollReveal key={srv.title} delayMs={idx * 45}>
                <Link
                  to={srv.href}
                  className="group h-full rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-[#C99A2E]/60 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center mb-5 ${srv.accent} transition-transform duration-300 ease-enterprise group-hover:scale-105`}
                    >
                      <Icon size={20} />
                    </div>

                    <h3 className="font-sans text-lg font-bold text-[#080E17] mb-2 group-hover:text-[#9A7218] transition-colors">
                      {srv.title}
                    </h3>

                    <p className="font-sans text-sm text-[#475569] leading-relaxed line-clamp-2">
                      {srv.desc}
                    </p>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
