import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import StemfusionCaseStudy from "@/pages/work/StemfusionCaseStudy";
import RailwayCaseStudy from "@/pages/work/RailwayCaseStudy";
import SEOHead from "@/components/seo/SEOHead";
import CaseStudyPreviewFrame from "@/components/work/CaseStudyPreviewFrame";
import { SHIPPED_WORK, type ShippedWorkItem } from "@/lib/constants/workData";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";

function GenericShippedWorkDetail({ work }: { work: ShippedWorkItem }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [work.slug]);

  return (
    <div className="bg-[#090A0D] text-white min-h-screen select-none">
      <SEOHead
        title={`${work.title} — Case Study | NEXARYA`}
        description={work.summary}
        canonicalPath={`/work/${work.slug}`}
      />

      <section className="bg-[#080E17] pt-32 sm:pt-40 pb-14 sm:pb-20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] hover:text-[#E5B53B] transition-colors mb-8"
          >
            <ArrowLeft size={13} />
            <span>Back to All Case Files</span>
          </Link>

          <div className="max-w-3xl">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E5B53B] mb-3">
              {work.code} // {work.category}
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
                  className="px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 font-mono text-xs text-[#E2E8F0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <CaseStudyPreviewFrame work={work} theme="dark" />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bento-card-dark rounded-xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#E5B53B] mb-2">
                PROBLEM &rarr; OUTCOME
              </div>
              <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed">
                {work.problem} &rarr;{" "}
                <span className="text-white font-semibold">{work.outcome}</span>
              </p>
            </div>

            <div className="bento-card-dark rounded-xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#E5B53B] mb-3">
                ARCHITECTURE SUMMARY
              </div>
              <p className="font-sans text-sm text-[#CBD5E1] leading-relaxed mb-4">
                {work.architectureSummary}
              </p>
              <div className="space-y-2">
                {work.architectureLayers.map((layer) => (
                  <div
                    key={layer.layer}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded bg-[#090A0D] border border-white/10 text-xs"
                  >
                    <span className="font-mono text-[#E5B53B] font-semibold">
                      {layer.layer}
                    </span>
                    <span className="font-sans text-[#CBD5E1] text-right">
                      {layer.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bento-card-dark rounded-xl p-6">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#E5B53B] mb-3">
                KEY DELIVERABLES
              </div>
              <ul className="space-y-2">
                {work.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-sans text-sm text-[#CBD5E1]"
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
              <span>Discuss a Similar System</span>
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

  // Normalize slug routing to dedicated case studies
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
    return <GenericShippedWorkDetail work={matchedWork} />;
  }

  return (
    <div className="min-h-screen pt-40 pb-28 bg-[#F8F5EE] flex flex-col items-center justify-center text-center px-6 select-none">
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
        ← Back to All Case Files
      </Link>
    </div>
  );
}
