import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import SystemBlueprint from "@/components/hero/SystemBlueprint";

export default function Hero() {
  const magneticRef = useRef<HTMLAnchorElement>(null);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });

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

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative bg-[#060B14] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Vivid Multi-Layered Mesh Blooms (Cobalt + Sky Cyan + Warm Amber) */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark animate-grid-drift animate-blueprint-breathe pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="animate-bloom-drift-a pointer-events-none absolute -top-24 right-[8%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(37,99,235,0.14)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-bloom-drift-b pointer-events-none absolute -bottom-24 left-[12%] w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.16)_0%,transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Impact Luminous Headline + Magnetic CTA */}
          <div className="lg:col-span-6">
            <div
              style={{ animationDelay: "0ms" }}
              className="animate-hero-enter mb-6 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 font-mono text-[11px] text-sky-300"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-telemetry-ping" />
              <span>Available for New Projects &middot; Mumbai, India</span>
            </div>

            <h1
              id="hero-heading"
              className="font-editorial text-balance text-4xl sm:text-5xl lg:text-[4.35rem] font-normal leading-[1.03] tracking-[-0.02em] text-white"
            >
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "60ms" }}
                  className="block animate-mask-reveal"
                >
                  Precision systems
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "130ms" }}
                  className="block animate-mask-reveal"
                >
                  built for real{" "}
                  <span className="italic text-luminous-gradient">workflows.</span>
                </span>
              </span>
            </h1>

            <p
              style={{ animationDelay: "200ms" }}
              className="animate-hero-enter mt-6 max-w-xl font-sans text-balance text-base sm:text-lg font-normal leading-relaxed text-[#CBD5E1]"
            >
              NEXARYA is a Mumbai-based software engineering studio designing custom web applications, internal business portals, and reliable backend systems.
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
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-sky-400/30 bg-sky-500/10 hover:border-sky-300 text-white font-sans text-sm font-semibold rounded hover:bg-sky-500/20 transition-all duration-300 ease-enterprise"
              >
                <span>Explore Work</span>
                <ArrowRight
                  size={14}
                  className="text-sky-300 transition-all duration-300 ease-enterprise group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div
              style={{ animationDelay: "310ms" }}
              className="animate-hero-enter mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 font-mono text-xs text-slate-300/90"
            >
              <a
                href="https://github.com/bhupeshmukane/nexarya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors"
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-sky-300 transition-colors"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <span className="hidden sm:inline text-white/25">|</span>
              <span className="text-sky-300/90">100% Client Code Ownership</span>
            </div>
          </div>

          {/* Right Column: Luminous HUD System Blueprint + Orbital Backdrop */}
          <div className="lg:col-span-6 relative">
            {/* Subtle Orbital Reticle Rings Behind Blueprint (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="hidden lg:block pointer-events-none absolute -top-12 -right-10 w-[340px] h-[340px] opacity-40"
              fill="none"
            >
              <circle
                cx="200"
                cy="200"
                r="165"
                stroke="rgba(56,189,248,0.18)"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
              <circle
                cx="200"
                cy="200"
                r="118"
                stroke="rgba(251,191,36,0.16)"
                strokeWidth="1"
                strokeDasharray="3 6"
              />
              <line x1="200" y1="20" x2="200" y2="48" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
              <line x1="352" y1="200" x2="380" y2="200" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
            </svg>

            {/* Floating Glassmorphic Telemetry Chips (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A111F]/90 backdrop-blur-md border border-emerald-400/30 shadow-lg font-mono text-[10px] text-emerald-300 absolute -top-4 right-4 z-20 animate-float-slow"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>RBAC &middot; JWT + OTP</span>
            </div>

            <div
              aria-hidden="true"
              className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0A111F]/90 backdrop-blur-md border border-sky-400/30 shadow-lg font-mono text-[10px] text-sky-300 absolute -bottom-4 left-4 z-20 animate-float-slow-alt"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              <span>ZERO-DOWNTIME DEPLOY</span>
            </div>

            <div style={{ animationDelay: "150ms" }} className="relative z-10 animate-hero-enter">
              <SystemBlueprint />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
