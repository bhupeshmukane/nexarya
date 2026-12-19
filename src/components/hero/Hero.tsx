import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SystemMapMatrix from "@/components/hero/SystemMapMatrix";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[660px] bg-[#090A0D] pt-28 pb-16 sm:pt-36 sm:pb-24 lg:min-h-[720px] lg:pt-40 lg:pb-28 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Subtle Technical Grid + Ambient Warm Brass Illumination */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[560px] h-[560px] bg-[radial-gradient(circle_at_top_right,rgba(201,154,46,0.14),transparent_65%)] blur-3xl select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 w-[420px] h-[420px] bg-[radial-gradient(circle_at_bottom_left,rgba(15,23,37,0.65),transparent_70%)] blur-2xl select-none"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          
          {/* Left Column: Crisp Display/Sans UI Headline + Editorial Serif Accent */}
          <div className="max-w-[630px]">
            <RevealOnScroll>
              <div className="mb-6 inline-flex items-center gap-2.5 px-3 py-1 rounded border border-white/10 bg-[#111318] font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5B53B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5B53B] animate-telemetry-ping" />
                <span>SOFTWARE ENGINEERING STUDIO • MUMBAI</span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={50}>
              <h1
                id="hero-heading"
                className="font-sans text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.08] tracking-[-0.025em] text-white"
              >
                Production systems &amp;{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  operational workflows
                </span>{" "}
                built to endure.
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100}>
              <p className="mt-6 max-w-xl font-sans text-base sm:text-lg font-normal leading-relaxed text-[#CBD5E1]">
                We architect and ship custom web platforms, role-governed internal portals, and full-stack software engineered around how your organization actually operates.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delayMs={150}>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <Link
                  to="/contact"
                  className="btn-brass-glow inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold rounded"
                >
                  <span>Start a Project</span>
                  <ArrowRight size={14} />
                </Link>

                <Link
                  to="/work"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/15 bg-[#111318] hover:border-[#C99A2E]/60 text-white font-sans text-sm font-semibold rounded hover:bg-[#161922] transition-colors"
                >
                  <span>Inspect Shipped Work</span>
                </Link>
              </div>
            </RevealOnScroll>

            {/* Hairline Bento Credibility Strip */}
            <RevealOnScroll delayMs={200}>
              <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-[11px] text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
                  <span>ARCHITECTURE FIRST</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
                  <span>SENIOR-LED DELIVERY</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] shrink-0" />
                  <span>100% IP OWNERSHIP</span>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Hairline Bento Container for System Architecture Matrix */}
          <div className="w-full flex justify-center lg:justify-end">
            <RevealOnScroll delayMs={120}>
              <div className="w-full rounded-xl border border-white/10 bg-[#111318]/90 p-2 sm:p-3 shadow-2xl">
                <SystemMapMatrix />
              </div>
            </RevealOnScroll>
          </div>

        </div>
      </div>
    </section>
  );
}
