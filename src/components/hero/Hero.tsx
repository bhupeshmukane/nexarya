import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative bg-[#080E17] pt-32 pb-20 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Subtle Architectural Grid with Slow Breathing + Restrained Brass Ambient Illumination */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark animate-blueprint-breathe pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[640px] h-[640px] bg-[radial-gradient(circle_at_top_right,rgba(201,154,46,0.12),transparent_65%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-hero-enter mb-7 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C99A2E]"
          >
            <span className="w-6 h-[1px] bg-[#C99A2E]" />
            <span>NEXARYA • SOFTWARE ENGINEERING &amp; ADVISORY</span>
          </div>

          <h1
            id="hero-heading"
            style={{ animationDelay: "70ms" }}
            className="animate-hero-enter font-sans text-4xl sm:text-5xl lg:text-[4.15rem] font-bold leading-[1.06] tracking-[-0.025em] text-white"
          >
            Enterprise software &amp;{" "}
            <span className="font-editorial italic font-normal text-[#E5B53B]">
              mission-critical systems
            </span>{" "}
            engineered for reliability.
          </h1>

          <p
            style={{ animationDelay: "140ms" }}
            className="animate-hero-enter mt-7 max-w-2xl font-sans text-base sm:text-lg lg:text-[1.15rem] font-normal leading-relaxed text-[#CBD5E1]"
          >
            We partner with organizations to architect, build, and modernize custom platforms, role-governed portals, and operational workflows with full technical accountability.
          </p>

          <div
            style={{ animationDelay: "210ms" }}
            className="animate-hero-enter mt-10 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <Link
              to="/solutions"
              className="group btn-brass-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold rounded"
            >
              <span>Explore Capabilities</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/20 bg-white/[0.03] hover:border-[#C99A2E]/60 text-white font-sans text-sm font-semibold rounded hover:bg-white/[0.06] transition-all duration-300 ease-enterprise"
            >
              <span>Start a Project</span>
              <ArrowRight
                size={14}
                className="opacity-70 transition-all duration-300 ease-enterprise group-hover:opacity-100 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Executive Governance Strip */}
        <div
          style={{ animationDelay: "280ms" }}
          className="animate-hero-enter mt-16 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-[11px] tracking-wider uppercase text-[#94A3B8]"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
            <span>ARCHITECTURE-FIRST GOVERNANCE</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
            <span>SENIOR PRINCIPAL DELIVERY</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
            <span>100% IP &amp; CODEBASE TRANSFER</span>
          </div>
        </div>
      </div>
    </section>
  );
}
