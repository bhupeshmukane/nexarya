import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import PointCloudConstellation from "@/components/hero/PointCloudConstellation";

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
      className="relative min-h-[600px] lg:min-h-[680px] flex items-center bg-[#080E17] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Full-Bleed Interactive Point-Cloud Field */}
      <div className="absolute inset-0 z-0 opacity-95">
        <PointCloudConstellation />
      </div>

      {/* Soft Sculptural Brass/Navy Ambient Glow Behind Right-Hand Node Cluster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_76%_46%,rgba(201,154,46,0.16),rgba(14,22,36,0.35)_42%,transparent_72%)]"
      />

      {/* Directional Dark Scrim so Headline & CTA Anchor the Left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#080E17] via-[#080E17]/82 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#080E17] via-transparent to-[#080E17]/50"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-hero-enter mb-6 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5B53B]"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-telemetry-ping" />
            <span>Available for New Projects &middot; Mumbai, India</span>
          </div>

          <h1
            id="hero-heading"
            className="font-editorial text-balance text-4xl sm:text-5xl lg:text-[4.5rem] font-normal leading-[1.03] tracking-[-0.02em] text-white"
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
            className="animate-hero-enter mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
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
            className="animate-hero-enter mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 font-mono text-xs text-slate-300/85"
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
            <span className="hidden sm:inline text-white/25">|</span>
            <span className="text-slate-300/85">100% Client Code Ownership</span>
          </div>
        </div>
      </div>
    </section>
  );
}
