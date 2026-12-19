import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight } from "@/components/ui/Icons";

const PRINCIPLES = [
  {
    num: "01",
    title: "Purpose-Built Systems",
    desc: "Solve real operational bottlenecks without premature abstractions or unnecessary complexity.",
  },
  {
    num: "02",
    title: "Engineering Discipline",
    desc: "Build with integrity and clarity. Enforce strict typing, verified contracts, and automated testing.",
  },
  {
    num: "03",
    title: "Long-Term Ownership",
    desc: "Create systems that adapt with organizational growth and remain 100% client-owned.",
  },
];

const PEOPLE = [
  { name: "Mahesh Nage", role: "Co-founder & Systems Strategy" },
  { name: "Sheel Nikalje", role: "Co-founder & Operational Delivery" },
  { name: "Bhupesh Mukane", role: "Co-founder & Architecture" },
  { name: "Pravin Epilli", role: "Co-founder & Design Systems" },
];

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-[#F8F9FA] text-[#080E17] min-h-screen select-none">
      <SEOHead
        title="About — Software Engineering Studio & Digital Products | Nexarya"
        description="Learn about Nexarya's engineering philosophy, core principles, and leadership team headquartered in Mumbai, India."
        canonicalPath="/about"
      />

      {/* Executive Deep-Navy Header */}
      <section className="relative bg-[#080E17] text-white pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99A2E]">
                <span className="w-6 h-[1px] bg-[#C99A2E]" />
                <span>ABOUT NEXARYA // STUDIO</span>
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] text-white leading-[1.08] tracking-[-0.025em] font-bold mb-6">
                We engineer digital systems{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  beyond the build.
                </span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] font-normal leading-relaxed max-w-2xl">
                NEXARYA is an independent software engineering and advisory studio headquartered in Mumbai, India, designing reliable platforms around real operational needs.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 3 Core Principles */}
      <section className="py-16 sm:py-24 border-b border-[#D4DDE6] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
            {PRINCIPLES.map((p, idx) => (
              <RevealOnScroll key={p.title} delayMs={idx * 40}>
                <div className="py-8 md:py-0 px-0 md:px-8 lg:px-10 first:pt-0 first:md:pl-0 last:pb-0 last:md:pr-0 space-y-3">
                  <span className="font-mono text-xs font-bold text-[#9A7218] block">
                    {p.num} // PRINCIPLE
                  </span>
                  <h2 className="font-sans text-2xl font-bold text-[#080E17]">
                    {p.title}
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Roster */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-2xl mb-12">
              <span className="font-mono text-xs font-semibold text-[#9A7218] uppercase tracking-[0.2em] block mb-2">
                LEADERSHIP
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#080E17] mb-3">
                Principal Team
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
                Senior builders leading architecture, systems strategy, delivery, and product design directly on every engagement.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PEOPLE.map((person, idx) => (
              <RevealOnScroll key={person.name} delayMs={idx * 40}>
                <div className="rounded-xl border border-[#D4DDE6] bg-white p-6 shadow-xs">
                  <div className="font-mono text-[10px] font-bold text-[#9A7218] uppercase tracking-wider mb-3">
                    CO-FOUNDER
                  </div>
                  <h3 className="font-sans text-lg font-bold text-[#080E17] mb-1">
                    {person.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#475569]">
                    {person.role}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Bottom CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="pt-8 border-t border-[#D4DDE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#080E17]">
                  Partner with NEXARYA.
                </h3>
                <p className="font-sans text-sm text-[#475569] mt-1">
                  Speak directly with our founding engineering team about your upcoming build.
                </p>
              </div>

              <Link
                to="/contact"
                className="btn-brass-glow inline-flex items-center justify-center gap-2 px-6 py-3 rounded font-sans text-xs sm:text-sm font-bold shrink-0 self-start sm:self-auto"
              >
                <span>Start a Project</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
