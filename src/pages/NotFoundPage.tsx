import React from "react";
import SEOHead from "@/components/seo/SEOHead";
import Button from "@/components/ui/Button";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center px-6 py-24 select-none">
      <SEOHead
        title="404 — Route Not Found | NEXARYA"
        description="The requested route does not exist within the NEXARYA platform."
      />

      <div className="max-w-md w-full text-center p-8 sm:p-12 rounded-xl bg-white border border-[#D4DDE6] shadow-xs">
        <div className="font-mono text-xs tracking-[0.2em] text-[#9A7218] uppercase mb-4 font-bold">
          SYSTEM NOT FOUND // 404
        </div>

        <h1 className="font-sans text-4xl sm:text-5xl font-bold text-[#080E17] mb-4">
          Route Not Found
        </h1>

        <p className="font-sans text-sm text-[#475569] leading-relaxed mb-8">
          The requested path could not be located on the server. The route may have been moved or decommissioned.
        </p>

        <div className="flex justify-center">
          <Button href="/" variant="primary" size="md">
            Return to Home
          </Button>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E2E8F0] font-mono text-[10px] text-[#64748B] uppercase tracking-wider">
          STATUS: 404_NOT_FOUND • NEXARYA
        </div>
      </div>
    </div>
  );
}
