import React from "react";
import SEOHead from "@/components/seo/SEOHead";
import Hero from "@/components/hero/Hero";
import WhyTeamsCallUs from "@/components/engineering/WhyTeamsCallUs";
import SelectedWorkLedger from "@/components/work/SelectedWorkLedger";
import ProcessSection from "@/components/process/ProcessSection";
import TechMarquee from "@/components/technology/TechMarquee";
import Capabilities from "@/components/capabilities/Capabilities";
import FaqSection from "@/components/faq/FaqSection";
import HomeContactSection from "@/components/contact/HomeContactSection";

export default function HomePage() {
  return (
    <div className="selection:bg-[#C99A2E]/30 selection:text-[#080E17]">
      <SEOHead
        title="NEXARYA — Precision Software Engineering Studio"
        description="NEXARYA is a Mumbai-based software engineering studio building custom web applications, internal business portals, and reliable backend systems."
        canonicalPath="/"
      />

      {/* 01. Asymmetric Hero with Point-Cloud Node Constellation */}
      <Hero />

      {/* 02. Problem -> Solution Strip */}
      <WhyTeamsCallUs />

      {/* 03. Interactive Case Study Ledger */}
      <SelectedWorkLedger />

      {/* 04. 4-Step Delivery Timeline + Tech Marquee */}
      <ProcessSection />
      <TechMarquee />

      {/* 05. Light Contrast Bands: Engagement Scopes, FAQ & Contact */}
      <Capabilities />
      <FaqSection />
      <HomeContactSection />
    </div>
  );
}
