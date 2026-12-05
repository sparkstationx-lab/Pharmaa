import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  ShieldCheck,
  ThermometerSnowflake,
  FileCheck2,
  Building2,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  BadgeCheck,
  Plane,
  Truck,
  Sparkles,
  Search,
} from 'lucide-react';
import { MARKET_REGIONS, EXPORT_LOGISTICS_HIGHLIGHTS, MarketRegion } from '../data/marketsData';
import logoImg from '../assets/logo1.jpg';

interface MarketsPageProps {
  onOpenQuoteModal?: (query?: string) => void;
  onOpenMeetingModal?: () => void;
}

export const Markets: React.FC<MarketsPageProps> = ({
  onOpenQuoteModal,
  onOpenMeetingModal,
}) => {
  useEffect(() => {
    document.title = 'Global Markets & Export Corridors · Jadon Pharmaceuticals';
    window.scrollTo(0, 0);
  }, []);

  const [activeRegionId, setActiveRegionId] = useState<string>('domestic-india');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeRegion = MARKET_REGIONS.find((r) => r.id === activeRegionId) || MARKET_REGIONS[0];

  // Filter countries across regions if search query is active
  const matchingCountries = searchQuery.trim()
    ? MARKET_REGIONS.flatMap((reg) =>
        reg.countries
          .filter(
            (c) =>
              c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              c.regulator.toLowerCase().includes(searchQuery.toLowerCase()) ||
              c.compliance.some((comp) => comp.toLowerCase().includes(searchQuery.toLowerCase()))
          )
          .map((c) => ({ ...c, regionName: reg.name }))
      )
    : [];

  return (
    <div className="min-h-screen bg-[#FBFAF6] pb-24 text-[#082F49]">
      {/* 1. Breadcrumbs & Live Status Bar */}
      <div className="bg-white border-b border-[#BAE6FD]/80 py-3">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-ui">
          <div className="flex items-center gap-2 text-[#475569]">
            <Link to="/" className="hover:text-[#0284C7]">Home</Link>
            <span className="text-[#94A3B8]">/</span>
            <span className="text-[#0284C7] font-semibold">Global Markets &amp; Export Network</span>
          </div>

          <div className="flex items-center gap-4 text-[#0369A1]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-semibold">Lic. Wholesale-819-A Export Desk Active</span>
            </div>
            <span className="text-[#BAE6FD]">|</span>
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>PAN-India &amp; International Supply</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Hero Section: Editorial Global Export Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F0F9FF] via-[#FBFAF6] to-[#FBFAF6] pt-14 sm:pt-20 pb-16 border-b border-[#BAE6FD]/60">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] font-mono-ui text-xs font-semibold mb-4">
                <BadgeCheck className="w-4 h-4 text-[#0284C7]" />
                <span>AUTHORIZED INTERNATIONAL &amp; DOMESTIC DISTRIBUTION CORRIDORS</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold text-[#082F49] tracking-tight leading-[1.1] mb-6">
                Delivering Pharmaceutical Excellence Across Borders.
              </h1>

              <p className="text-base sm:text-lg text-[#334155] leading-relaxed mb-8">
                Operating under CDSCO Wholesale License Wholesale-819-A, Jadon Pharmaceuticals manages rigorous
                supply chains connecting WHO-GMP manufacturing plants to tertiary care hospitals, institutional
                tenders, and authorized medical importers across India, the Middle East, Southeast Asia, and Africa.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal?.('Global Export & Institutional Tender Quotation')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] text-white hover:bg-[#0369A1] transition-all font-semibold text-sm shadow-md cursor-pointer"
                >
                  <Plane className="w-4 h-4" />
                  <span>Request Export / Tender Quotation</span>
                </button>

                <Link
                  to="/certificates"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-[#BAE6FD] text-[#082F49] hover:border-[#0284C7] hover:bg-[#F0F9FF] transition-all font-semibold text-sm shadow-xs"
                >
                  <FileCheck2 className="w-4 h-4 text-[#0284C7]" />
                  <span>Inspect Regulatory Certifications</span>
                </Link>
              </div>
            </div>

            {/* Right Graphic / Stats Card */}
            <div className="lg:col-span-5">
              <div className="bg-white border-2 border-[#BAE6FD] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 opacity-5 pointer-events-none">
                  <img src={logoImg} alt="" className="w-64 h-64 object-contain" />
                </div>

                <span className="font-mono-ui text-xs text-[#0284C7] font-semibold block uppercase tracking-wider mb-2">
                  Export Operations Overview
                </span>
                <h3 className="font-editorial text-2xl font-bold text-[#082F49] mb-4">
                  Global Reach &amp; Compliance Standards
                </h3>

                <div className="space-y-4 text-xs sm:text-sm text-[#334155]">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD]/80">
                    <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#082F49] block font-semibold">CDSCO Wholesale License 819-A</strong>
                      <span className="text-[#475569] text-xs">Full statutory authority for domestic wholesale and international export shipments.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD]/80">
                    <ThermometerSnowflake className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#082F49] block font-semibold">Active 2°C–8°C Cold-Chain Tracking</strong>
                      <span className="text-[#475569] text-xs">Calibrated IoT thermal monitoring across air cargo and land transit routes.</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD]/80">
                    <FileCheck2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#082F49] block font-semibold">Complete Dossier &amp; CoA Support</strong>
                      <span className="text-[#475569] text-xs">WHO-GMP CoPP, batch analytical releases, and consular legalization provided.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Global Region Selector Tabs & Interactive Country Explorer */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono-ui uppercase tracking-wider text-[#0284C7] font-semibold block mb-2">
            Geographic Coverage
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#082F49] tracking-tight">
            Explore Our Distribution Regions
          </h2>
          <p className="text-sm sm:text-base text-[#475569] mt-2">
            Select a region below to review regulatory frameworks, active distribution zones, and transit lead times.
          </p>
        </div>

        {/* Region Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {MARKET_REGIONS.map((region) => (
            <button
              key={region.id}
              type="button"
              onClick={() => {
                setActiveRegionId(region.id);
                setSearchQuery('');
              }}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-mono-ui font-semibold transition-all cursor-pointer shadow-xs ${
                activeRegionId === region.id
                  ? 'bg-[#0369A1] text-white shadow-md scale-105'
                  : 'bg-white text-[#334155] border border-[#BAE6FD] hover:bg-[#F0F9FF] hover:border-[#0284C7]'
              }`}
            >
              {region.name}
            </button>
          ))}
        </div>

        {/* Global Search across Countries */}
        <div className="max-w-md mx-auto mb-10 relative">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search country, regulator, or compliance standard..."
            className="w-full pl-9 pr-4 py-2.5 bg-white rounded-xl border border-[#BAE6FD] text-xs font-mono-ui placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7] shadow-xs"
          />
        </div>

        {/* Search Results View if Searching */}
        {searchQuery.trim() ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-xl font-bold text-[#082F49]">
                Search Results for "{searchQuery}" ({matchingCountries.length})
              </h3>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-mono-ui text-[#0284C7] underline hover:text-[#0369A1]"
              >
                Clear Search
              </button>
            </div>

            {matchingCountries.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#BAE6FD] p-12 text-center">
                <p className="text-sm text-[#475569]">No countries or regulatory authorities matched your query.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchingCountries.map((country, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-[#BAE6FD] hover:border-[#0284C7] rounded-2xl p-6 shadow-xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">{country.flag}</span>
                          <h4 className="font-editorial text-lg font-bold text-[#082F49]">{country.name}</h4>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono-ui font-semibold bg-[#E0F2FE] text-[#0369A1]">
                          {country.status}
                        </span>
                      </div>

                      <p className="text-xs font-mono-ui text-[#0284C7] font-medium mb-3">
                        Regulator: {country.regulator}
                      </p>

                      <div className="space-y-1 mb-4">
                        <span className="text-[11px] font-mono-ui text-[#64748B] block font-semibold">Compliance &amp; Hubs:</span>
                        <div className="flex flex-wrap gap-1">
                          {country.compliance.map((comp, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-[#334155] font-mono-ui">
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#BAE6FD]/80 flex items-center justify-between text-xs font-mono-ui">
                      <span className="text-[#64748B]">Lead Time: <strong>{country.leadTime}</strong></span>
                      <button
                        type="button"
                        onClick={() => onOpenQuoteModal?.(`Export inquiry for ${country.name} (${country.regionName})`)}
                        className="text-[#0284C7] font-semibold hover:text-[#0369A1] flex items-center gap-1 cursor-pointer"
                      >
                        <span>Inquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Active Region Detailed View */
          <div className="bg-white border-2 border-[#BAE6FD] rounded-2xl p-6 sm:p-10 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10 pb-10 border-b border-[#BAE6FD]">
              <div className="lg:col-span-7">
                <span className="px-3 py-1 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] font-mono-ui text-xs font-bold uppercase tracking-wider">
                  {activeRegion.badge}
                </span>
                <h3 className="font-editorial text-3xl font-bold text-[#082F49] mt-3 mb-2">
                  {activeRegion.name}
                </h3>
                <p className="text-sm font-semibold text-[#0284C7] mb-4">
                  {activeRegion.subtitle}
                </p>
                <p className="text-sm text-[#334155] leading-relaxed mb-6">
                  {activeRegion.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-ui">
                  <div className="p-3.5 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD]">
                    <strong className="text-[#082F49] block mb-1">Regulatory Standards:</strong>
                    <span className="text-[#475569]">{activeRegion.regulatoryFramework}</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD]">
                    <strong className="text-[#082F49] block mb-1">Cold-Chain Protocol:</strong>
                    <span className="text-[#475569]">{activeRegion.temperatureControl}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden border border-[#BAE6FD] shadow-md relative h-64 sm:h-72">
                  <img
                    src={activeRegion.image}
                    alt={activeRegion.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082F49]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="font-mono-ui text-[10px] tracking-wider uppercase bg-[#0284C7] px-2 py-0.5 rounded font-bold">
                      Active Corridor
                    </span>
                    <h4 className="font-editorial text-lg font-bold mt-1">{activeRegion.name}</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Countries Grid within Region */}
            <div>
              <h4 className="font-editorial text-xl font-bold text-[#082F49] mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#0284C7]" />
                <span>Markets &amp; Destination Countries ({activeRegion.countries.length})</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeRegion.countries.map((country, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FBFAF6] border border-[#BAE6FD] hover:border-[#0284C7] rounded-xl p-5 shadow-xs transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">{country.flag}</span>
                          <h5 className="font-editorial text-lg font-bold text-[#082F49]">{country.name}</h5>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono-ui font-semibold bg-[#E0F2FE] text-[#0369A1]">
                          {country.status}
                        </span>
                      </div>

                      <p className="text-xs font-mono-ui text-[#0284C7] font-medium mb-3">
                        Regulator: {country.regulator}
                      </p>

                      <div className="space-y-1 mb-4">
                        <span className="text-[11px] font-mono-ui text-[#64748B] block font-semibold">Key Compliance &amp; Hubs:</span>
                        <div className="flex flex-wrap gap-1">
                          {country.compliance.map((comp, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-white border border-[#BAE6FD] text-[10px] text-[#334155] font-mono-ui">
                              {comp}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#BAE6FD] flex items-center justify-between text-xs font-mono-ui">
                      <span className="text-[#64748B]">Transit: <strong>{country.leadTime}</strong></span>
                      <button
                        type="button"
                        onClick={() => onOpenQuoteModal?.(`Export quotation for ${country.name}`)}
                        className="text-[#0284C7] font-semibold hover:text-[#0369A1] flex items-center gap-1 cursor-pointer group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>Inquire</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 4. Export Logistics & Cold-Chain Highlights Grid */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 mt-16">
        <div className="bg-gradient-to-br from-[#0369A1] via-[#0284C7] to-[#0369A1] text-white rounded-2xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-mono-ui uppercase tracking-wider text-[#BAE6FD] font-semibold block mb-2">
              Uncompromising Standards
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Why Institutional Buyers Trust Our Global Export Desk
            </h3>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              Every shipment leaving our Gwalior central warehouse is backed by full regulatory oversight,
              validated cold-chain packaging, and rigorous batch traceability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPORT_LOGISTICS_HIGHLIGHTS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-white/20 text-white flex items-center justify-center mb-4">
                    {item.icon === 'ShieldCheck' && <ShieldCheck className="w-5 h-5 text-[#BAE6FD]" />}
                    {item.icon === 'ThermometerSnowflake' && <ThermometerSnowflake className="w-5 h-5 text-[#BAE6FD]" />}
                    {item.icon === 'FileCheck2' && <FileCheck2 className="w-5 h-5 text-[#BAE6FD]" />}
                    {item.icon === 'Building2' && <Building2 className="w-5 h-5 text-[#BAE6FD]" />}
                  </div>
                  <h4 className="font-editorial text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-xs text-white/80 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Institutional Export Inquiry Call to Action */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 mt-16">
        <div className="bg-white rounded-2xl border-2 border-[#0284C7] p-8 sm:p-10 shadow-lg flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="font-mono-ui text-xs font-semibold uppercase tracking-wider text-[#0284C7] block mb-2">
              Global Export &amp; Tender Desk
            </span>
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#082F49] mb-3">
              Ready to Partner with Jadon Pharmaceuticals?
            </h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Whether you are a hospital group, government tender agency, or licensed medical importer,
              our export desk provides dedicated dossier support, competitive wholesale pricing, and unbroken
              cold-chain transit assurance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenMeetingModal?.()}
              className="px-6 py-3 rounded-xl bg-[#0284C7] text-white hover:bg-[#0369A1] transition-all font-semibold text-sm shadow-md cursor-pointer"
            >
              Schedule Export Consultation
            </button>

            <button
              type="button"
              onClick={() => onOpenQuoteModal?.('Comprehensive Institutional Tender & Export Quotation Request')}
              className="px-6 py-3 rounded-xl bg-[#E0F2FE] text-[#0369A1] hover:bg-[#BAE6FD] transition-all font-semibold text-sm border border-[#BAE6FD] cursor-pointer"
            >
              Request Export Quotation Pack
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
