import React from "react";
import SEOHead from "@/components/seo/SEOHead";
import Hero from "@/components/hero/Hero";
import Capabilities from "@/components/capabilities/Capabilities";
import IndustriesGrid from "@/components/industries/IndustriesGrid";
import InnovationBanner from "@/components/cta/InnovationBanner";
import SelectedWorkBento from "@/components/work/SelectedWorkBento";
import TechnologyEcosystem from "@/components/technology/TechnologyEcosystem";
import TestimonialSpotlight from "@/components/testimonials/TestimonialSpotlight";
import HomeInsights from "@/components/insights/HomeInsights";

export default function HomePage() {
  return (
    <div className="selection:bg-[#C99A2E]/30 selection:text-[#080E17]">
      <SEOHead
        title="NEXARYA — Enterprise Software Engineering & IT Consulting"
        description="We design, build, and scale custom web platforms, internal business portals, and automated workflows for organizations that demand dependable engineering."
        canonicalPath="/"
      />

      {/* 01. Full-Bleed Photographic Hero */}
      <Hero />

      {/* 02. Our Services: Elevated Icon Card Grid */}
      <Capabilities />

      {/* 03. Industries We Serve: 6-Tile Photo Overlay Grid */}
      <IndustriesGrid />

      {/* 04. Mid-Page Full-Width CTA Banner */}
      <InnovationBanner />

      {/* 05. Platforms & Shipped Systems: Visual Card Grid */}
      <SelectedWorkBento />

      {/* 06. Technologies We Use: Visual Logo Strip */}
      <TechnologyEcosystem />

      {/* 07. Full-Width Deep-Navy Brand Testimonial Band */}
      <TestimonialSpotlight />

      {/* 08. Latest Insights: 3-Column Photo Thumbnail Cards */}
      <HomeInsights />
    </div>
  );
}
