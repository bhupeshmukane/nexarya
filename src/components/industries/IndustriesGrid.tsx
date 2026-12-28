import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";

const INDUSTRIES = [
  {
    title: "Education & EdTech",
    desc: "Interactive STEM learning portals, curriculum catalogs, and institutional student workflows.",
    image: "/editorial/solutions-digital-products.jpg",
    href: "/work/stemfusion",
  },
  {
    title: "Transit & Institutional",
    desc: "Role-governed verification consoles, pass approvals, and compliance audit trails.",
    image: "/editorial/work-header.jpg",
    href: "/work/railway-concession-management",
  },
  {
    title: "Workforce & Operations",
    desc: "Shift roster coordination, availability matrices, and real-time team scheduling.",
    image: "/engineering/engineering-studio-workspace.jpg",
    href: "/solutions/business-systems",
  },
  {
    title: "Applied AI",
    desc: "Structured intake pipelines, automated parsing, and deterministic workflow orchestration.",
    image: "/editorial/solutions-ai-automation.jpg",
    href: "/solutions/ai-automation",
  },
  {
    title: "SaaS & Startups",
    desc: "Multi-tenant product engineering, subscription billing rails, and scalable web architectures.",
    image: "/engineering/engineering-studio-developer.jpg",
    href: "/solutions/saas",
  },
  {
    title: "Enterprise Internal Tools",
    desc: "Custom admin portals, operational dashboards, and legacy system integrations.",
    image: "/editorial/solutions-business-systems.jpg",
    href: "/solutions/custom-software",
  },
];

export default function IndustriesGrid() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative bg-white py-16 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
              INDUSTRIES WE SERVE
            </div>
            <h2
              id="industries-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.12] tracking-tight mb-4"
            >
              Domain-aligned systems{" "}
              <span className="font-editorial italic font-normal text-[#9A7218]">
                across sectors.
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
              Practical software architectures tailored to the operational realities and compliance needs of each industry.
            </p>
          </div>
        </ScrollReveal>

        {/* 3-Column Photo Overlay Grid (6 Tiles) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {INDUSTRIES.map((item, idx) => (
            <ScrollReveal key={item.title} delayMs={idx * 50}>
              <Link
                to={item.href}
                className="group relative block h-64 sm:h-72 rounded-xl overflow-hidden border border-[#D4DDE6] bg-[#080E17] shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.55] transition-transform duration-500 ease-enterprise group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080E17]/95 via-[#080E17]/55 to-transparent" />

                <div className="relative z-10 h-full p-6 flex flex-col justify-end">
                  <div className="w-8 h-[2px] bg-[#C99A2E] mb-3 transition-all duration-300 group-hover:w-12" />
                  <h3 className="font-sans text-xl font-bold text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] leading-relaxed line-clamp-2 mb-3">
                    {item.desc}
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E5B53B]">
                    <span>Explore</span>
                    <ArrowRight
                      size={12}
                      className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
