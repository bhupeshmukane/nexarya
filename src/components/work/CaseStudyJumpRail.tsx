import React, { useEffect, useState } from "react";

export interface JumpSection {
  id: string;
  num: string;
  label: string;
}

export default function CaseStudyJumpRail({
  sections,
}: {
  sections: JumpSection[];
}) {
  const [activeId, setActiveId] = useState(sections[0]?.id || "");

  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -50% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Case Study Sections"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end select-none"
    >
      <div className="rounded-xl border border-[#D4DDE6]/60 bg-[#080E17]/90 backdrop-blur-md px-3 py-3 shadow-lg flex flex-col gap-2">
        {sections.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-current={active ? "location" : undefined}
              className="group flex items-center gap-2 text-right cursor-pointer py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-wider transition-colors duration-200 tabular-nums ${
                  active
                    ? "text-[#E5B53B] font-bold"
                    : "text-[#94A3B8] group-hover:text-white"
                }`}
              >
                {item.num} {item.label}
              </span>
              <span
                className={`h-[2px] rounded-full transition-all duration-300 ease-enterprise ${
                  active
                    ? "w-4 bg-[#E5B53B]"
                    : "w-1.5 bg-white/25 group-hover:w-3 group-hover:bg-white/60"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
