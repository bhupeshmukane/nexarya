import React, { useEffect, useState } from "react";

const INTRO_STORAGE_KEY = "nexarya_intro_seen";

export default function CinematicIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
      return !window.sessionStorage.getItem(INTRO_STORAGE_KEY);
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);

  const dismiss = () => {
    setExiting(true);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    window.setTimeout(() => setVisible(false), 520);
  };

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    const exitTimer = window.setTimeout(() => {
      dismiss();
    }, 1900);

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
      className={`fixed inset-0 z-[100] bg-[#040811] flex flex-col items-center justify-center px-6 select-none overflow-hidden transition-all duration-500 ease-enterprise ${
        exiting ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle Blueprint Grid + Ambient Radial Blooms */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(251,191,36,0.12)_45%,transparent_72%)] blur-3xl animate-intro-bloom"
      />

      {/* Horizontal Light Streak */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-sky-400/50 to-transparent animate-intro-streak"
      />

      {/* Center Emblem + Wordmark Reveal */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative mb-6 flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute w-24 h-24 rounded-full border border-sky-400/30 animate-intro-ring"
          />
          <img
            src="/brand/nexarya-emblem.png"
            alt="NEXARYA"
            className="w-16 h-12 sm:w-20 sm:h-14 object-contain animate-intro-emblem"
          />
        </div>

        <div className="font-mono text-2xl sm:text-4xl font-bold text-white uppercase animate-intro-wordmark">
          NEXARYA
        </div>

        <div className="mt-2.5 flex items-center gap-3 animate-intro-tagline">
          <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#FBBF24]" />
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.32em] uppercase text-[#FBBF24]">
            BEYOND BUILD
          </span>
          <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#FBBF24]" />
        </div>

        {/* Thin Cinematic Progress Bar */}
        <div className="mt-8 w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-sky-400 via-[#FBBF24] to-emerald-400 origin-left animate-intro-progress" />
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute bottom-7 right-7 font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] hover:text-white px-3 py-1.5 rounded-full border border-white/10 hover:border-sky-400/40 bg-white/[0.03] transition-colors cursor-pointer"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
}
