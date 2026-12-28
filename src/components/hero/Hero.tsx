import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CodeIcon,
  ShieldIcon,
  CloudIcon,
  GithubIcon,
  LinkedinIcon,
} from "@/components/ui/Icons";

type SpecKey = "architecture" | "security" | "delivery";

interface SpecTab {
  key: SpecKey;
  label: string;
  tag: string;
  title: string;
  summary: string;
  commitments: { label: string; detail: string }[];
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const SPEC_TABS: SpecTab[] = [
  {
    key: "architecture",
    label: "Architecture",
    tag: "SPEC 01 // SYSTEM DESIGN",
    title: "Boundaries & schemas agreed before code.",
    summary:
      "Every engagement starts with explicit relational data models, typed API contracts, and clean separation between interface, services, and persistence.",
    commitments: [
      { label: "Data Modeling", detail: "Normalized PostgreSQL & MySQL schemas" },
      { label: "API Contracts", detail: "Strictly typed REST & GraphQL layers" },
      { label: "Modularity", detail: "Maintainable React & Next.js codebases" },
    ],
    icon: CodeIcon,
  },
  {
    key: "security",
    label: "Security",
    tag: "SPEC 02 // ACCESS & HYGIENE",
    title: "Role-governed by default, zero implicit trust.",
    summary:
      "Authentication, role-based permissions, and input validation are built into the foundation rather than bolted on before launch.",
    commitments: [
      { label: "Auth & RBAC", detail: "JWT sessions, OTP flows & server gates" },
      { label: "Data Safety", detail: "Parameterized queries & row-level policies" },
      { label: "Auditability", detail: "Traceable status transitions & action logs" },
    ],
    icon: ShieldIcon,
  },
  {
    key: "delivery",
    label: "Delivery",
    tag: "SPEC 03 // LAUNCH & HANDOVER",
    title: "Predictable milestones & full IP ownership.",
    summary:
      "We ship in reviewed increments with staging verification, Cloudflare DNS/SSL setup, and complete documentation for your team.",
    commitments: [
      { label: "Deployment", detail: "Cloudflare Pages, Workers & cloud CI/CD" },
      { label: "Verification", detail: "Responsive QA across mobile & desktop" },
      { label: "Handover", detail: "100% repository & schema ownership" },
    ],
    icon: CloudIcon,
  },
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const magneticRef = useRef<HTMLAnchorElement>(null);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });
  const [activeKey, setActiveKey] = useState<SpecKey>("architecture");
  const activeIdx = SPEC_TABS.findIndex((t) => t.key === activeKey);
  const activeSpec = SPEC_TABS[activeIdx] || SPEC_TABS[0];
  const ActiveIcon = activeSpec.icon;

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--hy", `${e.clientY - rect.top}px`);
  };

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = magneticRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setMagneticOffset({
      x: Math.max(-6, Math.min(6, relX * 12)),
      y: Math.max(-6, Math.min(6, relY * 12)),
    });
  };

  const handleMagneticLeave = () => {
    setMagneticOffset({ x: 0, y: 0 });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = SPEC_TABS[(idx + 1) % SPEC_TABS.length];
      setActiveKey(next.key);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = SPEC_TABS[(idx - 1 + SPEC_TABS.length) % SPEC_TABS.length];
      setActiveKey(prev.key);
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      onMouseMove={handleHeroMouseMove}
      className="relative bg-[#080E17] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Gentle Drifting Blueprint Grid + Subtle Tactile Noise */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark animate-grid-drift animate-blueprint-breathe pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />
      {/* Subtle Cursor-Tracking Radial Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(520px circle at var(--hx, 68%) var(--hy, 42%), rgba(201,154,46,0.10), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] bg-[radial-gradient(circle_at_top_right,rgba(201,154,46,0.12),transparent_65%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Editorial Headline + CTAs */}
          <div className="lg:col-span-7">
            <div
              style={{ animationDelay: "0ms" }}
              className="animate-hero-enter mb-6 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[11px] text-[#E5B53B]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-telemetry-ping" />
              <span>Available for New Projects &middot; Mumbai, India</span>
            </div>

            <h1
              id="hero-heading"
              className="font-sans text-balance text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.08] tracking-[-0.025em] text-white"
            >
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "60ms" }}
                  className="block animate-mask-reveal"
                >
                  Software built for
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "130ms" }}
                  className="block animate-mask-reveal"
                >
                  <span className="font-editorial italic font-normal text-[#E5B53B]">
                    real workflows,
                  </span>{" "}
                  launched end to end.
                </span>
              </span>
            </h1>

            <p
              style={{ animationDelay: "200ms" }}
              className="animate-hero-enter mt-6 max-w-xl font-sans text-balance text-base sm:text-lg font-normal leading-relaxed text-[#CBD5E1]"
            >
              NEXARYA is a Mumbai-based software engineering studio building custom web applications, internal business portals, and reliable backend systems.
            </p>

            <div
              style={{ animationDelay: "260ms" }}
              className="animate-hero-enter mt-8 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <Link
                ref={magneticRef}
                to="/contact"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                style={{
                  transform: `translate3d(${magneticOffset.x}px, ${magneticOffset.y}px, 0)`,
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="group btn-brass-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold rounded transition-transform duration-300"
              >
                <span>Start a Project</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/work"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/20 bg-white/[0.04] hover:border-[#C99A2E] text-white font-sans text-sm font-semibold rounded hover:bg-white/[0.08] transition-all duration-300 ease-enterprise"
              >
                <span>Explore Work</span>
                <ArrowRight
                  size={14}
                  className="opacity-75 transition-all duration-300 ease-enterprise group-hover:opacity-100 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Subtle LinkedIn / GitHub Links */}
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-hero-enter mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 font-mono text-xs text-[#94A3B8]"
            >
              <a
                href="https://github.com/bhupeshmukane/nexarya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#E5B53B] transition-colors"
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#E5B53B] transition-colors"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="text-[#CBD5E1]">100% Client Code Ownership</span>
            </div>
          </div>

          {/* Right Column: Interactive Studio Spec Switcher with Subtle Brass Glow Ring */}
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(201,154,46,0.18),transparent_70%)] blur-xl animate-telemetry-ping"
            />
            <div
              style={{ animationDelay: "150ms" }}
              className="animate-hero-enter relative rounded-2xl border border-white/15 bg-[#0C1420]/95 p-5 sm:p-7 shadow-2xl"
            >
              {/* Segmented Tab Switcher with Shared Sliding Indicator */}
              <div
                role="tablist"
                aria-label="Studio Engineering Commitments"
                className="relative grid grid-cols-3 p-1 rounded-xl bg-[#080E17] border border-white/10 mb-6"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] rounded-lg bg-[#C99A2E]/18 border border-[#C99A2E]/45 transition-transform duration-300 ease-enterprise pointer-events-none"
                  style={{ transform: `translateX(${activeIdx * 100}%)` }}
                />
                {SPEC_TABS.map((tab, idx) => {
                  const selected = tab.key === activeKey;
                  return (
                    <button
                      key={tab.key}
                      id={`spec-tab-${tab.key}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls={`spec-panel-${tab.key}`}
                      onClick={() => setActiveKey(tab.key)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`relative z-10 py-2 px-2 rounded-lg font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                        selected
                          ? "text-[#E5B53B]"
                          : "text-[#94A3B8] hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Animated Spec Panel */}
              <div
                key={activeSpec.key}
                id={`spec-panel-${activeSpec.key}`}
                role="tabpanel"
                aria-labelledby={`spec-tab-${activeSpec.key}`}
                className="animate-spec-enter space-y-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E5B53B] mb-1.5">
                      {activeSpec.tag}
                    </div>
                    <h2 className="font-sans text-lg sm:text-xl font-bold text-white leading-snug">
                      {activeSpec.title}
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-[#C99A2E]/15 border border-[#C99A2E]/35 text-[#E5B53B] flex items-center justify-center shrink-0">
                    <ActiveIcon size={18} />
                  </div>
                </div>

                <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {activeSpec.summary}
                </p>

                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  {activeSpec.commitments.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/10"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#E5B53B] shrink-0">
                        {item.label}
                      </span>
                      <span className="font-sans text-xs text-[#E2E8F0] text-right">
                        {item.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
