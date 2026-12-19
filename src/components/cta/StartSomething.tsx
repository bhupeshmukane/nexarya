import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function StartSomething() {
  return (
    <section
      id="contact"
      className="relative bg-[#080E17] py-20 sm:py-28 border-b border-white/10 select-none overflow-hidden"
      aria-label="Start a Project"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <RevealOnScroll>
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="mb-4 font-mono text-xs text-[#D4A72C] uppercase tracking-[0.2em]">
              08 // INITIATE ENGAGEMENT
            </div>

            {/* Heading (Figma reference) */}
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4rem] font-normal leading-[1.06] text-[#F8F9FA] tracking-tight">
              Have a system worth building?
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#94A3B8] font-normal leading-relaxed max-w-xl mt-6">
              Tell us what needs to move. We will scope the system boundaries, define the data contracts, and build the right engineering approach.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/contact"
                className="btn-brass-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 font-sans text-sm font-bold rounded"
              >
                <span>Start a Project</span>
                <ArrowRight size={14} />
              </Link>

              <a
                href="mailto:hello@nexarya.in"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-white/20 hover:border-white/40 text-white font-sans text-sm font-semibold rounded hover:bg-white/5 transition-colors"
              >
                <span>hello@nexarya.in</span>
              </a>
            </div>

            <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap gap-6 font-mono text-xs text-[#64748B]">
              <span>MUMBAI, INDIA</span>
              <span>•</span>
              <span>DIRECT SENIOR ENGINEERS</span>
              <span>•</span>
              <span>100% CODE &amp; IP OWNERSHIP</span>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
