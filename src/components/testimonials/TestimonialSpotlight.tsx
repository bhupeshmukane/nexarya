import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { api, type Testimonial } from "@/lib/api";
import { MonogramBadge } from "@/components/ui/AtelierIcons";

interface TestimonialSlide {
  quote: string;
  clientName: string;
  designation: string;
  company: string;
  project: string;
  projectSlug?: string;
  badge: string;
}

const DEFAULT_SPOTLIGHT_SLIDE: TestimonialSlide = {
  quote: "Nexarya took our fragmented, manual concession approval processes and engineered a reliable, role-governed platform. Their architectural discipline and milestone delivery made a complex institutional rollout predictable and verifiable.",
  clientName: "Rajesh Sharma",
  designation: "Head of Digital Infrastructure",
  company: "Western Transit & Education Consortium",
  project: "Railway Concession Management System",
  projectSlug: "railway-concession-management",
  badge: "RS",
};

export default function TestimonialSpotlight() {
  const [slides, setSlides] = useState<TestimonialSlide[]>([DEFAULT_SPOTLIGHT_SLIDE]);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    let isMounted = true;
    api.getTestimonials()
      .then((data) => {
        if (isMounted && Array.isArray(data?.testimonials) && data.testimonials.length > 0) {
          const mapped: TestimonialSlide[] = data.testimonials.map((t) => {
            const name = t.client_name || "Client";
            const initials = name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .substring(0, 2)
              .toUpperCase();

            return {
              quote: t.quote || DEFAULT_SPOTLIGHT_SLIDE.quote,
              clientName: name,
              designation: t.designation || "",
              company: t.company || "",
              project: t.project || "Custom Software Engineering",
              projectSlug: t.project?.toLowerCase().includes("railway")
                ? "railway-concession-management"
                : undefined,
              badge: initials || "NX",
            };
          });
          setSlides(mapped);
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const slide = slides[currentIdx] || DEFAULT_SPOTLIGHT_SLIDE;

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="clients"
      aria-label="Client Verification"
      className="blueprint-grid-light relative bg-[#F8F9FA] py-16 sm:py-20 border-b border-[#D4DDE6] select-none"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <RevealOnScroll>
          <div className="max-w-4xl mx-auto">
            
            {/* Header Badge */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 mb-2 font-mono text-xs font-semibold text-[#C59A3D] uppercase tracking-[0.2em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C59A3D]" />
                <span>// 06 / CLIENT VERIFICATION</span>
              </div>
              <h2 className="font-sans-primary text-2xl sm:text-3xl font-bold text-[#0A121D] tracking-tight">
                Built with partners,
                <span className="font-editorial-serif italic font-normal text-[#C59A3D] ml-2">
                  verified in practice.
                </span>
              </h2>
            </div>

            {/* Minimal Quote Card with High-Contrast Attribution */}
            <div className="rounded-2xl border border-[#D4DDE6] bg-white p-6 sm:p-10 lg:p-12 shadow-sm text-center">
              
              {/* Monogram Badge */}
              <div className="flex justify-center mb-5 sm:mb-6">
                <MonogramBadge letters={slide.badge} size="lg" />
              </div>

              {/* Editorial Quote */}
              <blockquote className="font-editorial-serif text-xl sm:text-2xl lg:text-[1.85rem] font-normal italic text-[#0A121D] leading-relaxed max-w-3xl mx-auto mb-6 sm:mb-8">
                &ldquo;{slide.quote}&rdquo;
              </blockquote>

              {/* High-Contrast Attribution */}
              <div className="space-y-1.5 mb-6 sm:mb-8">
                <div className="font-sans text-base sm:text-lg font-bold text-[#090A0D]">
                  {slide.clientName}
                </div>
                <div className="font-sans text-xs sm:text-sm font-medium text-[#334155]">
                  {slide.designation}
                  {slide.designation && slide.company ? " • " : ""}
                  <span className="text-[#0F1725] font-semibold">{slide.company}</span>
                </div>
                {slide.project && (
                  <div className="pt-1">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-[#F1F5F9] border border-[#CBD5E1] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0F1725]">
                      {slide.project}
                    </span>
                  </div>
                )}
              </div>

              {/* Bottom Actions Row */}
              <div className="pt-5 sm:pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-3">
                {slide.projectSlug ? (
                  <Link
                    to={`/work/${slide.projectSlug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#0A121D] hover:text-[#9A7218] transition-colors uppercase tracking-wider"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRight size={12} />
                  </Link>
                ) : (
                  <span className="font-mono text-[11px] font-semibold text-[#475569]">
                    VERIFIED CLIENT REVIEW
                  </span>
                )}

                {slides.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      aria-label="Previous quote"
                      className="w-8 h-8 rounded-full border border-[#D4DDE6] flex items-center justify-center text-[#0A121D] hover:border-[#C59A3D] hover:text-[#C59A3D] transition-colors"
                    >
                      <ArrowLeft size={13} />
                    </button>
                    <span className="font-mono text-xs text-[#8D9CAA]">
                      {currentIdx + 1} / {slides.length}
                    </span>
                    <button
                      onClick={handleNext}
                      aria-label="Next quote"
                      className="w-8 h-8 rounded-full border border-[#D4DDE6] flex items-center justify-center text-[#0A121D] hover:border-[#C59A3D] hover:text-[#C59A3D] transition-colors"
                    >
                      <ArrowRight size={13} />
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
