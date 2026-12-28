import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CodeIcon,
  LinkIcon,
  ShieldIcon,
  CloudIcon,
  GithubIcon,
  LinkedinIcon,
} from "@/components/ui/Icons";

const STUDIO_FOCUS = [
  {
    title: "Custom Web Apps",
    desc: "Responsive React & Next.js interfaces built around real workflows.",
    icon: CodeIcon,
  },
  {
    title: "Backend & APIs",
    desc: "Typed REST services, Spring Boot & Python backends with clean schemas.",
    icon: LinkIcon,
  },
  {
    title: "Security-Minded Builds",
    desc: "Role-based access control, JWT/OTP auth, and parameterized queries.",
    icon: ShieldIcon,
  },
  {
    title: "Cloud Deployment",
    desc: "Production hosting, Cloudflare DNS/SSL, and documented handover.",
    icon: CloudIcon,
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative bg-[#080E17] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark animate-blueprint-breathe pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] bg-[radial-gradient(circle_at_top_right,rgba(201,154,46,0.12),transparent_65%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Availability, Headline, Subcopy, CTAs & Social */}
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
              style={{ animationDelay: "70ms" }}
              className="animate-hero-enter font-sans text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.08] tracking-[-0.025em] text-white"
            >
              Software built for{" "}
              <span className="font-editorial italic font-normal text-[#E5B53B]">
                real workflows,
              </span>{" "}
              launched end to end.
            </h1>

            <p
              style={{ animationDelay: "140ms" }}
              className="animate-hero-enter mt-6 max-w-xl font-sans text-base sm:text-lg font-normal leading-relaxed text-[#CBD5E1]"
            >
              NEXARYA is a Mumbai-based software engineering studio building custom web applications, internal business portals, and reliable backend systems.
            </p>

            <div
              style={{ animationDelay: "210ms" }}
              className="animate-hero-enter mt-8 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <Link
                to="/contact"
                className="group btn-brass-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold rounded"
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
              className="animate-hero-enter mt-8 pt-6 border-t border-white/10 flex items-center gap-6 font-mono text-xs text-[#94A3B8]"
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
              <span className="hidden sm:inline text-[#CBD5E1]">
                100% Client Code Ownership
              </span>
            </div>
          </div>

          {/* Right Column: NEXARYA Studio Card */}
          <div className="lg:col-span-5">
            <div
              style={{ animationDelay: "160ms" }}
              className="animate-hero-enter rounded-2xl border border-white/15 bg-[#0C1420]/95 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5B53B]">
                    NEXARYA STUDIO
                  </div>
                  <div className="font-sans text-lg font-bold text-white mt-0.5">
                    Core Engineering Focus
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-[#C99A2E]/15 border border-[#C99A2E]/35 font-mono text-[10px] font-semibold text-[#E5B53B]">
                  BEYOND BUILD
                </span>
              </div>

              <div className="space-y-4">
                {STUDIO_FOCUS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/10"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#C99A2E]/15 border border-[#C99A2E]/30 text-[#E5B53B] flex items-center justify-center shrink-0">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-sans text-sm font-bold text-white">
                          {item.title}
                        </h2>
                        <p className="font-sans text-xs text-[#94A3B8] leading-relaxed mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
