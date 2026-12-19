import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[600px] lg:min-h-[680px] flex items-center bg-[#080E17] pt-28 pb-20 sm:pt-36 sm:pb-24 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Full-Bleed Photographic Backdrop with Deep Navy Scrim */}
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/hero/hero-cinematic-workspace.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center scale-[1.02] brightness-[0.48] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080E17]/95 via-[#080E17]/82 to-[#080E17]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080E17] via-transparent to-[#080E17]/40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-hero-enter mb-6 inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-xs border border-white/15 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5B53B]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E5B53B]" />
            <span>NEXARYA • SOFTWARE ENGINEERING &amp; IT CONSULTING</span>
          </div>

          <h1
            id="hero-heading"
            style={{ animationDelay: "70ms" }}
            className="animate-hero-enter font-sans text-4xl sm:text-5xl lg:text-[4rem] font-bold leading-[1.08] tracking-[-0.025em] text-white"
          >
            Engineering reliable{" "}
            <span className="font-editorial italic font-normal text-[#E5B53B]">
              enterprise software
            </span>{" "}
            &amp; digital systems.
          </h1>

          <p
            style={{ animationDelay: "140ms" }}
            className="animate-hero-enter mt-6 max-w-2xl font-sans text-base sm:text-lg font-normal leading-relaxed text-[#E2E8F0]"
          >
            We design, build, and scale custom web platforms, internal business portals, and automated workflows for organizations that demand dependable engineering.
          </p>

          <div
            style={{ animationDelay: "210ms" }}
            className="animate-hero-enter mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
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
              to="/solutions"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/25 bg-white/10 backdrop-blur-xs hover:border-[#C99A2E] text-white font-sans text-sm font-semibold rounded hover:bg-white/15 transition-all duration-300 ease-enterprise"
            >
              <span>Explore Services</span>
              <ArrowRight
                size={14}
                className="opacity-75 transition-all duration-300 ease-enterprise group-hover:opacity-100 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
