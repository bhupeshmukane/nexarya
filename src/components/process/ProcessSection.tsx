import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

const PHASES = [
  {
    step: "01",
    name: "Discover",
    description:
      "Audit operational workflows, compliance constraints, and existing systems to define clear scope boundaries.",
  },
  {
    step: "02",
    name: "Architect",
    description:
      "Establish system context, relational data models, security controls, and integration contracts before implementation.",
  },
  {
    step: "03",
    name: "Engineer",
    description:
      "Deliver strictly typed, reviewed software in predictable milestones with automated testing and staging verification.",
  },
  {
    step: "04",
    name: "Scale",
    description:
      "Deploy to production with observability, operational runbooks, and complete documentation for long-term ownership.",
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
      className="relative bg-white py-14 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#D4DDE6] mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
                06 // DELIVERY MODEL
              </div>

              <h2
                id="process-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#080E17] leading-[1.1] tracking-tight"
              >
                Predictable delivery,{" "}
                <span className="font-editorial italic font-normal text-[#9A7218]">
                  from discovery to scale.
                </span>
              </h2>
            </div>

            <Link
              to="/process"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080E17] hover:text-[#9A7218] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>Full Methodology</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        {/* Animated Left-to-Right Hairline Connector across 01 Discover -> 04 Scale */}
        <div ref={trackRef} className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block relative h-[1px] w-full bg-[#E2E8F0] mb-8 overflow-hidden"
          >
            <div
              className={`h-full w-full bg-gradient-to-r from-[#C99A2E] via-[#E5B53B] to-[#C99A2E]/40 origin-left transition-transform duration-[550ms] ease-enterprise ${
                lineDrawn ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {PHASES.map((phase, idx) => (
              <ScrollReveal key={phase.step} delayMs={idx * 70}>
                <div className="pt-6 sm:pt-0 sm:px-6 lg:px-8 first:pt-0 first:sm:pl-0 last:sm:pr-0">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="font-mono text-xs font-bold text-[#9A7218]">
                      {phase.step}
                    </span>
                    <span className="h-[1px] w-6 bg-[#C99A2E]/60" />
                  </div>

                  <h3 className="font-sans text-xl font-bold text-[#080E17] mb-2.5">
                    {phase.name}
                  </h3>

                  <p className="font-sans text-sm text-[#475569] leading-relaxed">
                    {phase.description}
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
