import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight } from "@/components/ui/Icons";
import { api } from "@/lib/api";
import { INITIAL_ARTICLES } from "@/lib/constants/initialData";

export default function InsightsListPage() {
  const [articles, setArticles] = useState<any[]>(INITIAL_ARTICLES);

  useEffect(() => {
    window.scrollTo(0, 0);
    api.getArticles()
      .then((data) => {
        if (data?.articles?.length > 0) {
          setArticles(data.articles);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-[#F8F9FA] text-[#080E17] min-h-screen select-none">
      <SEOHead
        title="Insights — Thought Leadership & Technical Perspectives | Nexarya"
        description="Perspectives on system architecture, database performance, pragmatic automation, and the engineering principles behind reliable software."
        canonicalPath="/insights"
      />

      {/* Executive Deep-Navy Header */}
      <section className="relative bg-[#080E17] text-white pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99A2E]">
                <span className="w-6 h-[1px] bg-[#C99A2E]" />
                <span>THOUGHT LEADERSHIP // PERSPECTIVES</span>
              </div>
              <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl lg:text-[3.75rem] text-white leading-[1.08] tracking-[-0.025em] font-bold mb-6">
                Engineering{" "}
                <span className="font-editorial italic font-normal text-[#E5B53B]">
                  perspectives &amp; briefs.
                </span>
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#CBD5E1] font-normal leading-relaxed max-w-2xl">
                Technical notes on enterprise system architecture, data governance, and pragmatic automation in production environments.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Editorial Article Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {articles.map((art, idx) => (
              <RevealOnScroll key={art.slug} delayMs={idx * 40}>
                <Link
                  to={`/insights/${art.slug}`}
                  className="group rounded-xl border border-[#D4DDE6] bg-white p-7 sm:p-8 shadow-xs hover:border-[#C99A2E] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3.5 border-b border-[#E2E8F0] mb-5 font-mono text-[10px]">
                      <span className="font-bold text-[#9A7218] uppercase tracking-wider">
                        {art.category}
                      </span>
                      <span className="text-[#64748B]">5 MIN READ</span>
                    </div>

                    <h2 className="font-editorial text-2xl font-semibold text-[#080E17] group-hover:text-[#9A7218] transition-colors leading-snug mb-3">
                      {art.title}
                    </h2>

                    <p className="font-sans text-sm text-[#475569] leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#E2E8F0] mt-6 flex items-center justify-between font-mono text-xs text-[#080E17] group-hover:text-[#9A7218] transition-colors">
                    <span className="font-semibold uppercase tracking-wider">Read Brief</span>
                    <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Bottom CTA */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <RevealOnScroll>
            <div className="pt-8 border-t border-[#D4DDE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#080E17]">
                  Discuss a technical challenge.
                </h3>
                <p className="font-sans text-sm text-[#475569] mt-1">
                  Connect with our engineering team to review your architecture or roadmap.
                </p>
              </div>

              <Link
                to="/contact"
                className="btn-brass-glow inline-flex items-center justify-center gap-2 px-6 py-3 rounded font-sans text-xs sm:text-sm font-bold shrink-0 self-start sm:self-auto"
              >
                <span>Start a Project</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </div>
  );
}
