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
    boundary: "DNS/SSL → Edge",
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
    boundary: "React → REST → SQL",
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
    boundary: "RBAC → Audit Log",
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
    boundary: "Audit → Hardened Build",
    desc: "Modernize slow or outdated sites with cleaner architecture, stronger security headers, and better UX.",
    deliverables: [
      "UI/UX overhaul & mobile layout cleanup",
      "Bundle size & Core Web Vitals optimization",
      "Input validation, rate limiting & HTTPS hygiene",
      "Zero-downtime DNS & hosting migration",
    ],
  },
];

const SCOPE_HEADER_TAGS: Record<string, string> = {
  websites: "EDGE · CLOUDFLARE",
  webapps: "APP · TYPESCRIPT",
  portals: "RBAC · AUDIT",
  hardening: "SEC · HARDENED",
};

function ScopeMicroVisual({ id }: { id: string }) {
  return (
    <div
      aria-hidden="true"
      className="relative rounded-lg bg-[#060B14] border border-sky-400/20 mb-5 overflow-hidden"
    >
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-35" />
      <div className="pointer-events-none absolute top-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent animate-beam-travel" />

      {/* Mini Window Chrome Strip */}
      <div className="relative z-10 px-3 py-1.5 border-b border-white/10 bg-[#0A111F]/80 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#FBBF24]" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[9px] tracking-[0.16em] text-sky-300/90">
          {SCOPE_HEADER_TAGS[id] || "SYSTEM"}
        </span>
      </div>

      <div className="relative z-10 h-14 flex items-center px-4">

      {id === "websites" && (
        <svg viewBox="0 0 280 44" className="relative z-10 w-full h-10" fill="none">
          <rect x="6" y="6" width="84" height="32" rx="4" stroke="#38BDF8" strokeOpacity="0.55" />
          <line x1="14" y1="15" x2="54" y2="15" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="14" y1="24" x2="76" y2="24" stroke="#94A3B8" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
          <line x1="14" y1="30" x2="62" y2="30" stroke="#94A3B8" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
          <path d="M98 22 H178" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
          <rect x="184" y="10" width="90" height="24" rx="4" fill="#0B1628" stroke="#34D399" strokeOpacity="0.6" />
          <circle cx="196" cy="22" r="3" fill="#34D399" className="animate-pulse" />
          <text x="206" y="25" fill="#A7F3D0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            EDGE · TLS
          </text>
        </svg>
      )}

      {id === "webapps" && (
        <svg viewBox="0 0 280 44" className="relative z-10 w-full h-10" fill="none">
          <rect x="8" y="9" width="64" height="26" rx="4" fill="#0B1628" stroke="#38BDF8" strokeOpacity="0.6" />
          <text x="40" y="25" textAnchor="middle" fill="#BAE6FD" fontSize="8.5" fontFamily="JetBrains Mono, monospace">UI</text>
          <path d="M76 22 H108" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
          <rect x="112" y="9" width="64" height="26" rx="4" fill="#0B1628" stroke="#FBBF24" strokeOpacity="0.6" />
          <text x="144" y="25" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">REST</text>
          <path d="M180 22 H212" stroke="#34D399" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
          <rect x="216" y="9" width="56" height="26" rx="4" fill="#0B1628" stroke="#34D399" strokeOpacity="0.6" />
          <text x="244" y="25" textAnchor="middle" fill="#A7F3D0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">SQL</text>
        </svg>
      )}

      {id === "portals" && (
        <svg viewBox="0 0 280 44" className="relative z-10 w-full h-10" fill="none">
          <circle cx="26" cy="22" r="9" fill="#0B1628" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="26" cy="22" r="3" fill="#38BDF8" />
          <path d="M38 22 H128" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
          <rect x="132" y="10" width="76" height="24" rx="4" fill="#0B1628" stroke="#FBBF24" strokeOpacity="0.65" />
          <text x="170" y="25" textAnchor="middle" fill="#FDE68A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">RBAC GATE</text>
          <path d="M212 22 H244" stroke="#34D399" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
          <circle cx="256" cy="22" r="9" fill="#0B1628" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="256" cy="22" r="3" fill="#34D399" />
        </svg>
      )}

      {id === "hardening" && (
        <svg viewBox="0 0 280 44" className="relative z-10 w-full h-10" fill="none">
          <rect x="8" y="8" width="264" height="28" rx="5" fill="#0B1628" stroke="#34D399" strokeOpacity="0.35" />
          <circle cx="26" cy="22" r="4" fill="#34D399" className="animate-pulse" />
          <line x1="40" y1="18" x2="144" y2="18" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeDasharray="6 4" className="animate-dash-flow" />
          <line x1="40" y1="26" x2="112" y2="26" stroke="#94A3B8" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          <text x="256" y="25" textAnchor="end" fill="#34D399" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            VERIFIED
          </text>
        </svg>
      )}
      </div>
    </div>
  );
}

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="relative bg-[#F4F7FB] py-14 sm:py-18 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-700 tabular-nums">
              04 / SCOPE &amp; BOUNDARIES
            </div>
            <h2
              id="capabilities-heading"
              className="font-sans text-balance text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.12] tracking-tight mb-4"
            >
              Focused engagement{" "}
              <span className="font-editorial italic font-normal text-luminous-light">
                scopes.
              </span>
            </h2>
            <p className="font-sans text-balance max-w-xl mx-auto text-sm sm:text-base text-[#475569] leading-relaxed">
              Clear deliverables with explicit integration boundaries and full source code ownership from day one.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Interactive Stack Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PACKAGES.map((pkg, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            return (
              <ScrollReveal key={pkg.title} delayMs={idx * 60}>
                <SpotlightCard className="h-full rounded-xl">
                  <div className="group h-full rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs hover:shadow-xl hover:border-sky-400/70 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise flex flex-col justify-between">
                    <div>
                      <ScopeMicroVisual id={pkg.id} />
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E2E8F0]">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-bold text-sky-700 tabular-nums">
                            {num}
                          </span>
                          {pkg.badge && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                              {pkg.badge}
                            </span>
                          )}
                        </div>

                        {/* Luminous Integration Boundary Badge */}
                        <span className="px-2.5 py-1 rounded-md bg-gradient-to-r from-[#080E17] to-[#101D33] border border-sky-400/30 group-hover:border-sky-400 font-mono text-[10px] font-semibold text-sky-300 transition-colors">
                          {pkg.boundary}
                        </span>
                      </div>

                      <h3 className="font-sans text-xl font-bold text-[#080E17] group-hover:text-sky-700 transition-colors mb-3">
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
