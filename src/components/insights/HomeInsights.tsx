import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { api } from "@/lib/api";
import { INITIAL_ARTICLES } from "@/lib/constants/initialData";

export default function HomeInsights() {
  const [articles, setArticles] = useState(INITIAL_ARTICLES.slice(0, 3));

  useEffect(() => {
    let isMounted = true;
    api.getArticles()
      .then((data) => {
        if (isMounted && data?.articles?.length > 0) {
          setArticles(data.articles.slice(0, 3));
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="relative bg-[#F8F9FA] py-20 sm:py-24 border-b border-[#E5E7EB] select-none"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-[#E5E7EB] mb-12 sm:mb-14">
            <div>
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                07 // TECHNICAL PERSPECTIVES
              </div>

              <h2
                id="insights-heading"
                className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-normal text-[#080E17] leading-[1.08] tracking-tight"
              >
                Engineering perspectives.
              </h2>
            </div>
            
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080E17] hover:text-[#D4A72C] transition-colors shrink-0"
            >
              <span>All Articles</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </RevealOnScroll>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((art, idx) => (
            <RevealOnScroll key={art.slug} delayMs={idx * 40}>
              <Link
                to={`/insights/${art.slug}`}
                className="group block rounded-lg border border-[#E5E7EB] bg-white p-7 hover:border-[#D4A72C] hover:shadow-md transition-all h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9] mb-4 font-mono text-[10px]">
                    <span className="font-bold text-[#D4A72C] uppercase tracking-wider">
                      {art.category}
                    </span>
                    <span className="text-[#94A3B8]">
                      5 MIN READ
                    </span>
                  </div>

                  <h3 className="font-sans text-lg font-bold text-[#080E17] group-hover:text-[#D4A72C] transition-colors mb-3">
                    {art.title}
                  </h3>

                  <p className="font-sans text-sm text-[#64748B] leading-relaxed line-clamp-2">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F1F5F9] mt-6 flex items-center justify-between font-mono text-xs text-[#080E17] group-hover:text-[#D4A72C] transition-colors">
                  <span className="font-semibold uppercase tracking-wider">Read Article</span>
                  <ArrowRight size={12} />
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
