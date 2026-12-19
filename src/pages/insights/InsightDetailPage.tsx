import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import SEOHead from "@/components/seo/SEOHead";
import { ArrowLeft } from "@/components/ui/Icons";
import { api } from "@/lib/api";
import { INITIAL_ARTICLES } from "@/lib/constants/initialData";

export default function InsightDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const initial = INITIAL_ARTICLES.find((a) => a.slug === slug) || null;
  const [article, setArticle] = useState<any>(initial);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!slug) return;
    api.getArticleBySlug(slug)
      .then((data) => {
        if (data?.article) {
          setArticle(data.article);
        }
      })
      .catch(() => {
        // API offline or static operation — preserve bundled static article
      });
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen pt-36 pb-20 bg-[#F8F9FA] flex flex-col items-center justify-center text-center px-6">
        <SEOHead
          title="Article Not Found | Nexarya"
          description="The requested technical publication could not be located."
        />
        <h1 className="font-sans text-3xl sm:text-4xl font-bold text-[#080E17] mb-4">
          Article Not Found
        </h1>
        <p className="font-sans text-[#475569] mb-8">
          The requested technical publication could not be located.
        </p>
        <Link
          to="/insights"
          className="px-6 py-3 rounded bg-[#080E17] text-white font-mono text-xs uppercase tracking-wider font-semibold"
        >
          &larr; Back to All Perspectives
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F9FA] text-[#080E17] min-h-screen select-none">
      <SEOHead
        title={article.seo_title || `${article.title} — Insights | Nexarya`}
        description={article.seo_description || article.excerpt}
        canonicalPath={`/insights/${article.slug}`}
      />

      {/* Dark Navy Article Header */}
      <section className="bg-[#080E17] text-white pt-32 sm:pt-40 pb-14 sm:pb-16 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#94A3B8] hover:text-[#E5B53B] transition-colors"
            >
              <ArrowLeft size={14} />
              <span>All Perspectives</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-xs">
            <span className="text-[#E5B53B] uppercase font-semibold tracking-wider">
              {article.category}
            </span>
            <span className="text-white/25">&middot;</span>
            <span className="text-[#94A3B8]">
              {article.author} &middot;{" "}
              {new Date(article.published_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>

          <h1 className="font-editorial text-balance text-3xl sm:text-5xl lg:text-[3.5rem] text-white leading-[1.08] mb-5 font-normal">
            {article.title}
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
            {article.excerpt}
          </p>
        </div>
      </section>

      {/* Article Body */}
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="p-7 sm:p-12 rounded-xl bg-white border border-[#D4DDE6] shadow-xs font-sans text-base sm:text-lg text-[#1E293B] leading-relaxed space-y-6 mb-8 whitespace-pre-line">
          {article.content}
        </div>

        {/* Tags & Footer Link */}
        <div className="p-6 rounded-xl bg-white border border-[#D4DDE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {article.tags?.map((tag: string) => (
              <span
                key={tag}
                className="font-mono text-xs text-[#475569] px-2.5 py-1 rounded bg-[#F1F5F9] border border-[#E2E8F0]"
              >
                #{tag}
              </span>
            ))}
          </div>

          <Link
            to="/insights"
            className="font-mono text-xs text-[#080E17] hover:text-[#9A7218] uppercase tracking-wider font-semibold"
          >
            Explore more perspectives &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
