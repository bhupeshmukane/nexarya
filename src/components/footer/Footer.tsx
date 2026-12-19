import React from "react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/navigation/BrandLogo";

export default function Footer() {
  return (
    <footer className="relative bg-[#05080E] text-[#94A3B8] border-t border-white/10 select-none">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="md" theme="dark" />
            <p className="font-sans text-xs sm:text-sm text-[#94A3B8] max-w-sm leading-relaxed mt-4">
              Independent software engineering studio based in Mumbai. We design and build custom software, connected operational systems, and verifiable digital products.
            </p>
            <div className="pt-2 font-mono text-xs text-[#E5B53B]">
              BEYOND BUILD • MUMBAI, INDIA
            </div>
          </div>

          {/* Capabilities */}
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
              Capabilities
            </div>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              <li>
                <Link to="/solutions/custom-software" className="hover:text-white transition-colors">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link to="/solutions/ai-automation" className="hover:text-white transition-colors">
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link to="/solutions/business-systems" className="hover:text-white transition-colors">
                  Business Systems
                </Link>
              </li>
              <li>
                <Link to="/solutions/digital-products" className="hover:text-white transition-colors">
                  Digital Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio */}
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
              Studio
            </div>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About NEXARYA
                </Link>
              </li>
              <li>
                <Link to="/practice" className="hover:text-white transition-colors">
                  Engineering Practice
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-white transition-colors">
                  Delivery Process
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-white transition-colors">
                  All Case Files
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E5B53B] transition-colors font-semibold text-[#E5B53B]">
                  Start a Project →
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <div className="font-mono text-xs font-bold uppercase tracking-wider text-white mb-4">
              Resources
            </div>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Technical Insights
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">
                  Architecture Specs
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms of Service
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
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <a href="mailto:hello@nexarya.in" className="hover:text-white transition-colors">
              hello@nexarya.in
            </a>
            <Link to="/admin/login" className="hover:text-white transition-colors">
              Client Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
