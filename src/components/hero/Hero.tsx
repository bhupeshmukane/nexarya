import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import PointCloudConstellation from "@/components/hero/PointCloudConstellation";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const magneticRef = useRef<HTMLAnchorElement>(null);
  const [magneticOffset, setMagneticOffset] = useState({ x: 0, y: 0 });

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

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      onMouseMove={handleHeroMouseMove}
      className="relative bg-[#080E17] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Drifting Blueprint Grid + Subtle Tactile Noise + Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark animate-grid-drift animate-blueprint-breathe pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(540px circle at var(--hx, 68%) var(--hy, 44%), rgba(201,154,46,0.10), transparent 65%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Generous Serif Display Headline + Magnetic CTA */}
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
              className="font-editorial text-balance text-4xl sm:text-5xl lg:text-[4.25rem] font-normal leading-[1.04] tracking-[-0.02em] text-white"
            >
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "60ms" }}
                  className="block animate-mask-reveal"
                >
                  Precision software
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  style={{ animationDelay: "130ms" }}
                  className="block animate-mask-reveal"
                >
                  built for real{" "}
                  <span className="italic text-[#E5B53B]">workflows.</span>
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
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/20 bg-white/[0.04] hover:border-[#C99A2E] text-white font-sans text-sm font-semibold rounded hover:bg-white/[0.08] transition-all duration-300 ease-enterprise"
              >
                <span>Explore Work</span>
                <ArrowRight
                  size={14}
                  className="opacity-75 transition-all duration-300 ease-enterprise group-hover:opacity-100 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div
              style={{ animationDelay: "310ms" }}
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

          {/* Right Column: Asymmetric Chamfered Frame with Point-Cloud Node Constellation */}
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(201,154,46,0.16),transparent_70%)] blur-xl"
            />
            <div
              style={{ animationDelay: "150ms" }}
              className="animate-hero-enter relative chamfer-frame border border-white/15 bg-[#0E1624] shadow-2xl overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-white/10 bg-[#080E17]/80 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase">
                <span className="text-[#E5B53B] font-semibold">
                  00 // SYSTEM TOPOLOGY
                </span>
                <span className="text-[#94A3B8]">INTERACTIVE FIELD</span>
              </div>

              <div className="relative h-[280px] sm:h-[330px] w-full">
                <PointCloudConstellation />
              </div>

              <div className="px-4 py-3 border-t border-white/10 bg-[#080E17]/80 flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
                <span>INTERFACE · SERVICES · DATA · CLOUD</span>
                <span className="text-[#E5B53B]">BEYOND BUILD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
