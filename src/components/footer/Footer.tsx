import React, { useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/navigation/BrandLogo";

const SERVICE_AREAS = [
  "Mumbai",
  "Thane",
  "Navi Mumbai",
  "Kalyan",
  "Pune",
];

export default function Footer() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@nexarya.in");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard blocked — no-op
    }
  };

  return (
    <footer className="relative bg-[#080E17] text-[#94A3B8] border-t border-white/10 select-none overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C99A2E]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="bg-noise-dark pointer-events-none absolute inset-0"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="md" theme="dark" />
            <p className="font-sans text-xs sm:text-sm text-[#CBD5E1] max-w-sm leading-relaxed mt-4">
              Software engineering and digital products studio based in Mumbai. We build custom web applications, internal portals, and reliable backend systems.
            </p>
            <div className="pt-2 font-mono text-xs text-[#E5B53B]">
              BEYOND BUILD • MUMBAI, INDIA
            </div>
          </div>

          {/* Column 1: Solutions */}
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
              Solutions
            </div>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              <li>
                <Link to="/solutions/custom-software" className="hover:text-white transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link to="/solutions/digital-products" className="hover:text-white transition-colors">
                  Web &amp; Digital Platforms
                </Link>
              </li>
              <li>
                <Link to="/solutions/business-systems" className="hover:text-white transition-colors">
                  Internal Systems &amp; APIs
                </Link>
              </li>
              <li>
                <Link to="/solutions/ai-automation" className="hover:text-white transition-colors">
                  AI &amp; Automation
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Service Areas */}
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
              Service Areas
            </div>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="text-[#CBD5E1]">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </div>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              <li>
                <Link to="/work" className="hover:text-white transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-white transition-colors">
                  Delivery Process
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#E5B53B] hover:text-white transition-colors font-semibold">
                  Start a Project &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#64748B]">
          <div>
            &copy; {new Date().getFullYear()} NEXARYA. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <div className="inline-flex items-center gap-2">
              <a href="mailto:hello@nexarya.in" className="hover:text-white transition-colors">
                hello@nexarya.in
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className={`min-w-[58px] text-center px-2 py-0.5 rounded border text-[10px] transition-all duration-200 cursor-pointer ${
                  copiedEmail
                    ? "border-[#E5B53B] bg-[#E5B53B]/20 text-[#E5B53B]"
                    : "border-white/15 bg-white/5 hover:border-[#C99A2E] text-[#CBD5E1] hover:text-[#E5B53B]"
                }`}
              >
                {copiedEmail ? "Copied" : "Copy"}
              </button>
            </div>
            <Link to="/admin/login" className="hover:text-white transition-colors">
              Client Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
