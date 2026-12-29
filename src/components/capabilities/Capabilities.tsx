import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircleIcon } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SpotlightCard from "@/components/ui/SpotlightCard";

const PACKAGES = [
  {
    id: "websites",
    title: "Business & Corporate Websites",
    badge: "Most Requested",
    desc: "Clean, credible company websites engineered for fast loading, mobile responsiveness, and search visibility.",
    deliverables: [
      "Custom responsive UI tailored to your brand",
      "Technical SEO, canonical URLs & metadata",
      "Working contact inquiry & lead capture",
      "Cloudflare Pages / SSL deployment setup",
    ],
  },
  {
    id: "webapps",
    title: "Custom React / Full-Stack Web Apps",
    desc: "Interactive web applications built with React, Next.js, TypeScript, and clean backend APIs.",
    deliverables: [
      "Modular React / Next.js frontend architecture",
      "Typed REST APIs & relational database schemas",
      "Authentication, sessions & validation",
      "Staging previews & milestone delivery",
    ],
  },
  {
    id: "portals",
    title: "Internal Systems, Portals & APIs",
    desc: "Role-governed administrative consoles, roster tools, and approval portals replacing manual spreadsheets.",
    deliverables: [
      "Role-based access control (RBAC) & OTP/JWT",
      "Structured approval & audit log workflows",
      "CSV/PDF reporting & data export tools",
      "Spring Boot, Python, or Node.js backends",
    ],
  },
  {
    id: "hardening",
    title: "Website Redesign, Speed & Security Hardening",
    desc: "Modernize slow or outdated sites with cleaner architecture, stronger security headers, and better UX.",
    deliverables: [
      "UI/UX overhaul & mobile layout cleanup",
      "Bundle size & Core Web Vitals optimization",
      "Input validation, rate limiting & HTTPS hygiene",
      "Zero-downtime DNS & hosting migration",
    ],
  },
];

function ScopeMicroVisual({ id }: { id: string }) {
  if (id === "websites") {
    return (
      <div className="relative h-16 w-full rounded-lg bg-[#080E17] border border-white/10 overflow-hidden flex items-center justify-center px-5 mb-5">
        <div className="w-full max-w-[210px] space-y-1.5" aria-hidden="true">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-8 rounded-full bg-[#E5B53B] transition-all duration-300 ease-enterprise group-hover:w-12" />
            <span className="h-1.5 flex-1 rounded-full bg-white/15" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <span className="h-3 rounded bg-white/10 transition-colors duration-300 group-hover:bg-[#E5B53B]/25" />
            <span className="h-3 rounded bg-white/15 transition-colors duration-300 delay-75 group-hover:bg-[#E5B53B]/35" />
            <span className="h-3 rounded bg-white/10 transition-colors duration-300 delay-150 group-hover:bg-[#E5B53B]/25" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "webapps") {
    return (
      <div className="relative h-16 w-full rounded-lg bg-[#080E17] border border-white/10 overflow-hidden flex items-center justify-center px-5 mb-5">
        <div className="flex items-center gap-2.5" aria-hidden="true">
          <span className="w-6 h-6 rounded border border-[#E5B53B]/60 bg-[#E5B53B]/15 transition-transform duration-300 ease-enterprise group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="w-6 h-6 rounded border border-white/20 bg-white/10 transition-transform duration-300 delay-75 ease-enterprise group-hover:-translate-y-0.5" />
          <span className="w-6 h-6 rounded border border-[#E5B53B]/40 bg-white/5 transition-transform duration-300 delay-150 ease-enterprise group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    );
  }

  if (id === "portals") {
    return (
      <div className="relative h-16 w-full rounded-lg bg-[#080E17] border border-white/10 overflow-hidden flex items-center justify-center px-5 mb-5">
        <svg viewBox="0 0 200 28" className="w-full max-w-[200px] h-7" aria-hidden="true">
          <line x1="20" y1="14" x2="180" y2="14" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
          <line
            x1="20"
            y1="14"
            x2="180"
            y2="14"
            stroke="rgba(229,181,59,0.75)"
            strokeWidth="1.5"
            className="animate-dash-flow"
          />
          {[20, 100, 180].map((cx, i) => (
            <circle
              key={cx}
              cx={cx}
              cy="14"
              r="4.5"
              fill="#0E1624"
              stroke={i === 1 ? "#E5B53B" : "rgba(229,181,59,0.6)"}
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>
    );
  }

  // hardening: subtle radar/shield scan sweep line
  return (
    <div className="relative h-16 w-full rounded-lg bg-[#080E17] border border-white/10 overflow-hidden flex items-center justify-center px-5 mb-5">
      <div
        aria-hidden="true"
        className="w-16 h-[2px] rounded-full bg-white/15 relative overflow-hidden"
      >
        <span className="absolute inset-y-0 left-0 w-6 bg-[#E5B53B] animate-beam-travel" />
      </div>
      <div
        aria-hidden="true"
        className="ml-3 w-7 h-7 rounded-full border border-[#E5B53B]/50 flex items-center justify-center"
      >
        <span className="w-2 h-2 rounded-full bg-[#E5B53B] animate-telemetry-ping" />
      </div>
    </div>
  );
}

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#F8F9FA] py-12 sm:py-16 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brass-ink tabular-nums">
              04 / SCOPE
            </div>
            <h2
              id="capabilities-heading"
              className="font-sans text-balance text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.12] tracking-tight mb-4"
            >
              Focused engagement{" "}
              <span className="font-editorial italic font-normal text-brass-ink">
                scopes.
              </span>
            </h2>
            <p className="font-sans text-balance max-w-xl mx-auto text-sm sm:text-base text-[#475569] leading-relaxed">
              Clear deliverables with direct engineering execution and full source code ownership from day one.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Service Package Cards with Animated Micro-Visuals & Mouse-Tracking Glow */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PACKAGES.map((pkg, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            return (
              <ScrollReveal key={pkg.title} delayMs={idx * 60}>
                <SpotlightCard className="h-full rounded-xl">
                  <div className="group h-full rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs hover:shadow-md hover:border-[#C99A2E]/70 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise flex flex-col justify-between">
                    <div>
                      <ScopeMicroVisual id={pkg.id} />

                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="font-mono text-[11px] font-bold text-brass-ink tabular-nums">
                          {num}
                        </span>
                        {pkg.badge && (
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brass-ink">
                            {pkg.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-sans text-xl font-bold text-[#080E17] group-hover:text-brass-ink transition-colors mb-3">
                        {pkg.title}
                      </h3>

                      <p className="font-sans text-sm text-[#475569] leading-relaxed mb-5">
                        {pkg.desc}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {pkg.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-sans text-sm text-[#1E293B]"
                          >
                            <CheckCircleIcon
                              size={15}
                              className="text-brass-ink shrink-0 mt-0.5"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#E2E8F0]">
                      <Link
                        to="/contact"
                        className="relative z-10 inline-flex items-center gap-1.5 font-sans text-sm font-bold text-[#080E17] hover:text-brass-ink transition-colors"
                      >
                        <span className="link-brass-wipe">Discuss Scope</span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
