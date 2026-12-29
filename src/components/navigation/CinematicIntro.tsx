import React, { useEffect, useRef, useState } from "react";

const BOOT_PHASES = [
  "01 // INITIALIZING EDGE RUNTIME",
  "02 // MOUNTING SECURITY BOUNDARIES",
  "03 // SYNCING ARCHITECTURE LEDGER",
  "04 // READY — ENTERING STUDIO",
];

const BRAND_LETTERS = ["N", "E", "X", "A", "R", "Y", "A"];

export default function CinematicIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [exiting, setExiting] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const dismiss = () => {
    setExiting(true);
    window.setTimeout(() => setVisible(false), 680);
  };

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    const p1 = window.setTimeout(() => setPhaseIdx(1), 1200);
    const p2 = window.setTimeout(() => setPhaseIdx(2), 2450);
    const p3 = window.setTimeout(() => setPhaseIdx(3), 3650);
    const exitTimer = window.setTimeout(() => dismiss(), 4650);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(p1);
      window.clearTimeout(p2);
      window.clearTimeout(p3);
      window.clearTimeout(exitTimer);
    };
  }, [visible]);

  // Converging Starfield & Constellation Canvas
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = window.innerWidth < 640 ? 28 : 48;
    const particles = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 180 + Math.random() * Math.max(window.innerWidth, window.innerHeight) * 0.45;
      return {
        angle,
        dist,
        speed: 0.55 + Math.random() * 0.85,
        size: 1.1 + Math.random() * 1.6,
        amber: i % 4 === 0,
      };
    });

    const startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = now - startTime;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);

      // Gentle inward convergence during first 2.8s, then slow orbital drift
      const points: { x: number; y: number; amber: boolean; size: number }[] = [];
      for (const p of particles) {
        const converge = Math.max(68, p.dist - elapsed * 0.085 * p.speed);
        const orbitAngle = p.angle + elapsed * 0.00028 * p.speed;
        const x = cx + Math.cos(orbitAngle) * converge;
        const y = cy + Math.sin(orbitAngle) * converge;
        points.push({ x, y, amber: p.amber, size: p.size });
      }

      // Connect nearby nodes with faint telemetry hairlines
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 125) {
            const alpha = (1 - d / 125) * 0.22;
            ctx.strokeStyle =
              points[i].amber || points[j].amber
                ? `rgba(251,191,36,${alpha})`
                : `rgba(56,189,248,${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw luminous particles
      for (const pt of points) {
        ctx.fillStyle = pt.amber ? "rgba(251,191,36,0.75)" : "rgba(56,189,248,0.8)";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="NEXARYA Studio Intro"
      className={`fixed inset-0 z-[100] bg-[#03060D] flex flex-col items-center justify-center px-6 select-none overflow-hidden transition-all duration-[680ms] ease-enterprise ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top & Bottom Anamorphic Letterbox Curtains */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 inset-x-0 h-10 sm:h-14 bg-[#020409] border-b border-white/10 z-30 transition-transform duration-[680ms] ease-enterprise ${
          exiting ? "-translate-y-full" : "translate-y-0"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 inset-x-0 h-10 sm:h-14 bg-[#020409] border-t border-white/10 z-30 transition-transform duration-[680ms] ease-enterprise ${
          exiting ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Converging Particle Constellation Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      {/* Film Grain + Dual Volumetric Glows */}
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[580px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,rgba(251,191,36,0.15)_42%,transparent_70%)] blur-3xl animate-intro-bloom"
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
        className="pointer-events-none absolute top-14 sm:top-18 left-6 sm:left-10 font-mono text-[9px] uppercase tracking-[0.22em] text-sky-300/60 animate-intro-tagline"
      >
        SYS.INIT // NEXARYA.IN
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 sm:top-18 right-6 sm:right-10 font-mono text-[9px] uppercase tracking-[0.22em] text-[#FBBF24]/65 animate-intro-tagline"
      >
        EST. MUMBAI
      </div>

      {/* Center Stage: Reticles + Shockwave + Emblem + Staggered Letter Ignition */}
      <div
        className={`relative z-20 flex flex-col items-center text-center transition-all duration-[680ms] ease-enterprise ${
          exiting ? "scale-[1.14] opacity-0 blur-[2px]" : "scale-100 opacity-100 blur-0"
        }`}
      >
        <div className="relative mb-7 flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36">
          {/* Expanding Shockwave Pulse Ring */}
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-sky-400/50 animate-intro-shockwave"
          />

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
              stroke="rgba(56,189,248,0.4)"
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
              stroke="rgba(251,191,36,0.48)"
              strokeWidth="1.25"
              strokeDasharray="24 14"
            />
          </svg>

          {/* Glowing Emblem */}
          <img
            src="/brand/nexarya-emblem.png"
            alt="NEXARYA"
            className="relative z-10 w-16 h-12 sm:w-20 sm:h-14 object-contain drop-shadow-[0_0_28px_rgba(56,189,248,0.5)] animate-intro-emblem"
          />
        </div>

        {/* Staggered Letter-by-Letter Ignition */}
        <div className="overflow-hidden py-1 flex items-center justify-center gap-[0.2em] sm:gap-[0.26em]">
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={idx}
              style={{ animationDelay: `${360 + idx * 70}ms` }}
              className="inline-block font-mono text-3xl sm:text-5xl font-bold text-white uppercase animate-intro-letter"
            >
              {char}
            </span>
          ))}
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

        {/* Live Boot Sequence Micro-Ticker */}
        <div
          key={phaseIdx}
          className="animate-spec-enter mt-6 font-mono text-[10px] tracking-[0.18em] text-sky-300/90"
        >
          {BOOT_PHASES[phaseIdx]}
        </div>

        {/* Thin Cinema Progress Bar */}
        <div className="mt-2.5 w-48 h-[2px] rounded-full bg-white/10 overflow-hidden">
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
