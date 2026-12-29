import React, { useEffect, useState } from "react";

export default function CinematicIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [exiting, setExiting] = useState(false);

  const dismiss = () => {
    setExiting(true);
    window.setTimeout(() => setVisible(false), 650);
  };

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    const exitTimer = window.setTimeout(() => {
      dismiss();
    }, 4600);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(exitTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="NEXARYA Studio Intro"
      className={`fixed inset-0 z-[100] bg-[#03060D] flex flex-col items-center justify-center px-6 select-none overflow-hidden transition-all duration-[650ms] ease-enterprise ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top & Bottom Anamorphic Letterbox Curtains */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 inset-x-0 h-10 sm:h-14 bg-[#020409] border-b border-white/10 z-30 transition-transform duration-[650ms] ease-enterprise ${
          exiting ? "-translate-y-full" : "translate-y-0"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 inset-x-0 h-10 sm:h-14 bg-[#020409] border-t border-white/10 z-30 transition-transform duration-[650ms] ease-enterprise ${
          exiting ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Film Grain + Blueprint Grid + Dual Volumetric Glows */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-30"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,rgba(251,191,36,0.14)_42%,transparent_70%)] blur-3xl animate-intro-bloom"
      />

      {/* Anamorphic Horizontal Lens Flare Streak */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-sky-300/80 to-transparent blur-[1px] animate-intro-streak"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#FBBF24]/90 to-transparent animate-intro-streak"
      />

      {/* Corner Cinema Frame Telemetry Ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 sm:top-18 left-6 sm:left-10 font-mono text-[9px] uppercase tracking-[0.22em] text-sky-300/55 animate-intro-tagline"
      >
        SYS.INIT // NEXARYA.IN
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 sm:top-18 right-6 sm:right-10 font-mono text-[9px] uppercase tracking-[0.22em] text-[#FBBF24]/60 animate-intro-tagline"
      >
        EST. MUMBAI
      </div>

      {/* Center Stage: Counter-Rotating Reticles + Emblem + Split-Mask Typography */}
      <div
        className={`relative z-20 flex flex-col items-center text-center transition-all duration-[650ms] ease-enterprise ${
          exiting ? "scale-[1.12] opacity-0 blur-[2px]" : "scale-100 opacity-100 blur-0"
        }`}
      >
        <div className="relative mb-7 flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36">
          {/* Outer Counter-Rotating Dashed Reticle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 160 160"
            className="absolute inset-0 w-full h-full animate-intro-orbit-cw"
            fill="none"
          >
            <circle
              cx="80"
              cy="80"
              r="72"
              stroke="rgba(56,189,248,0.38)"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <circle cx="80" cy="8" r="2.5" fill="#38BDF8" />
          </svg>

          {/* Inner Counter-Rotating Brass Arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 160 160"
            className="absolute inset-0 w-full h-full animate-intro-orbit-ccw"
            fill="none"
          >
            <circle
              cx="80"
              cy="80"
              r="54"
              stroke="rgba(251,191,36,0.45)"
              strokeWidth="1.25"
              strokeDasharray="24 14"
            />
          </svg>

          {/* Glowing Emblem */}
          <img
            src="/brand/nexarya-emblem.png"
            alt="NEXARYA"
            className="relative z-10 w-16 h-12 sm:w-20 sm:h-14 object-contain drop-shadow-[0_0_24px_rgba(56,189,248,0.45)] animate-intro-emblem"
          />
        </div>

        {/* Masked Wordmark Reveal */}
        <div className="overflow-hidden py-1">
          <div className="font-mono text-3xl sm:text-5xl font-bold text-white uppercase animate-intro-wordmark">
            NEXARYA
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3 animate-intro-tagline">
          <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#FBBF24]" />
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.36em] uppercase text-[#FBBF24]">
            BEYOND BUILD
          </span>
          <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#FBBF24]" />
        </div>

        <div className="mt-3 font-sans text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#94A3B8] animate-intro-subcredit">
          Software Engineering Studio
        </div>

        {/* Thin Cinema Progress Bar */}
        <div className="mt-7 w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-sky-400 via-[#FBBF24] to-emerald-400 origin-left animate-intro-progress" />
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute bottom-14 sm:bottom-18 right-6 sm:right-10 z-30 font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] hover:text-white px-3.5 py-1.5 rounded-full border border-white/15 hover:border-sky-400/50 bg-[#0A111F]/80 backdrop-blur-md transition-colors cursor-pointer"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
}
