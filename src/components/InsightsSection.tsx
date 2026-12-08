import React from 'react';
import { Link } from 'react-router-dom';
import { INSIGHTS_ARTICLES } from '../data/insightsData';
import { ArrowRight } from 'lucide-react';

interface InsightsSectionProps {
  onOpenQuoteModal: () => void;
}

export const InsightsSection: React.FC<InsightsSectionProps> = () => {
  const previewArticles = INSIGHTS_ARTICLES.slice(0, 3);

  return (
    <section
      id="insights"
      className="bg-[#F0F9FF] border-y border-[#BAE6FD] py-14 sm:py-20"
      aria-labelledby="insights-title"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Head */}
        <div className="max-w-[800px] mb-10">
          <span className="block font-mono-ui text-xs tracking-[0.12em] text-[#A38442] font-semibold mb-2">
            07. Regulatory &amp; Trade Notes
          </span>
          <h2
            id="insights-title"
            className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0369A1] leading-[1.2]"
          >
            Practical Notes From the Trade Lanes We Run.
          </h2>
        </div>

        {/* 3 Editorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewArticles.map((article) => (
            <Link
              key={article.id}
              to="/insights"
              className="bg-white border border-[#BAE6FD] rounded-xl p-6 sm:p-7 flex flex-col justify-between hover:border-[#0284C7] transition-colors duration-200 group"
            >
              <div>
                <div className="flex items-center gap-2 font-mono-ui text-xs text-[#475569] mb-2.5">
                  <span className="text-[#A38442] font-semibold">{article.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#0369A1] mb-3 leading-snug group-hover:text-[#0284C7] transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-[#475569] leading-snug line-clamp-2 mb-5">
                  {article.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#BAE6FD]/80 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0284C7] group-hover:text-[#0369A1] transition-colors">
                <span>Read note</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="text-center mt-12">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 bg-transparent hover:bg-[#0284C7] text-[#0284C7] hover:text-white border border-[#0284C7] font-medium text-sm sm:text-base px-7 py-3 rounded-lg transition-colors"
          >
            <span>All insights</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
