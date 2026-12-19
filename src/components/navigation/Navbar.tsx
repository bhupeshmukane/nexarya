import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "@/components/ui/Icons";
import BrandLogo from "./BrandLogo";

const NAV_LINKS = [
  { label: "Capabilities", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "Practice", href: "/practice" },
  { label: "Process", href: "/process" },
  { label: "Insights", href: "/insights" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-enterprise select-none ${
          isScrolled
            ? "bg-[#080E17]/92 backdrop-blur-md border-b border-white/10 py-3.5 shadow-md"
            : "bg-[#080E17] border-b border-transparent py-4 sm:py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center">
            <BrandLogo size="md" theme="dark" />
          </div>

          {/* Desktop Direct Links (Figma reference) */}
          <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                location.pathname === item.href ||
                (item.href !== "/" && location.pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`text-[13px] font-sans font-medium transition-colors tracking-wide ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-[#94A3B8] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Figma-approved Solid Gold Button */}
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
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 text-[#94A3B8] hover:text-white"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] z-40 bg-[#080E17]/98 backdrop-blur-xl md:hidden px-6 py-8 flex flex-col justify-between border-t border-white/10 animate-fade-in">
          <nav className="flex flex-col space-y-5">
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
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-sans font-semibold text-[#F8F9FA] hover:text-[#E5B53B] transition-colors py-2 border-b border-white/5"
            >
              About
            </Link>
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
