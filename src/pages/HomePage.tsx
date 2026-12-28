import React from "react";
import SEOHead from "@/components/seo/SEOHead";
import Hero from "@/components/hero/Hero";
import EngineeringStandardsStrip from "@/components/engineering/EngineeringStandardsStrip";
import TechMarquee from "@/components/technology/TechMarquee";
import SelectedWorkBento from "@/components/work/SelectedWorkBento";
import ProcessSection from "@/components/process/ProcessSection";
import Capabilities from "@/components/capabilities/Capabilities";
import FaqSection from "@/components/faq/FaqSection";
import HomeContactSection from "@/components/contact/HomeContactSection";

export default function HomePage() {
  return (
    <div className="selection:bg-[#C99A2E]/30 selection:text-[#080E17]">
      <SEOHead
        title="NEXARYA — Software Engineering & Digital Products Studio"
        description="NEXARYA is a Mumbai-based software engineering studio building custom web applications, internal business portals, and reliable backend systems."
        canonicalPath="/"
      />

      {/* 01. Split High-Trust Hero */}
      <Hero />

      {/* 02. Engineering Standards Strip */}
      <EngineeringStandardsStrip />

      {/* 02b. Smooth Infinite Tech Marquee */}
      <TechMarquee />

      {/* 03. Selected Work Showcase (01-04) */}
      <SelectedWorkBento />

      {/* 04. 4-Step Delivery Workflow */}
      <ProcessSection />

      {/* 05. Client Packages / Solutions */}
      <Capabilities />

      {/* 06. FAQ Accordion */}
      <FaqSection />

      {/* 07. Dual Contact & Quick Inquiry Band */}
      <HomeContactSection />
    </div>
  );
}
