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
      className="relative bg-[#F8F9FA] py-14 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <RevealOnScroll>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#D4DDE6] mb-10 sm:mb-12">
            <div>
              <div className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
                07 // THOUGHT LEADERSHIP &amp; PERSPECTIVES
              </div>

              <h2
                id="insights-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.85rem] font-bold text-[#080E17] leading-[1.1] tracking-tight"
              >
                Engineering{" "}
                <span className="font-editorial italic font-normal text-[#9A7218]">
                  perspectives.
                </span>
              </h2>
            </div>

            <Link
              to="/insights"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#080E17] hover:text-[#9A7218] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>All Perspectives</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </RevealOnScroll>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((art, idx) => (
            <RevealOnScroll key={art.slug} delayMs={idx * 65}>
              <Link
                to={`/insights/${art.slug}`}
                className="group rounded-xl border border-[#D4DDE6] bg-white p-7 hover:border-[#C99A2E]/60 hover:-translate-y-[2px] hover:shadow-lg transition-all duration-300 ease-enterprise h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3.5 border-b border-[#E2E8F0] mb-5 font-mono text-[10px]">
                    <span className="font-bold text-[#9A7218] uppercase tracking-wider">
                      {art.category}
                    </span>
                    <span className="text-[#64748B]">5 MIN READ</span>
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold text-[#080E17] group-hover:text-[#9A7218] transition-colors mb-3 leading-snug">
                    {art.title}
                  </h3>

                  <p className="font-sans text-sm text-[#475569] leading-relaxed line-clamp-3">
                    {art.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] mt-6 flex items-center justify-between font-mono text-xs text-[#080E17] group-hover:text-[#9A7218] transition-colors">
                  <span className="font-semibold uppercase tracking-wider">
                    Read Brief
                  </span>
                  <ArrowRight
                    size={12}
                    className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
