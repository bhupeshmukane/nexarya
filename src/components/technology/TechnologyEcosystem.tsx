import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface TechItem {
  name: string;
  category: string;
  mark: string;
  accent: string;
}

const TECHNOLOGIES: TechItem[] = [
  { name: "React", category: "Frontend", mark: "Re", accent: "text-sky-600 bg-sky-50 border-sky-200" },
  { name: "Next.js", category: "Framework", mark: "Nx", accent: "text-[#080E17] bg-slate-100 border-slate-300" },
  { name: "Spring Boot", category: "Backend", mark: "SB", accent: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  { name: "Java", category: "Enterprise", mark: "Jv", accent: "text-amber-700 bg-amber-50 border-amber-200" },
  { name: "Python", category: "Services / AI", mark: "Py", accent: "text-blue-700 bg-blue-50 border-blue-200" },
  { name: "Node.js", category: "Runtime", mark: "Nd", accent: "text-green-700 bg-green-50 border-green-200" },
  { name: "MySQL", category: "Relational", mark: "My", accent: "text-cyan-700 bg-cyan-50 border-cyan-200" },
  { name: "PostgreSQL", category: "Relational", mark: "Pg", accent: "text-indigo-700 bg-indigo-50 border-indigo-200" },
  { name: "Supabase", category: "Auth & DB", mark: "Sb", accent: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  { name: "Cloudflare", category: "Edge / DNS", mark: "Cf", accent: "text-orange-700 bg-orange-50 border-orange-200" },
  { name: "Docker", category: "Containers", mark: "Dk", accent: "text-sky-700 bg-sky-50 border-sky-200" },
];

export default function TechnologyEcosystem() {
  return (
    <section
      id="technology"
      aria-labelledby="tech-ecosystem-heading"
      className="relative bg-white py-14 sm:py-18 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
              TECHNOLOGIES WE USE
            </div>
            <h2
              id="tech-ecosystem-heading"
              className="font-sans text-2xl sm:text-3xl font-bold text-[#080E17] tracking-tight"
            >
              Proven enterprise stack,{" "}
              <span className="font-editorial italic font-normal text-[#9A7218]">
                chosen for longevity.
              </span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Sleek Visual Logo Strip */}
        <ScrollReveal delayMs={60}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8F9FA] hover:bg-white hover:border-[#C99A2E]/60 hover:shadow-sm transition-all duration-200"
              >
                <span
                  className={`w-9 h-9 rounded-lg border font-mono text-xs font-bold flex items-center justify-center shrink-0 ${tech.accent}`}
                >
                  {tech.mark}
                </span>
                <div className="min-w-0">
                  <div className="font-sans text-sm font-bold text-[#080E17] truncate">
                    {tech.name}
                  </div>
                  <div className="font-mono text-[10px] text-[#64748B] truncate">
                    {tech.category}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
