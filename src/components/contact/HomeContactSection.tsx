import React, { useState } from "react";
import { ArrowRight, Mail } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { api } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";

const SCOPE_CHIPS = [
  "Website / Redesign",
  "Custom Web App",
  "Internal Portal / API",
] as const;

export default function HomeContactSection() {
  const [loading, setLoading] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedScope, setSelectedScope] = useState<string>(SCOPE_CHIPS[1]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@nexarya.in");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked — no-op
    }
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    description: "",
    hp_field: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMessage("Please enter your name and email address.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await api.submitInquiry({
        name: formData.name,
        email: formData.email,
        company: "",
        description: `[Scope: ${selectedScope}] ${formData.description}`.trim(),
        projectType: selectedScope,
        budget: "Flexible / scoping",
        timeline: "Immediate / active",
        phone: "",
        hp_field: formData.hp_field,
      });

      trackEvent("inquiry_submitted", { referenceId: res.referenceId });
      setSubmittedRef(res.referenceId);
      setFormData({ name: "", email: "", description: "", hp_field: "" });
    } catch (err: any) {
      setErrorMessage(
        err?.message ||
          "Could not submit inquiry right now. Please email hello@nexarya.in directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="home-contact-heading"
      className="relative bg-[#F8F9FA] py-16 sm:py-20 select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brass-ink tabular-nums">
                06 / CONTACT
              </div>
              <h2
                id="home-contact-heading"
                className="font-sans text-balance text-3xl sm:text-4xl font-bold text-[#080E17] leading-[1.12] tracking-tight mb-4"
              >
                Tell us what you are{" "}
                <span className="font-editorial italic font-normal text-brass-ink">
                  building.
                </span>
              </h2>
              <p className="font-sans text-balance text-sm sm:text-base text-[#475569] leading-relaxed mb-8">
                Share a brief overview of your website, web app, or internal system. We will review your requirements and follow up with next steps.
              </p>

              <div className="rounded-xl border border-[#D4DDE6] bg-white overflow-hidden shadow-xs">
                {/* Dark Telemetry Dispatch Header */}
                <div className="relative px-6 py-3.5 bg-[#060B14] border-b border-white/10 flex items-center justify-between overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent animate-beam-travel"
                  />
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-telemetry-ping" />
                    <span>DISPATCH // MUMBAI, IN</span>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                    ACCEPTING SCOPES
                  </span>
                </div>

                <div className="p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#080E17] text-[#E5B53B] flex items-center justify-center shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      DIRECT EMAIL
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
                      <a
                        href="mailto:hello@nexarya.in"
                        className="font-sans text-sm font-bold text-[#080E17] hover:text-[#9A7218] transition-colors"
                      >
                        hello@nexarya.in
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-live="polite"
                        className={`min-w-[58px] text-center px-2 py-0.5 rounded border font-mono text-[10px] font-semibold transition-all duration-200 cursor-pointer ${
                          copiedEmail
                            ? "border-[#8F6814] bg-[#8F6814] text-white"
                            : "border-[#D4DDE6] bg-[#F8F9FA] hover:border-[#8F6814] text-[#334155] hover:text-[#080E17]"
                        }`}
                      >
                        {copiedEmail ? "Copied" : "Copy"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      LOCATION
                    </div>
                    <div className="font-sans text-sm font-semibold text-[#080E17] mt-0.5">
                      Mumbai, Maharashtra
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                      RESPONSE WINDOW
                    </div>
                    <div className="font-sans text-sm font-semibold text-[#080E17] mt-0.5">
                      Within 1 business day
                    </div>
                  </div>
                </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delayMs={70}>
              <div className="rounded-xl border border-[#D4DDE6] bg-white p-6 sm:p-8 shadow-sm">
                {submittedRef ? (
                  <div className="py-6 space-y-3">
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#9A7218]">
                      INQUIRY RECEIVED
                    </div>
                    <h3 className="font-sans text-2xl font-bold text-[#080E17]">
                      Thank you — we have received your brief.
                    </h3>
                    <p className="font-sans text-sm text-[#475569]">
                      Reference ID:{" "}
                      <span className="font-mono font-semibold text-[#080E17]">
                        {submittedRef}
                      </span>
                      . We will respond within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="mt-2 font-mono text-xs font-semibold text-[#9A7218] hover:text-[#080E17] underline cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {errorMessage && (
                      <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 font-sans text-xs">
                        {errorMessage}
                      </div>
                    )}

                    <input
                      type="text"
                      name="hp_field"
                      value={formData.hp_field}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, hp_field: e.target.value }))
                      }
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="home-name"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2"
                        >
                          Name *
                        </label>
                        <input
                          id="home-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] border border-[#D4DDE6] focus:border-[#C99A2E] text-sm text-[#080E17] placeholder-[#94A3B8] focus:outline-none transition-colors font-sans"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="home-email"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2"
                        >
                          Email *
                        </label>
                        <input
                          id="home-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] border border-[#D4DDE6] focus:border-[#C99A2E] text-sm text-[#080E17] placeholder-[#94A3B8] focus:outline-none transition-colors font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2">
                        Project Scope
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {SCOPE_CHIPS.map((chip) => {
                          const active = selectedScope === chip;
                          return (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => setSelectedScope(chip)}
                              aria-pressed={active}
                              className={`px-3 py-1.5 rounded-full font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#080E17] text-[#E5B53B] border-[#080E17]"
                                  : "bg-[#F8F9FA] text-[#334155] border-[#D4DDE6] hover:border-[#8F6814]"
                              }`}
                            >
                              {chip}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="home-details"
                        className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#334155] mb-2"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="home-details"
                        rows={4}
                        value={formData.description}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            description: e.target.value,
                          }))
                        }
                        placeholder="Briefly describe what you want to build, key features, or target timeline..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#F8F9FA] border border-[#D4DDE6] focus:border-[#C99A2E] text-sm text-[#080E17] placeholder-[#94A3B8] focus:outline-none transition-colors font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="group btn-brass-glow inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded font-sans text-sm font-bold cursor-pointer disabled:opacity-50"
                    >
                      <span>{loading ? "Sending..." : "Send Project Inquiry"}</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                      />
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
