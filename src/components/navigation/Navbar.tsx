import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "@/components/ui/Icons";
import BrandLogo from "./BrandLogo";

const SOLUTIONS_DROPDOWN = [
  { label: "All Solutions", href: "/solutions" },
  { label: "Custom Software Engineering", href: "/solutions/custom-software" },
  { label: "AI & Workflow Automation", href: "/solutions/ai-automation" },
  { label: "Enterprise Business Systems", href: "/solutions/business-systems" },
  { label: "Digital Products & Portals", href: "/solutions/digital-products" },
];

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsSolutionsOpen(false);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsSolutionsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSolutionsOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isSolutionsActive = location.pathname.startsWith("/solutions");

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-enterprise select-none ${
          isScrolled
            ? "bg-[#080E17]/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-md"
            : "bg-[#080E17] border-b border-white/10 py-4 sm:py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center">
            <BrandLogo size="md" theme="dark" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {/* Solutions Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsSolutionsOpen(true)}
              onMouseLeave={() => setIsSolutionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsSolutionsOpen((prev) => !prev)}
                aria-expanded={isSolutionsOpen}
                aria-controls="solutions-desktop-menu"
                aria-haspopup="true"
                className={`relative py-1 inline-flex items-center gap-1.5 text-[13px] font-sans font-medium transition-colors tracking-wide cursor-pointer ${
                  isSolutionsActive
                    ? "text-white font-semibold"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${
                    isSolutionsOpen ? "rotate-180 text-[#E5B53B]" : ""
                  }`}
                />
                {isSolutionsActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#C99A2E]"
                  />
                )}
              </button>

              {isSolutionsOpen && (
                <div
                  id="solutions-desktop-menu"
                  role="menu"
                  className="absolute left-0 top-full pt-3 w-64 z-50"
                >
                  <div className="rounded-xl border border-white/10 bg-[#0C1420] shadow-xl py-2">
                    {SOLUTIONS_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        to={item.href}
                        role="menuitem"
                        onClick={() => setIsSolutionsOpen(false)}
                        className="block px-4 py-2.5 font-sans text-xs font-medium text-[#CBD5E1] hover:text-[#E5B53B] hover:bg-white/5 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href !== "/" && location.pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-[13px] font-sans font-medium transition-colors tracking-wide ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#C99A2E]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Primary Brass Button */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/contact"
              className="btn-brass-glow px-5 py-2.5 font-sans text-xs sm:text-[13px] font-bold rounded flex items-center gap-1.5"
            >
              <span>Start a Project</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden p-2 text-[#94A3B8] hover:text-white cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-0 top-[65px] z-40 bg-[#080E17]/98 backdrop-blur-xl md:hidden px-6 py-8 flex flex-col justify-between border-t border-white/10 overflow-y-auto"
        >
          <nav className="flex flex-col space-y-4">
            <div className="pb-3 border-b border-white/10">
              <Link
                to="/solutions"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-sans font-semibold text-[#F8F9FA] hover:text-[#E5B53B] transition-colors block mb-2"
              >
                Solutions
              </Link>
              <div className="pl-3 space-y-2 border-l border-white/10">
                {SOLUTIONS_DROPDOWN.slice(1).map((sub) => (
                  <Link
                    key={sub.href}
                    to={sub.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-sm font-sans text-[#94A3B8] hover:text-[#E5B53B]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>

            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-sans font-semibold text-[#F8F9FA] hover:text-[#E5B53B] transition-colors py-2 border-b border-white/5"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10">
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 bg-[#E5B53B] hover:bg-[#F3C44E] text-[#080E17] font-sans text-sm font-bold rounded text-center flex items-center justify-center gap-2 shadow-md"
            >
              <span>Start a Project</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
