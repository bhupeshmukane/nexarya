import React from "react";

const STACK_ITEMS = [
  { name: "React", dot: "bg-sky-500" },
  { name: "Next.js", dot: "bg-sky-500" },
  { name: "TypeScript", dot: "bg-sky-500" },
  { name: "Tailwind CSS", dot: "bg-sky-500" },
  { name: "Spring Boot", dot: "bg-amber-500" },
  { name: "Java", dot: "bg-amber-500" },
  { name: "Python", dot: "bg-amber-500" },
  { name: "FastAPI", dot: "bg-amber-500" },
  { name: "Node.js", dot: "bg-amber-500" },
  { name: "MySQL", dot: "bg-emerald-500" },
  { name: "PostgreSQL", dot: "bg-emerald-500" },
  { name: "Supabase", dot: "bg-emerald-500" },
  { name: "Cloudflare", dot: "bg-emerald-500" },
];

export default function TechMarquee() {
  return (
    <section
      aria-label="Core Technology Stack"
      className="relative bg-[#F8F9FA] py-5 border-b border-[#E2E8F0] select-none overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center gap-4">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brass-ink shrink-0">
          CORE STACK
        </span>

        {/* Marquee Container with Left/Right Edge Masks & Pause on Hover */}
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:w-full motion-reduce:gap-y-2">
            {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                aria-hidden={idx >= STACK_ITEMS.length}
                className={`inline-flex items-center gap-2 px-4 py-1.5 mr-3 rounded-full border border-[#D4DDE6] bg-white hover:border-sky-400/70 hover:-translate-y-0.5 transition-all duration-200 font-mono text-xs font-medium text-[#080E17] shrink-0 shadow-2xs ${
                  idx >= STACK_ITEMS.length ? "motion-reduce:hidden" : ""
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${item.dot}`} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
