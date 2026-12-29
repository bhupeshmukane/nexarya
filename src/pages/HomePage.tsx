import React from "react";
import SEOHead from "@/components/seo/SEOHead";
import Hero from "@/components/hero/Hero";
import DiagnosticTriage from "@/components/engineering/DiagnosticTriage";
import SelectedWorkLedger from "@/components/work/SelectedWorkLedger";
import EngineeringConsoleSection from "@/components/engineering/EngineeringConsoleSection";
import ProcessSection from "@/components/process/ProcessSection";
import TechMarquee from "@/components/technology/TechMarquee";
import Capabilities from "@/components/capabilities/Capabilities";
import FaqSection from "@/components/faq/FaqSection";
import HomeContactSection from "@/components/contact/HomeContactSection";

export default function HomePage() {
  return (
    <div className="selection:bg-[#C99A2E]/30 selection:text-[#080E17]">
      <SEOHead
        title="NEXARYA — Precision Systems Telemetry & Software Engineering"
        description="NEXARYA is a Mumbai-based software engineering studio building custom web applications, internal business portals, and reliable backend systems."
        canonicalPath="/"
      />

      {/* 01. Hero — HUD Horizon + 3-Mode System Blueprint */}
      <Hero />

      {/* 02. Problem -> Solution — Diagnostic Triage Strip */}
      <DiagnosticTriage />

      {/* 03. Selected Work — Split Blueprint & Schema/Role Drawer */}
      <SelectedWorkLedger />

      {/* 03B. Live Code Editor & Server Runtime Screen */}
      <EngineeringConsoleSection />

      {/* 04. Delivery Workflow + Tech Marquee */}
      <ProcessSection />
      <TechMarquee />

      {/* 05. Capabilities — 2x2 Interactive Stack Matrix */}
      <Capabilities />

      {/* 06. FAQ Accordion */}
      <FaqSection />

      {/* 07. Interactive Scope Intake */}
      <HomeContactSection />
    </div>
  );
}
