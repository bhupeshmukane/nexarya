import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

function PhaseVisual({ idx }: { idx: number }) {
  return (
    <div
      aria-hidden="true"
      className="relative h-14 rounded-lg bg-[#060B14] border border-white/10 group-hover:border-sky-400/40 mb-4 px-3 flex items-center overflow-hidden transition-colors"
    >
      <div className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-30" />
      {idx === 0 && (
        <svg viewBox="0 0 200 36" className="relative z-10 w-full h-8" fill="none">
          <circle cx="24" cy="18" r="5" fill="#0B1628" stroke="#38BDF8" strokeWidth="1.5" />
          <circle cx="24" cy="18" r="2" fill="#38BDF8" />
          <path d="M32 18 H92" stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash-flow" />
          <circle cx="100" cy="18" r="5" fill="#0B1628" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M108 18 H168" stroke="#FBBF24" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash-flow" />
          <rect x="172" y="12" width="16" height="12" rx="2" fill="#0B1628" stroke="#34D399" strokeWidth="1.5" />
        </svg>
      )}
      {idx === 1 && (
        <svg viewBox="0 0 200 36" className="relative z-10 w-full h-8" fill="none">
          <rect x="10" y="8" width="44" height="20" rx="3" fill="#0B1628" stroke="#38BDF8" strokeOpacity="0.65" />
          <text x="32" y="21" textAnchor="middle" fill="#BAE6FD" fontSize="8" fontFamily="JetBrains Mono, monospace">UI</text>
          <path d="M58 18 H76" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash-flow" />
          <rect x="80" y="8" width="44" height="20" rx="3" fill="#0B1628" stroke="#FBBF24" strokeOpacity="0.65" />
          <text x="102" y="21" textAnchor="middle" fill="#FDE68A" fontSize="8" fontFamily="JetBrains Mono, monospace">API</text>
          <path d="M128 18 H146" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash-flow" />
          <rect x="150" y="8" width="40" height="20" rx="3" fill="#0B1628" stroke="#34D399" strokeOpacity="0.65" />
          <text x="170" y="21" textAnchor="middle" fill="#A7F3D0" fontSize="8" fontFamily="JetBrains Mono, monospace">SQL</text>
        </svg>
      )}
      {idx === 2 && (
        <svg viewBox="0 0 200 36" className="relative z-10 w-full h-8" fill="none">
          <rect x="12" y="10" width="96" height="4" rx="2" fill="#38BDF8" fillOpacity="0.7" />
          <rect x="12" y="18" width="128" height="4" rx="2" fill="#FBBF24" fillOpacity="0.7" />
          <rect x="12" y="26" width="76" height="4" rx="2" fill="#34D399" fillOpacity="0.8" />
          <circle cx="176" cy="18" r="7" fill="#0B1628" stroke="#34D399" strokeWidth="1.5" />
          <circle cx="176" cy="18" r="2.5" fill="#34D399" className="animate-pulse" />
        </svg>
      )}
      {idx === 3 && (
        <svg viewBox="0 0 200 36" className="relative z-10 w-full h-8" fill="none">
          <path
            d="M10 22 L40 22 L54 12 L68 26 L82 14 L96 20 L154 20"
            stroke="#34D399"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 4"
            className="animate-dash-flow"
          />
          <circle cx="174" cy="18" r="5" fill="#34D399" className="animate-telemetry-ping" />
          <circle cx="174" cy="18" r="3" fill="#34D399" />
        </svg>
      )}
    </div>
  );
}

const STEPS = [
  {
    step: "STEP 01",
    name: "Discovery & Scope",
    description:
      "We map your workflow, user roles, technical constraints, and timeline before writing code.",
  },
  {
    step: "STEP 02",
    name: "UI/UX & Architecture",
    description:
      "We define page layouts, database schemas, API contracts, and role-based security rules.",
  },
  {
    step: "STEP 03",
    name: "Build & Verification",
    description:
      "We engineer in clean milestones with responsive testing, type safety, and staging previews.",
  },
  {
    step: "STEP 04",
    name: "Deploy & Support",
    description:
      "We launch on Cloudflare or cloud infrastructure with DNS/SSL setup and full code handover.",
  },
];

export default function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [lineDrawn, setLineDrawn] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setLineDrawn(true);
      return;
    }

    const el = trackRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLineDrawn(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative bg-[#080E17] text-white py-16 sm:py-20 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[280px] bg-[radial-gradient(ellipse_at_top,rgba(201,154,46,0.10),transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B] tabular-nums">
                03 / DELIVERY
              </div>

              <h2
                id="process-heading"
                className="font-sans text-balance text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.12] tracking-tight"
              >
                How we take projects{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  to production.
                </span>
              </h2>
            </div>

            <Link
              to="/process"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white hover:text-[#E5B53B] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span className="link-brass-wipe">Full Process</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        <div ref={trackRef} className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block relative mb-8"
          >
            <div className="relative h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className={`h-full w-full bg-gradient-to-r from-sky-400 via-[#FBBF24] to-emerald-400 origin-left transition-transform duration-[600ms] ease-enterprise ${
                  lineDrawn ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </div>

            <div className="grid grid-cols-4 relative -mt-[5px]">
              {["bg-sky-400", "bg-[#7DD3FC]", "bg-[#FBBF24]", "bg-emerald-400"].map(
                (dotColor, idx) => (
                  <div key={idx} className={idx === 0 ? "pl-0" : "pl-8"}>
                    <span
                      style={{ transitionDelay: `${idx * 120}ms` }}
                      className={`block w-2.5 h-2.5 rounded-full ${dotColor} ring-4 ring-[#080E17] transition-all duration-300 ${
                        lineDrawn ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      }`}
                    />
                  </div>
                )
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {STEPS.map((item, idx) => (
              <ScrollReveal key={item.step} delayMs={idx * 70}>
                <div className="group pt-6 sm:pt-0 sm:px-6 lg:px-8 first:pt-0 first:sm:pl-0 last:sm:pr-0 transition-transform duration-300 ease-enterprise lg:hover:-translate-y-0.5">
                  <PhaseVisual idx={idx} />
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="font-mono text-xs font-bold text-[#E5B53B]">
                      {item.step}
                    </span>
                    <span className="h-[1px] w-6 bg-[#C99A2E]/60" />
                  </div>

                  <h3 className="font-sans text-lg sm:text-xl font-bold text-white mb-2.5">
                    {item.name}
                  </h3>

                  <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
