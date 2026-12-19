import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export default function RevealOnScroll({
  children,
  delayMs = 0,
  className = "",
}: RevealOnScrollProps) {
  return (
    <ScrollReveal delayMs={delayMs} className={className}>
      {children}
    </ScrollReveal>
  );
}
