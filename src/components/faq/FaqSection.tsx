import React, { useState } from "react";
import { ChevronDown } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

const FAQS = [
  {
    q: "What is the typical timeline for a project?",
    a: "A focused business website or redesign typically takes 2–3 weeks from finalized content and scope. Custom full-stack web apps, internal portals, or API-backed systems generally run 4–8 weeks depending on the number of roles, integrations, and approval workflows.",
  },
  {
    q: "Are your builds mobile-responsive and SEO-ready?",
    a: "Yes. Every interface is tested across mobile (375px+), tablet, and desktop viewports. We configure semantic HTML headings, meta descriptions, Open Graph tags, canonical URLs (no www/root conflicts), and clean sitemap structure.",
  },
  {
    q: "Do you handle domain, hosting, and Cloudflare DNS/SSL setup?",
    a: "Yes. We can deploy directly to Cloudflare Pages, Cloudflare Workers, or your preferred cloud environment, configure DNS records, enforce HTTPS/SSL, and set up staging previews before going live.",
  },
  {
    q: "Who owns the source code, and how does post-launch maintenance work?",
    a: "You retain 100% ownership of the source code, database schemas, and repository upon completion. We also provide handover documentation and offer optional ongoing maintenance or feature iterations if your team wants continued support.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative bg-white py-16 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brass-ink tabular-nums">
              05 / FAQ
            </div>
            <h2
              id="faq-heading"
              className="font-sans text-balance text-3xl sm:text-4xl font-bold text-[#080E17] tracking-tight"
            >
              Common questions{" "}
              <span className="font-editorial italic font-normal text-brass-ink">
                before starting.
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            const triggerId = `faq-trigger-${idx}`;
            return (
              <ScrollReveal key={item.q} delayMs={idx * 45}>
                <div
                  className={`relative rounded-xl border overflow-hidden transition-all duration-300 ease-enterprise ${
                    isOpen
                      ? "border-sky-500/50 bg-white shadow-sm"
                      : "border-[#D4DDE6] bg-[#F8F9FA] hover:border-[#C99A2E]/60"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-sky-500 to-[#C99A2E] transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <button
                    id={triggerId}
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-sans text-sm sm:text-base font-bold text-[#080E17]">
                      {item.q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-[#9A7218] shrink-0 transition-transform duration-300 ease-enterprise ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-enterprise ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-5 pt-1 border-t border-[#E2E8F0] bg-white">
                        <p className="font-sans text-sm text-[#475569] leading-relaxed pt-3">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
