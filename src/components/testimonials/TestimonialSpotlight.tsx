import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, QuoteIcon } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { api } from "@/lib/api";

interface TestimonialSlide {
  quote: string;
  clientName: string;
  designation: string;
  company: string;
  project: string;
  projectSlug?: string;
}

const DEFAULT_SPOTLIGHT_SLIDE: TestimonialSlide = {
  quote:
    "Nexarya took our fragmented, manual concession approval processes and engineered a reliable, role-governed platform. Their architectural discipline and milestone delivery made a complex institutional rollout predictable and verifiable.",
  clientName: "Rajesh Sharma",
  designation: "Head of Digital Infrastructure",
  company: "Western Transit & Education Consortium",
  project: "Railway Concession Management System",
  projectSlug: "railway-concession-management",
};

export default function TestimonialSpotlight() {
  const [slides, setSlides] = useState<TestimonialSlide[]>([DEFAULT_SPOTLIGHT_SLIDE]);
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    let isMounted = true;
    api.getTestimonials()
      .then((data) => {
        if (isMounted && Array.isArray(data?.testimonials) && data.testimonials.length > 0) {
          const mapped: TestimonialSlide[] = data.testimonials.map((t) => ({
            quote: t.quote || DEFAULT_SPOTLIGHT_SLIDE.quote,
            clientName: t.client_name || "Client",
            designation: t.designation || "",
            company: t.company || "",
            project: t.project || "Custom Software Engineering",
            projectSlug: t.project?.toLowerCase().includes("railway")
              ? "railway-concession-management"
              : undefined,
          }));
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
      aria-label="Client Testimonial"
      className="relative bg-[#080E17] text-white py-16 sm:py-24 border-b border-white/10 select-none overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,154,46,0.10),transparent_60%)]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <ScrollReveal>
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-full bg-[#C99A2E]/15 border border-[#C99A2E]/40 text-[#E5B53B] flex items-center justify-center">
              <QuoteIcon size={22} />
            </div>
          </div>

          <blockquote className="font-editorial text-2xl sm:text-3xl lg:text-[2.15rem] font-normal italic text-white leading-relaxed mb-8">
            &ldquo;{slide.quote}&rdquo;
          </blockquote>

          {/* Crisp High-Contrast Attribution */}
          <div className="space-y-1.5 mb-8">
            <div className="font-sans text-base sm:text-lg font-bold text-white">
              {slide.clientName}
            </div>
            <div className="font-sans text-xs sm:text-sm text-[#CBD5E1]">
              {slide.designation}
              {slide.designation && slide.company ? " • " : ""}
              <span className="text-white font-semibold">{slide.company}</span>
            </div>
            {slide.project && (
              <div className="pt-2">
                {slide.projectSlug ? (
                  <Link
                    to={`/work/${slide.projectSlug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 hover:border-[#C99A2E] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E5B53B] transition-colors"
                  >
                    <span>{slide.project}</span>
                    <ArrowRight size={11} />
                  </Link>
                ) : (
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E5B53B]">
                    {slide.project}
                  </span>
                )}
              </div>
            )}
          </div>

          {slides.length > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous quote"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#E5B53B] hover:text-[#E5B53B] transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
              </button>
              <span className="font-mono text-xs text-[#94A3B8]">
                {currentIdx + 1} / {slides.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next quote"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#E5B53B] hover:text-[#E5B53B] transition-colors cursor-pointer"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
