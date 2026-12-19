import React from "react";
import SEOHead from "@/components/seo/SEOHead";
import Hero from "@/components/hero/Hero";
import Capabilities from "@/components/capabilities/Capabilities";
import SelectedWorkBento from "@/components/work/SelectedWorkBento";
import TechnologyEcosystem from "@/components/technology/TechnologyEcosystem";
import EngineeringPrinciples from "@/components/principles/EngineeringPrinciples";
import ArchitectureDeliverable from "@/components/engineering/ArchitectureDeliverable";
import ProcessSection from "@/components/process/ProcessSection";
import TestimonialSpotlight from "@/components/testimonials/TestimonialSpotlight";
import HomeInsights from "@/components/insights/HomeInsights";
import StartSomething from "@/components/cta/StartSomething";

export default function HomePage() {
  return (
    <div className="homepage-figma-root selection:bg-[#E5B53B]/30 selection:text-[#080E17]">
      <SEOHead
        title="NEXARYA — Software Engineering Studio & Digital Products"
        description="We architect and ship custom web platforms, role-governed portals, and production software workflows around the way organizations actually work."
        canonicalPath="/"
      />

      {/* 01. Studio Hero: Dark Charcoal Bento + System Architecture Matrix */}
      <Hero />

      {/* 02. Capabilities: Four Disciplines, One Engineering Standard */}
      <Capabilities />

      {/* 03. Selected Work: 1px Hairline Bento Showcase of 4 Shipped Builds */}
      <SelectedWorkBento />

      {/* 04. Technology Ecosystem: Chosen for the system, not the trend */}
      <TechnologyEcosystem />

      {/* 05. Engineering Practice: How we hold the standard */}
      <EngineeringPrinciples />

      {/* 06. Architecture: Architecture is a deliverable, not a by-product */}
      <ArchitectureDeliverable />

      {/* 07. Process: From first conversation to production */}
      <ProcessSection />

      {/* 08. Client Verification: High-contrast verified feedback */}
      <TestimonialSpotlight />

      {/* 09. Technical Insights: Engineering Perspectives & Developer Resources */}
      <HomeInsights />

      {/* 10. Studio Briefing CTA: Have a system worth building? */}
      <StartSomething />
    </div>
  );
}
