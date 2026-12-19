import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import StemfusionCaseStudy from "@/pages/work/StemfusionCaseStudy";
import RailwayCaseStudy from "@/pages/work/RailwayCaseStudy";
import SEOHead from "@/components/seo/SEOHead";
import { SHIPPED_WORK, type ShippedWorkItem } from "@/lib/constants/workData";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";

function ExecutiveBriefDetail({ work }: { work: ShippedWorkItem }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [work.slug]);

  return (
    <div className="bg-[#F8F9FA] text-[#080E17] min-h-screen select-none">
      <SEOHead
        title={`${work.title} — Case Study | NEXARYA`}
        description={work.summary}
        canonicalPath={`/work/${work.slug}`}
      />

      <section className="bg-[#080E17] text-white pt-32 sm:pt-40 pb-16 sm:pb-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] hover:text-[#E5B53B] transition-colors mb-8"
          >
            <ArrowLeft size={13} />
            <span>Back to Selected Engagements</span>
          </Link>

          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C99A2E] mb-3">
              {work.sector} // {work.code}
            </div>
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.08] tracking-tight mb-5">
              {work.title}
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#CBD5E1] leading-relaxed mb-6">
              {work.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {work.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-white/[0.06] border border-white/10 font-mono text-xs text-[#E2E8F0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Challenge -> Approach -> Outcome */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs space-y-6">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                  01 · CHALLENGE
                </div>
                <p className="font-sans text-base text-[#334155] leading-relaxed">
                  {work.challenge}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E8F0]">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#64748B] mb-2">
                  02 · APPROACH
                </div>
                <p className="font-sans text-base text-[#334155] leading-relaxed">
                  {work.approach}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E8F0]">
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A7218] mb-2">
                  03 · OUTCOME
                </div>
                <p className="font-sans text-base font-semibold text-[#080E17] leading-relaxed">
                  {work.outcome}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Architecture & Deliverables */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#D4DDE6] bg-white p-6 sm:p-7 shadow-xs">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A7218] mb-3">
                ARCHITECTURE SUMMARY
              </div>
              <p className="font-sans text-sm text-[#475569] leading-relaxed mb-5">
                {work.architectureSummary}
              </p>
              <div className="space-y-2.5">
                {work.architectureLayers.map((layer) => (
                  <div
                    key={layer.layer}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded bg-[#F8F9FA] border border-[#E2E8F0] text-xs"
                  >
                    <span className="font-mono text-[#9A7218] font-semibold">
                      {layer.layer}
                    </span>
                    <span className="font-sans text-[#1E293B] text-right">
                      {layer.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#D4DDE6] bg-white p-6 sm:p-7 shadow-xs">
              <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A7218] mb-3">
                KEY DELIVERABLES
              </div>
              <ul className="space-y-2.5">
                {work.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-sans text-sm text-[#334155]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C99A2E] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact"
              className="btn-brass-glow w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded font-sans text-sm font-bold"
            >
              <span>Discuss a Similar Engagement</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const path = typeof window !== "undefined" ? window.location.pathname.toLowerCase() : "";
  const s = (slug || "").toLowerCase();

  if (
    s === "stemfusion" ||
    s === "stemfusion-learning-platform" ||
    path.includes("/work/stemfusion")
  ) {
    return <StemfusionCaseStudy />;
  }

  if (
    s === "railway" ||
    s === "railway-concession" ||
    s === "railway-concession-management" ||
    s === "railway-concession-management-system" ||
    path.includes("/work/railway")
  ) {
    return <RailwayCaseStudy />;
  }

  const matchedWork = SHIPPED_WORK.find(
    (w) => w.slug.toLowerCase() === s || w.id.toLowerCase() === s
  );
  if (matchedWork) {
    return <ExecutiveBriefDetail work={matchedWork} />;
  }

  return (
    <div className="min-h-screen pt-40 pb-28 bg-[#F8F9FA] flex flex-col items-center justify-center text-center px-6 select-none">
      <SEOHead
        title="Case File Not Found | NEXARYA"
        description="The requested engineering case file is not available."
      />
      <span className="font-mono text-xs tracking-[0.2em] text-[#68717B] uppercase font-semibold mb-3">
        404 // CASE FILE NOT FOUND
      </span>
      <h1 className="font-editorial text-4xl sm:text-5xl text-[#17202B] mb-4">
        Specification Not Found
      </h1>
      <p className="font-sans text-[#394352] max-w-md mb-8 font-light">
        The requested engineering documentation or case file could not be located.
      </p>
      <Link
        to="/work"
        className="px-6 py-3.5 bg-[#0F1725] text-[#F7F5EF] hover:bg-[#141F30] font-mono text-xs uppercase tracking-wider font-semibold transition-colors"
      >
        ← Back to Selected Engagements
      </Link>
    </div>
  );
}
