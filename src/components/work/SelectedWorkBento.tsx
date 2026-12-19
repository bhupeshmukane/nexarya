import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldIcon,
  GlobeIcon,
  GridIcon,
  AiBurstIcon,
} from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SHIPPED_WORK } from "@/lib/constants/workData";

const ICON_BY_ID: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  railway: ShieldIcon,
  stemfusion: GlobeIcon,
  datastraw: GridIcon,
  briefready: AiBurstIcon,
};

export default function SelectedWorkBento() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative bg-[#F8F9FA] py-16 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
              PLATFORMS &amp; SHIPPED SYSTEMS
            </div>
            <h2
              id="selected-work-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.12] tracking-tight mb-4"
            >
              Production builds{" "}
              <span className="font-editorial italic font-normal text-[#9A7218]">
                in daily operation.
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
              Verified software platforms and internal operational tools engineered for institutional reliability.
            </p>
          </div>
        </ScrollReveal>

        {/* 4-Column / 2x2 Visual Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SHIPPED_WORK.map((work, idx) => {
            const Icon = ICON_BY_ID[work.id] || GlobeIcon;
            return (
              <ScrollReveal key={work.id} delayMs={idx * 60}>
                <article className="group h-full rounded-xl border border-[#D4DDE6] bg-white shadow-sm hover:shadow-lg hover:border-[#C99A2E]/60 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise overflow-hidden flex flex-col justify-between">
                  <div>
                    {/* Crisp Top Visual Header */}
                    <div className="bg-[#080E17] p-5 border-b border-white/10 flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-[#C99A2E]/15 border border-[#C99A2E]/40 text-[#E5B53B] flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <span className="px-2.5 py-1 rounded bg-white/10 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#E2E8F0]">
                        {work.sector}
                      </span>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <h3 className="font-sans text-lg font-bold text-[#080E17] mb-2.5 leading-snug">
                        {work.title}
                      </h3>
                      <p className="font-sans text-sm text-[#475569] leading-relaxed mb-4">
                        {work.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {work.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-[#F1F5F9] border border-[#E2E8F0] font-mono text-[10px] text-[#334155]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Full-Width Navy/Brass Bottom Action Bar */}
                  <Link
                    to={`/work/${work.slug}`}
                    className="w-full px-6 py-3.5 bg-[#080E17] group-hover:bg-[#111C2D] text-[#E5B53B] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowRight
                      size={13}
                      className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
