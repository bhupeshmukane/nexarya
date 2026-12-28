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
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / docHeight));
      setProgress(next);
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

      {/* Minimal Right-Edge Desktop Section Telemetry Rail (Home only) */}
      {isHome && (
        <nav
          aria-label="Section Telemetry"
          className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2 select-none"
        >
          <div className="rounded-xl border border-[#D4DDE6]/30 bg-[#080E17]/85 backdrop-blur-md px-2.5 py-3 shadow-lg flex flex-col gap-2">
            {TELEMETRY_SECTIONS.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={active ? "location" : undefined}
                  className="group flex items-center gap-2 text-right cursor-pointer py-0.5"
                >
                  <span
                    className={`font-mono text-[10px] tracking-wider transition-colors duration-200 ${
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
      )}
    </>
  );
}
