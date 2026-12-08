import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  X,
  Share2,
  Printer,
  Check,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import {
  INSIGHTS_ARTICLES,
  INSIGHT_CATEGORIES,
  InsightArticle,
  InsightCategory,
} from '../data/insightsData';

interface InsightsPageProps {
  onOpenQuoteModal?: (query?: string) => void;
  onOpenMeetingModal?: () => void;
}

/**
 * Crisp inline editorial schematic graphics for article headers (zero external URL fragility).
 */
const EditorialSchematic: React.FC<{
  type: InsightArticle['diagramType'];
  tag: string;
  compact?: boolean;
}> = ({ type, tag, compact = false }) => {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#F0F9FF] border-b border-[#BAE6FD]/80 flex flex-col justify-between ${
        compact ? 'h-44 p-5' : 'h-full min-h-[300px] lg:min-h-[360px] p-7 sm:p-9 lg:border-b-0 lg:border-r'
      }`}
    >
      {/* Subtle architectural grid lines */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${type}-${compact ? 'sm' : 'lg'}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${type}-${compact ? 'sm' : 'lg'})`} />
      </svg>

      {/* Top metadata header */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-ui text-[#0369A1]">
        <span>{tag}</span>
        <span className="text-[#475569] tabular-nums">Jadon Pharma Desk</span>
      </div>

      {/* Center domain-specific technical SVG diagram */}
      <div className="relative z-10 my-auto py-4 flex items-center justify-center">
        {type === 'procurement' && (
          <svg
            viewBox="0 0 320 120"
            className={`w-full ${compact ? 'max-w-[230px]' : 'max-w-[340px]'} h-auto`}
            fill="none"
            aria-hidden="true"
          >
            <rect x="8" y="22" width="76" height="76" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="20" y1="44" x2="72" y2="44" stroke="#0369A1" strokeWidth="2" />
            <line x1="20" y1="58" x2="64" y2="58" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="20" y1="70" x2="58" y2="70" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="20" y="34" fill="#A38442" fontSize="8" fontFamily="monospace" fontWeight="700">01 SKU SHEET</text>

            <path d="M 88 60 L 116 60" stroke="#C9A451" strokeWidth="1.5" strokeDasharray="3 3" />
            <polygon points="116,56 122,60 116,64" fill="#C9A451" />

            <rect x="124" y="22" width="76" height="76" rx="6" fill="#0369A1" />
            <text x="136" y="42" fill="#BAE6FD" fontSize="8" fontFamily="monospace" fontWeight="700">02 WHO-GDP</text>
            <line x1="136" y1="56" x2="188" y2="56" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="136" y1="68" x2="178" y2="68" stroke="#BAE6FD" strokeWidth="1.5" />
            <text x="136" y="84" fill="#FFFFFF" fontSize="8" fontFamily="monospace">LIC. 819-A</text>

            <path d="M 204 60 L 232 60" stroke="#C9A451" strokeWidth="1.5" strokeDasharray="3 3" />
            <polygon points="232,56 238,60 232,64" fill="#C9A451" />

            <rect x="240" y="22" width="72" height="76" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            <text x="250" y="38" fill="#A38442" fontSize="8" fontFamily="monospace" fontWeight="700">03 DISPATCH</text>
            <circle cx="276" cy="64" r="14" stroke="#0284C7" strokeWidth="1.5" fill="#F0F9FF" />
            <path d="M 270 64 L 274 68 L 283 59" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}

        {type === 'cold-chain' && (
          <svg
            viewBox="0 0 320 110"
            className={`w-full ${compact ? 'max-w-[230px]' : 'max-w-[320px]'} h-auto`}
            fill="none"
            aria-hidden="true"
          >
            <rect x="12" y="14" width="296" height="82" rx="6" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
            <rect x="12" y="36" width="296" height="36" fill="#E0F2FE" fillOpacity="0.65" />
            <line x1="22" y1="36" x2="298" y2="36" stroke="#0284C7" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="22" y1="72" x2="298" y2="72" stroke="#0284C7" strokeWidth="1" strokeDasharray="4 3" />
            <path
              d="M 28 56 C 65 48, 95 60, 132 52 C 168 45, 204 58, 240 50 C 264 46, 282 54, 294 52"
              stroke="#0369A1"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="132" cy="52" r="3.5" fill="#C9A451" />
            <circle cx="240" cy="50" r="3.5" fill="#C9A451" />
            <text x="24" y="29" fill="#0369A1" fontSize="8" fontFamily="monospace" fontWeight="700">UPPER LIMIT · 8.0°C</text>
            <text x="24" y="88" fill="#475569" fontSize="8" fontFamily="monospace">LOWER LIMIT · 2.0°C · 72H PCM VALIDATED</text>
          </svg>
        )}

        {type === 'gdp-audit' && (
          <svg
            viewBox="0 0 320 110"
            className={`w-full ${compact ? 'max-w-[230px]' : 'max-w-[320px]'} h-auto`}
            fill="none"
            aria-hidden="true"
          >
            <rect x="20" y="12" width="280" height="86" rx="6" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
            {[32, 54, 76].map((y, idx) => (
              <g key={y}>
                <rect x="36" y={y - 8} width="12" height="12" rx="2" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.2" />
                <path d={`M 39 ${y - 2} L 41.5 ${y + 1} L 45.5 ${y - 5}`} stroke="#0369A1" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="58" y1={y - 2} x2={idx === 1 ? 210 : 244} y2={y - 2} stroke="#082F49" strokeWidth="1.8" strokeOpacity="0.8" />
                <text x="256" y={y + 1} fill="#A38442" fontSize="8" fontFamily="monospace" fontWeight="700">PASS</text>
              </g>
            ))}
          </svg>
        )}

        {type === 'dossier' && (
          <svg
            viewBox="0 0 320 110"
            className={`w-full ${compact ? 'max-w-[230px]' : 'max-w-[320px]'} h-auto`}
            fill="none"
            aria-hidden="true"
          >
            <rect x="44" y="10" width="144" height="90" rx="5" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
            <rect x="64" y="18" width="196" height="82" rx="5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            <text x="80" y="37" fill="#0369A1" fontSize="9" fontFamily="monospace" fontWeight="700">FORM 20B / 21B · CoA · CoPP</text>
            <line x1="80" y1="50" x2="196" y2="50" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="80" y1="62" x2="178" y2="62" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="80" y1="74" x2="162" y2="74" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="228" cy="68" r="18" stroke="#C9A451" strokeWidth="1.5" strokeDasharray="3 2" fill="#FBFAF6" />
            <text x="215" y="71" fill="#A38442" fontSize="7.5" fontFamily="monospace" fontWeight="700">CDSCO</text>
          </svg>
        )}

        {(type === 'summit' || type === 'stewardship') && (
          <svg
            viewBox="0 0 320 110"
            className={`w-full ${compact ? 'max-w-[230px]' : 'max-w-[320px]'} h-auto`}
            fill="none"
            aria-hidden="true"
          >
            <rect x="18" y="16" width="284" height="78" rx="6" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
            <rect x="34" y="54" width="32" height="26" rx="2" fill="#BAE6FD" />
            <rect x="78" y="42" width="32" height="38" rx="2" fill="#38BDF8" />
            <rect x="122" y="30" width="32" height="50" rx="2" fill="#0284C7" />
            <rect x="166" y="24" width="32" height="56" rx="2" fill="#0369A1" />
            <line x1="216" y1="36" x2="284" y2="36" stroke="#0369A1" strokeWidth="2" />
            <line x1="216" y1="50" x2="274" y2="50" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="216" y1="64" x2="262" y2="64" stroke="#C9A451" strokeWidth="1.5" />
          </svg>
        )}
      </div>

      {/* Bottom editorial caption */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-ui text-[#475569] border-t border-[#BAE6FD]/70 pt-2.5">
        <span>Wholesale-819-A · WHO-GDP</span>
        <span className="text-[#A38442] font-semibold">Reference Note</span>
      </div>
    </div>
  );
};

export const Insights: React.FC<InsightsPageProps> = ({
  onOpenQuoteModal,
  onOpenMeetingModal,
}) => {
  useEffect(() => {
    document.title = 'Insights · Regulatory & Trade Notes · Jadon Pharmaceuticals';
    window.scrollTo(0, 0);
  }, []);

  const [activeCategory, setActiveCategory] = useState<InsightCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const featuredArticle = INSIGHTS_ARTICLES.find((a) => a.featured) || INSIGHTS_ARTICLES[0];

  const isFiltering = activeCategory !== 'all' || searchQuery.trim().length > 0;

  const filteredArticles = INSIGHTS_ARTICLES.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.covers.toLowerCase().includes(q) ||
      article.tag.toLowerCase().includes(q) ||
      article.author.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  // When showing unfiltered default view, exclude featured article from secondary stream
  const workingBriefs = filteredArticles.filter(
    (a) => a.category !== 'events-recaps' && (isFiltering || a.id !== featuredArticle.id)
  );
  const eventRecaps = filteredArticles.filter(
    (a) => a.category === 'events-recaps' && (isFiltering || a.id !== featuredArticle.id)
  );

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <main className="flex-1 bg-[#FBFAF6] text-[#082F49] pb-20">
      {/* 1. Clean Editorial Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="bg-white border-b border-[#BAE6FD]/80 py-3"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-ui text-[#475569]">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#0284C7] transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-[#94A3B8]">/</span>
            <span className="text-[#0369A1] font-semibold">Insights</span>
          </div>
          <div className="text-[#475569] tabular-nums">
            {INSIGHTS_ARTICLES.length} Published Briefs &amp; Field Reports · CDSCO Wholesale-819-A
          </div>
        </div>
      </nav>

      {/* 2. Hero Section — Exact Editorial Voice & Hierarchy of mcareexports.com/insights/ */}
      <section className="bg-white border-b border-[#BAE6FD]/80 pt-12 sm:pt-16 pb-12 sm:pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[820px]">
            <p className="font-mono-ui text-xs tracking-[0.12em] text-[#A38442] font-semibold mb-3">
              Jadon Pharmaceuticals Insights · Regulatory Briefs &amp; Field Reports
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#0369A1] leading-[1.1] tracking-tight mb-5 [text-wrap:balance]">
              Where we’ve been, who we’ve met, and what regulated markets are actually asking for.
            </h1>
            <p className="text-base text-[#475569] max-w-[58ch]">
              Working briefs on CDSCO compliance, 2°C–8°C cold-chain logistics, WHO-GDP audits, and hospital procurement.
            </p>
          </div>

          {/* Unboxed Editorial Metadata Strip */}
          <div className="mt-8 pt-6 border-t border-[#BAE6FD]/70 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono-ui text-[#475569]">
            <span>Authored by our Gwalior Operations &amp; Regulatory Desk</span>
            <span aria-hidden="true" className="text-[#BAE6FD]">·</span>
            <span>Aligned with WHO-GDP TRS 957 Annex 5</span>
            <span aria-hidden="true" className="text-[#BAE6FD]">·</span>
            <Link
              to="/certificates"
              className="text-[#0284C7] hover:text-[#0369A1] font-semibold transition-colors"
            >
              View License Wholesale-819-A &amp; Certificates →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Filter Controls & Search Bar */}
      <section className="bg-[#FBFAF6] border-b border-[#BAE6FD]/80 py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Interactive Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter insights by category"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {INSIGHT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0369A1] text-white'
                      : 'bg-white text-[#475569] border border-[#BAE6FD] hover:text-[#0369A1] hover:border-[#0284C7]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, CoA, GDP, CDSCO..."
              aria-label="Search insights"
              className="w-full pl-9 pr-8 py-2 bg-white border border-[#BAE6FD] rounded-lg text-xs text-[#082F49] placeholder:text-[#64748B] focus:outline-none focus:border-[#0284C7]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#082F49] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4. Featured Working Brief (Default Unfiltered View) */}
      {!isFiltering && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12">
          <div className="mb-4 flex items-center justify-between text-xs font-mono-ui text-[#475569]">
            <span className="text-[#A38442] font-semibold">Featured Working Brief</span>
            <span>{featuredArticle.date} · {featuredArticle.readTime}</span>
          </div>

          <article
            onClick={() => setSelectedArticle(featuredArticle)}
            className="bg-white border border-[#BAE6FD] hover:border-[#0284C7] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-colors duration-200 cursor-pointer group"
          >
            <div className="lg:col-span-5">
              <EditorialSchematic
                type={featuredArticle.diagramType}
                tag={featuredArticle.typeLabel}
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono-ui text-[#475569] mb-3">
                  <span className="text-[#A38442] font-semibold">{featuredArticle.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#0369A1] group-hover:text-[#0284C7] transition-colors leading-[1.2] mb-4">
                  {featuredArticle.title}
                </h2>

                <p className="text-sm text-[#475569] leading-snug line-clamp-2 mb-6">
                  {featuredArticle.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#BAE6FD]/70 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="font-mono-ui text-[#475569]">
                  <strong className="text-[#082F49]">{featuredArticle.author}</strong> · {featuredArticle.authorRole}
                </div>
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7] group-hover:text-[#0369A1] whitespace-nowrap">
                  Read full brief
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* 5. Empty State */}
      {filteredArticles.length === 0 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14">
          <div className="bg-white border border-[#BAE6FD] rounded-xl p-10 text-center max-w-lg mx-auto">
            <BookOpen className="w-8 h-8 text-[#0284C7] mx-auto mb-3" />
            <h2 className="font-editorial text-2xl font-semibold text-[#0369A1] mb-2">
              No matching insights found
            </h2>
            <p className="text-sm text-[#475569] mb-6">
              Try a broader term such as “CDSCO”, “cold-chain”, “CoPP”, or reset the category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Show all insights
            </button>
          </div>
        </section>
      )}

      {/* 6. Working Briefs & Importer Guides Stream */}
      {workingBriefs.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-8 border-b border-[#BAE6FD]">
            <div>
              <p className="font-mono-ui text-xs text-[#A38442] font-semibold mb-1">
                01. Working Briefs &amp; Technical Guides
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0369A1] leading-tight">
                Regulatory, Cold-Chain &amp; Procurement Notes
              </h2>
            </div>
            <span className="font-mono-ui text-xs text-[#475569] tabular-nums">
              {workingBriefs.length} {workingBriefs.length === 1 ? 'note' : 'notes'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workingBriefs.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white border border-[#BAE6FD] hover:border-[#0284C7] rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 cursor-pointer group"
              >
                <div>
                  <EditorialSchematic
                    type={article.diagramType}
                    tag={article.typeLabel}
                    compact
                  />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-ui text-[#475569] mb-2.5">
                      <span className="text-[#A38442] font-semibold">{article.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-editorial text-2xl font-semibold text-[#0369A1] group-hover:text-[#0284C7] transition-colors leading-snug mb-3">
                      {article.title}
                    </h3>

                    <p className="text-sm text-[#475569] leading-snug line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#BAE6FD]/70 flex items-center justify-between text-xs">
                  <span className="font-mono-ui text-[#475569] truncate max-w-[170px]">
                    {article.author}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0284C7] group-hover:text-[#0369A1] whitespace-nowrap shrink-0">
                    Read note
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 7. Events & Field Reports Stream */}
      {eventRecaps.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-8 border-b border-[#BAE6FD]">
            <div>
              <p className="font-mono-ui text-xs text-[#A38442] font-semibold mb-1">
                02. Exhibitions &amp; Field Reports
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0369A1] leading-tight">
                Conference Notes &amp; Institutional Roundtables
              </h2>
            </div>
            <span className="font-mono-ui text-xs text-[#475569] tabular-nums">
              {eventRecaps.length} {eventRecaps.length === 1 ? 'report' : 'reports'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eventRecaps.map((article) => (
              <article
                key={article.id}
                onClick={() => setSelectedArticle(article)}
                className="bg-white border border-[#BAE6FD] hover:border-[#0284C7] rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 cursor-pointer group"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-ui text-[#475569] mb-3">
                    <span className="text-[#A38442] font-semibold">{article.typeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#0369A1] group-hover:text-[#0284C7] transition-colors leading-snug mb-3">
                    {article.title}
                  </h3>

                  <p className="text-sm text-[#475569] leading-snug line-clamp-2 mb-4">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#BAE6FD]/70 flex items-center justify-between text-xs">
                  <span className="font-mono-ui text-[#475569]">
                    {article.author} · {article.authorRole}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0284C7] group-hover:text-[#0369A1] whitespace-nowrap shrink-0">
                    Read report
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 8. Bottom Conversion Band — Matching M Care Exports Quiet Editorial CTA */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-[#0369A1] text-white rounded-xl p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono-ui text-xs text-[#BAE6FD] tracking-[0.1em] mb-2">
              Direct Regulatory &amp; Procurement Desk
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-white leading-tight mb-3">
              Need a molecule quote or compliance dossier pack?
            </h2>
            <p className="text-sm sm:text-base text-white/85">
              Pricing, batch shelf-life, and Form 20B/21B dossiers within one working day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-[#0369A1] hover:bg-[#F0F9FF] font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <span>Send an enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => onOpenMeetingModal?.()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/35 text-white hover:bg-white/10 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              Book a 30-min call
            </button>
          </div>
        </div>
      </section>

      {/* 9. Full Editorial Article Reader Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#082F49]/80 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-xl border border-[#BAE6FD] shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="px-6 py-4 border-b border-[#BAE6FD] bg-[#FBFAF6] flex items-center justify-between gap-4">
              <div className="text-xs font-mono-ui text-[#475569] truncate">
                <span className="text-[#A38442] font-semibold">{selectedArticle.typeLabel}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#BAE6FD] bg-white text-xs font-medium text-[#082F49] hover:border-[#0284C7] transition-colors cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5 text-[#0284C7]" />}
                  <span>{copiedLink ? 'Copied' : 'Share'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="p-2 rounded-lg border border-[#BAE6FD] bg-white text-[#475569] hover:text-[#0369A1] hover:border-[#0284C7] transition-colors cursor-pointer"
                  aria-label="Print article"
                >
                  <Printer className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 rounded-lg border border-[#BAE6FD] bg-white text-[#475569] hover:text-[#082F49] transition-colors cursor-pointer"
                  aria-label="Close reader"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Article Prose Body */}
            <div className="p-6 sm:p-10 overflow-y-auto flex-1 space-y-6">
              <div>
                <p className="font-mono-ui text-xs text-[#475569] mb-2">
                  {selectedArticle.date} · {selectedArticle.author} ({selectedArticle.authorRole})
                </p>
                <h2
                  id="article-modal-title"
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0369A1] leading-tight mb-4"
                >
                  {selectedArticle.title}
                </h2>
                <p className="text-base text-[#334155] leading-relaxed border-b border-[#BAE6FD]/70 pb-5">
                  {selectedArticle.summary}
                </p>
              </div>

              {/* Key Takeaways Box */}
              <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-lg p-5">
                <p className="font-mono-ui text-xs text-[#0369A1] font-semibold mb-2.5">
                  Executive Summary
                </p>
                <ul className="space-y-2 text-sm text-[#082F49]">
                  {selectedArticle.keyTakeaways.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Structured Sections */}
              <div className="space-y-6">
                {selectedArticle.sections.map((section, idx) => (
                  <div key={idx} className="space-y-3">
                    <h3 className="font-editorial text-2xl font-semibold text-[#082F49]">
                      {section.heading}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                      {section.body}
                    </p>
                    {section.checklist && (
                      <ul className="space-y-2 pt-1 pl-1">
                        {section.checklist.map((line, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-[#334155]">
                            <span className="font-mono-ui text-xs text-[#A38442] font-bold mt-0.5">
                              —
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer Action */}
            <div className="px-6 py-4 border-t border-[#BAE6FD] bg-[#FBFAF6] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono-ui text-[#475569]">
                Jadon Pharmaceuticals · Wholesale-819-A Regulatory Desk
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onOpenQuoteModal?.(`Enquiry regarding brief: ${selectedArticle.title}`);
                    setSelectedArticle(null);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Request document pack
                </button>
                <Link
                  to="/contact"
                  onClick={() => setSelectedArticle(null)}
                  className="px-4 py-2 rounded-lg border border-[#BAE6FD] bg-white hover:border-[#0284C7] text-[#0369A1] text-xs font-semibold transition-colors"
                >
                  Contact desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
