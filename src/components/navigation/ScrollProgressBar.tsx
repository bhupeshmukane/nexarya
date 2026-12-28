import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const TELEMETRY_SECTIONS = [
  { id: "hero", num: "01", label: "Hero" },
  { id: "work", num: "02", label: "Work" },
  { id: "process", num: "03", label: "Process" },
  { id: "capabilities", num: "04", label: "Solutions" },
  { id: "contact", num: "05", label: "Contact" },
];

export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  const [showRail, setShowRail] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
      } else {
        const next = Math.min(1, Math.max(0, window.scrollY / docHeight));
        setProgress(next);
      }
      setShowRail(window.scrollY >= 420);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = 0;
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) return;

    const elements = TELEMETRY_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => Boolean(el));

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
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Top 2px Brass Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#C99A2E] via-[#E5B53B] to-[#C99A2E] transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Slim Right-Edge Dot-and-Tick Telemetry Rail (Hidden over Hero, hover-pill labels) */}
      {isHome && (
        <nav
          aria-label="Section Telemetry"
          className={`hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 select-none transition-opacity duration-300 ease-enterprise ${
            showRail ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="rounded-full border border-[#D4DDE6]/60 bg-[#080E17]/80 backdrop-blur-md px-1.5 py-2.5 shadow-md flex flex-col items-center gap-2.5">
            {TELEMETRY_SECTIONS.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={`${item.num} ${item.label}`}
                  onClick={() => scrollToSection(item.id)}
                  aria-label={`Jump to ${item.num} ${item.label}`}
                  aria-current={active ? "location" : undefined}
                  className="group relative flex items-center justify-center w-4 h-4 cursor-pointer"
                >
                  {/* Hover Label Pill */}
                  <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-md border border-white/15 bg-[#080E17]/95 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#E5B53B] shadow-md opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 ease-enterprise">
                    {item.num} {item.label}
                  </span>

                  {/* Dot-and-Tick Indicator */}
                  <span
                    className={`rounded-full transition-all duration-300 ease-enterprise ${
                      active
                        ? "w-2 h-2 bg-[#E5B53B] ring-2 ring-[#E5B53B]/30"
                        : "w-1.5 h-1.5 bg-white/35 group-hover:bg-white/80 group-hover:scale-125"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </>
  );
}
