import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/ui/Icons";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { api } from "@/lib/api";
import { INITIAL_ARTICLES } from "@/lib/constants/initialData";

const THUMBNAILS = [
  "/engineering/engineering-studio-workstation.jpg",
  "/editorial/solutions-custom-software.jpg",
  "/editorial/solutions-ai-automation.jpg",
];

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
      className="relative bg-[#F8F9FA] py-16 sm:py-20 border-b border-[#E2E8F0] select-none"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#D4DDE6] mb-10 sm:mb-12">
            <div>
              <div className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#9A7218]">
                LATEST INSIGHTS
              </div>

              <h2
                id="insights-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#080E17] leading-[1.1] tracking-tight"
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
              <span>All Insights</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        {/* 3-Column Photo Thumbnail Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((art, idx) => {
            const thumb = THUMBNAILS[idx % THUMBNAILS.length];
            return (
              <ScrollReveal key={art.slug} delayMs={idx * 65}>
                <Link
                  to={`/insights/${art.slug}`}
                  className="group rounded-xl border border-[#D4DDE6] bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-[#C99A2E]/60 hover:-translate-y-[2px] transition-all duration-300 ease-enterprise h-full flex flex-col justify-between"
                >
                  <div>
                    {/* 16:9 Top Visual Thumbnail */}
                    <div className="relative aspect-video w-full overflow-hidden bg-[#080E17]">
                      <img
                        src={thumb}
                        alt={art.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-enterprise group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080E17]/60 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded bg-[#080E17]/85 backdrop-blur-xs font-mono text-[10px] font-bold uppercase tracking-wider text-[#E5B53B]">
                        {art.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="font-sans text-lg font-bold text-[#080E17] group-hover:text-[#9A7218] transition-colors mb-2.5 leading-snug">
                        {art.title}
                      </h3>

                      <p className="font-sans text-sm text-[#475569] leading-relaxed line-clamp-2">
                        {art.summary || art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F1F5F9] group-hover:bg-[#080E17] text-[#080E17] group-hover:text-[#E5B53B] font-mono text-[11px] font-bold uppercase tracking-wider transition-colors">
                      <span>Read More</span>
                      <ArrowRight
                        size={11}
                        className="transition-transform duration-300 ease-enterprise group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
