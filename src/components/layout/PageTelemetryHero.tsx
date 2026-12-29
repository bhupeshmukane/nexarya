import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface PageTelemetryHeroProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  telemetryTag?: string;
  telemetryValue?: string;
  id?: string;
  ariaLabel?: string;
}

export default function PageTelemetryHero({
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  telemetryTag = "SYSTEM // ACTIVE",
  telemetryValue = "TYPESCRIPT · REST · SQL",
  id,
  ariaLabel,
}: PageTelemetryHeroProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel || eyebrow}
      className="relative bg-[#060B14] text-white pt-32 sm:pt-40 lg:pt-44 pb-14 sm:pb-20 border-b border-white/10 overflow-hidden select-none"
    >
      {/* Blueprint Grid + Noise + Dual Luminous Blooms */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark animate-grid-drift pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[6%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2)_0%,rgba(37,99,235,0.12)_48%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[10%] w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.14)_0%,transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent animate-beam-travel"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-6 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-sky-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-telemetry-ping" />
                <span>{eyebrow}</span>
              </div>

              <h1 className="font-editorial text-balance text-4xl sm:text-5xl lg:text-[3.85rem] font-normal leading-[1.06] tracking-[-0.02em] text-white mb-5">
                {titlePrefix}{" "}
                <span className="italic text-luminous-gradient">{titleAccent}</span>
              </h1>

              <p className="font-sans text-balance text-base sm:text-lg text-[#CBD5E1] max-w-2xl font-normal leading-relaxed">
                {subtitle}
              </p>
            </div>

            {/* Compact HUD Telemetry Pill */}
            <div className="shrink-0 rounded-xl border border-sky-400/25 bg-[#0A111F]/90 backdrop-blur-md px-4 py-3 shadow-[0_12px_36px_rgba(2,132,199,0.12)]">
              <div className="flex items-center justify-between gap-4 mb-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#94A3B8]">
                  {telemetryTag}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className="font-mono text-[11px] font-semibold text-sky-300">
                {telemetryValue}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
