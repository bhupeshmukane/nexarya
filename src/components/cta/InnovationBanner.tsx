import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function InnovationBanner() {
  return (
    <section
      aria-label="Engineering Partnership Callout"
      className="relative bg-[#080E17] py-16 sm:py-20 border-b border-white/10 select-none overflow-hidden"
    >
      {/* Full-Bleed Studio Backdrop + Navy Overlay */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/engineering/engineering-studio-team.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center brightness-[0.35] contrast-[1.08]"
        />
        <div className="absolute inset-0 bg-[#080E17]/82" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080E17] via-[#080E17]/85 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B]">
                ARCHITECTURE &amp; DELIVERY
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-white leading-[1.15] tracking-tight mb-3">
                Ready to modernize your core systems?
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Partner with our principal engineers to scope, architect, and launch production-grade software with full IP ownership.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/contact"
                className="group btn-brass-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded font-sans text-sm font-bold"
              >
                <span>Start a Project</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
