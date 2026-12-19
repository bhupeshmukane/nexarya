import React, { useState, useEffect } from "react";
import SEOHead from "@/components/seo/SEOHead";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight } from "@/components/ui/Icons";
import { api } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";

export default function ContactInquiryPage() {
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    description: "",
    hp_field: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage("Please provide your name and work email.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await api.submitInquiry({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        description: formData.description,
        projectType: "Direct Scoping Inquiry",
        budget: "Flexible / scoping",
        timeline: "Immediate / active",
        phone: "",
        hp_field: formData.hp_field,
      });

      trackEvent("inquiry_submitted", { referenceId: res.referenceId });
      setSubmittedRef(res.referenceId);
    } catch (err: any) {
      console.error("Inquiry submission failed:", err);
      setErrorMessage(
        err.message ||
          "Failed to submit inquiry. Please email hello@nexarya.in directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F8F9FA] text-[#080E17] min-h-screen select-none">
      <SEOHead
        title="Start a Project & Scope Architecture | Nexarya"
        description="Initiate a software engineering engagement with Nexarya. Direct technical scoping for custom software, enterprise systems, and digital platforms."
        canonicalPath="/contact"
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
                <span>START A PROJECT // ENGAGEMENT INTAKE</span>
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] text-white leading-[1.08] tracking-[-0.025em] font-bold mb-6">
                Have a system{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  worth building?
                </span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] font-normal leading-relaxed max-w-2xl">
                Share your operational context and technical objectives. Our founding engineering leads will review your brief and respond directly.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Two-Column Consulting Intake */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Structured Form Card */}
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <div className="rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-10 shadow-xs">
                  {submittedRef ? (
                    <div className="space-y-4 py-4">
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#9A7218]">
                        SUBMISSION CONFIRMED
                      </div>
                      <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#080E17]">
                        Inquiry received.
                      </h2>
                      <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
                        Reference ID:{" "}
                        <span className="font-mono text-[#080E17] font-semibold">
                          {submittedRef}
                        </span>
                        . We will review your requirements and respond shortly.
                      </p>
                      <div className="pt-4">
                        <a
                          href="/"
                          className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-semibold text-[#080E17] hover:text-[#9A7218]"
                        >
                          <span>Return to home</span>
                          <ArrowRight size={13} />
                        </a>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {errorMessage && (
                        <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-700 font-sans text-xs">
                          {errorMessage}
                        </div>
                      )}

                      <input
                        type="text"
                        name="hp_field"
                        value={formData.hp_field}
                        onChange={(e) => handleChange("hp_field", e.target.value)}
                        className="hidden"
                        tabIndex={-1}
                        autoComplete="off"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2">
                            Your Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            placeholder="Jane Doe"
                            className="w-full px-3.5 py-3 rounded-lg bg-[#F8F9FA] border border-[#D4DDE6] focus:border-[#C99A2E] text-sm text-[#080E17] placeholder-[#94A3B8] focus:outline-none transition-colors font-sans"
                          />
                        </div>

                        <div>
                          <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="jane@organization.com"
                            className="w-full px-3.5 py-3 rounded-lg bg-[#F8F9FA] border border-[#D4DDE6] focus:border-[#C99A2E] text-sm text-[#080E17] placeholder-[#94A3B8] focus:outline-none transition-colors font-sans"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2">
                          Organization
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => handleChange("company", e.target.value)}
                          placeholder="Company or institution"
                          className="w-full px-3.5 py-3 rounded-lg bg-[#F8F9FA] border border-[#D4DDE6] focus:border-[#C99A2E] text-sm text-[#080E17] placeholder-[#94A3B8] focus:outline-none transition-colors font-sans"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2">
                          Project Scope &amp; Objectives
                        </label>
                        <textarea
                          rows={4}
                          value={formData.description}
                          onChange={(e) => handleChange("description", e.target.value)}
                          placeholder="Describe the problem, operational workflow, or system you want to engineer..."
                          className="w-full px-3.5 py-3 rounded-lg bg-[#F8F9FA] border border-[#D4DDE6] focus:border-[#C99A2E] text-sm text-[#080E17] placeholder-[#94A3B8] focus:outline-none transition-colors font-sans"
                        />
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <button
                          type="submit"
                          disabled={loading}
                          className="btn-brass-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded font-sans text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-50"
                        >
                          <span>{loading ? "Sending..." : "Submit Inquiry"}</span>
                          <ArrowRight size={13} />
                        </button>

                        <p className="font-sans text-xs text-[#475569]">
                          Direct email:{" "}
                          <a
                            href="mailto:hello@nexarya.in"
                            className="text-[#080E17] font-semibold underline"
                          >
                            hello@nexarya.in
                          </a>
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </RevealOnScroll>
            </div>

            {/* Right: Engagement Governance & Next Steps */}
            <div className="lg:col-span-5">
              <RevealOnScroll delayMs={60}>
                <div className="rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs space-y-6">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#9A7218] uppercase tracking-wider block mb-1">
                      ENGAGEMENT PROTOCOL
                    </span>
                    <h2 className="font-sans text-2xl font-bold text-[#080E17]">
                      What happens next
                    </h2>
                  </div>

                  <div className="space-y-5 divide-y divide-[#E2E8F0]">
                    <div className="pt-4 first:pt-0">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#9A7218]">01</span>
                        <h3 className="font-sans text-sm font-bold text-[#080E17]">
                          Technical Review
                        </h3>
                      </div>
                      <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1 pl-6 leading-relaxed">
                        Our engineering leads review your requirements and evaluate architectural feasibility.
                      </p>
                    </div>

                    <div className="pt-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#9A7218]">02</span>
                        <h3 className="font-sans text-sm font-bold text-[#080E17]">
                          Discovery Call
                        </h3>
                      </div>
                      <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1 pl-6 leading-relaxed">
                        We schedule a focused conversation to map workflows, constraints, and integration boundaries.
                      </p>
                    </div>

                    <div className="pt-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#9A7218]">03</span>
                        <h3 className="font-sans text-sm font-bold text-[#080E17]">
                          Architecture Proposal
                        </h3>
                      </div>
                      <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1 pl-6 leading-relaxed">
                        You receive a clear proposal outlining system architecture, milestones, and deliverables.
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#E2E8F0] font-mono text-[11px] text-[#475569] space-y-1">
                    <div>MUMBAI, INDIA &middot; OPERATING WORLDWIDE</div>
                    <div className="text-[#9A7218] font-semibold">
                      100% IP OWNERSHIP &middot; SENIOR-LED DELIVERY
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
