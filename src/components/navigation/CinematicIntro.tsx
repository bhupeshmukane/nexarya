import React, { useEffect, useRef, useState } from "react";

const BRAND_LETTERS = ["N", "E", "X", "A", "R", "Y", "A"];

const COMPILE_LINES = [
  { prefix: "$", prefixColor: "text-sky-400", text: "nexarya boot --stack=ts,java,sql --edge=strict" },
  { prefix: "[OK]", prefixColor: "text-emerald-400", text: "compiled typed UI & API contracts" },
  { prefix: "[OK]", prefixColor: "text-[#FBBF24]", text: "verified JWT + OTP + RBAC security gates" },
  { prefix: "[OK]", prefixColor: "text-emerald-400", text: "mounted system ledger -> LAUNCHING" },
];

export default function CinematicIntro() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [exiting, setExiting] = useState(false);
  const [visibleLines, setVisibleLines] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const dismiss = () => {
    setExiting(true);
    window.setTimeout(() => setVisible(false), 620);
  };

  useEffect(() => {
    if (!visible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    const t1 = window.setTimeout(() => setVisibleLines(2), 1100);
    const t2 = window.setTimeout(() => setVisibleLines(3), 2300);
    const t3 = window.setTimeout(() => setVisibleLines(4), 3500);
    const exitTimer = window.setTimeout(() => dismiss(), 4650);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(exitTimer);
    };
  }, [visible]);

  // Digital Bit & Code Glyph Rain Canvas
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const glyphs = ["0", "1", "0", "1", "{", "}", ";", "/", ">", "A", "F", "x"];
    const colWidth = 22;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      columns = Math.ceil(window.innerWidth / colWidth);
      drops = Array.from({ length: columns }, () => Math.random() * -30);
    };
    resize();
    window.addEventListener("resize", resize);

    let lastTick = 0;
    const draw = (now: number) => {
      if (now - lastTick > 48) {
        lastTick = now;
        const w = window.innerWidth;
        const h = window.innerHeight;

        ctx.fillStyle = "rgba(3, 6, 13, 0.22)";
        ctx.fillRect(0, 0, w, h);

        ctx.font = "12px 'JetBrains Mono', monospace";

        for (let i = 0; i < columns; i++) {
          const x = i * colWidth;
          const y = drops[i] * 18;
          const ch = glyphs[Math.floor(Math.random() * glyphs.length)];

          // Keep center stage cleaner while framing left/right with crisp bits
          const distFromCenter = Math.abs(x - w / 2) / (w / 2);
          const alpha = 0.08 + distFromCenter * 0.24;

          if (i % 7 === 0) {
            ctx.fillStyle = `rgba(251, 191, 36, ${alpha})`;
          } else if (i % 3 === 0) {
            ctx.fillStyle = `rgba(52, 211, 153, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
          }

          ctx.fillText(ch, x, y);

          if (y > h && Math.random() > 0.94) {
            drops[i] = 0;
          }
          drops[i] += 0.85;
        }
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
      aria-label="NEXARYA Engineering Boot Intro"
      className={`fixed inset-0 z-[100] bg-[#03060D] flex flex-col items-center justify-center px-5 select-none overflow-hidden transition-all duration-[620ms] ease-enterprise ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top & Bottom Razor Scan Bars */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 inset-x-0 h-9 sm:h-12 bg-[#020409] border-b border-sky-400/20 z-30 transition-transform duration-[620ms] ease-enterprise ${
          exiting ? "-translate-y-full" : "translate-y-0"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 inset-x-0 h-9 sm:h-12 bg-[#020409] border-t border-sky-400/20 z-30 transition-transform duration-[620ms] ease-enterprise ${
          exiting ? "translate-y-full" : "translate-y-0"
        }`}
      />

      {/* Binary & Code Glyph Stream Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      {/* Blueprint Grid + Central Radial Glow */}
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.2)_0%,rgba(52,211,153,0.1)_42%,transparent_70%)] blur-3xl animate-intro-bloom"
      />

      {/* Top Corner Tech Telemetry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 sm:top-16 left-5 sm:left-10 font-mono text-[9px] uppercase tracking-[0.2em] text-sky-300/70 animate-intro-tagline"
      >
        ENV // TS &middot; JAVA &middot; SQL
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 sm:top-16 right-5 sm:right-10 font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-300/70 animate-intro-tagline"
      >
        HEX // 0x4E4558
      </div>

      {/* Center Stage: Emblem + NEXARYA + Live Compile Terminal */}
      <div
        className={`relative z-20 w-full max-w-md flex flex-col items-center text-center transition-all duration-[620ms] ease-enterprise ${
          exiting ? "scale-[1.08] opacity-0 blur-[2px]" : "scale-100 opacity-100 blur-0"
        }`}
      >
        <div className="relative mb-5 flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-sky-400/40 animate-intro-shockwave"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="absolute inset-0 w-full h-full animate-intro-orbit-cw"
            fill="none"
          >
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="rgba(56,189,248,0.42)"
              strokeWidth="1"
              strokeDasharray="5 7"
            />
          </svg>
          <img
            src="/brand/nexarya-emblem.png"
            alt="NEXARYA"
            className="relative z-10 w-14 h-10 sm:w-16 sm:h-12 object-contain drop-shadow-[0_0_24px_rgba(56,189,248,0.5)] animate-intro-emblem"
          />
        </div>

        {/* Staggered Letter-by-Letter Ignition */}
        <div className="overflow-hidden py-0.5 flex items-center justify-center gap-[0.18em] sm:gap-[0.24em]">
          {BRAND_LETTERS.map((char, idx) => (
            <span
              key={idx}
              style={{ animationDelay: `${260 + idx * 65}ms` }}
              className="inline-block font-mono text-3xl sm:text-4xl font-bold text-white uppercase animate-intro-letter"
            >
              {char}
            </span>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-2.5 animate-intro-tagline">
          <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#FBBF24]" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-[#FBBF24]">
            BEYOND BUILD
          </span>
          <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#FBBF24]" />
        </div>

        {/* Live Code & Bit Compile Terminal Box */}
        <div className="mt-6 w-full rounded-xl border border-sky-400/25 bg-[#060B14]/92 backdrop-blur-md text-left overflow-hidden shadow-[0_18px_50px_rgba(2,132,199,0.2)]">
          <div className="px-3.5 py-2 border-b border-white/10 bg-[#0A111F] flex items-center justify-between">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              <span className="w-2 h-2 rounded-full bg-[#FBBF24]" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#94A3B8]">
              nexarya-runtime.sh
            </span>
          </div>

          <div className="p-3.5 sm:p-4 font-mono text-[11px] leading-relaxed space-y-1.5">
            {COMPILE_LINES.slice(0, visibleLines).map((line, idx) => {
              const isLast = idx === visibleLines - 1;
              return (
                <div key={line.text} className="animate-spec-enter flex items-start gap-2">
                  <span className={`font-bold shrink-0 ${line.prefixColor}`}>{line.prefix}</span>
                  <span className="text-[#E2E8F0]">
                    {line.text}
                    {isLast && (
                      <span className="inline-block w-1.5 h-3 ml-1 align-middle bg-sky-400 animate-cursor-blink" />
                    )}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="h-[2px] w-full bg-white/10 overflow-hidden">
            <div className="h-full w-full bg-gradient-to-r from-sky-400 via-[#FBBF24] to-emerald-400 origin-left animate-intro-progress" />
          </div>
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={dismiss}
        className="absolute bottom-12 sm:bottom-16 right-5 sm:right-10 z-30 font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] hover:text-white px-3.5 py-1.5 rounded-full border border-white/15 hover:border-sky-400/50 bg-[#0A111F]/80 backdrop-blur-md transition-colors cursor-pointer"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
}
