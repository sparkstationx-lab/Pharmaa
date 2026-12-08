import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileCheck2, ThermometerSnowflake, UserCheck, CheckCircle2, Lock, ArrowRight } from 'lucide-react';

export const SupplyIntegritySection: React.FC = () => {
  const compliancePoints = [
    {
      ref: 'CDSCO LIC. 819-A',
      icon: ShieldCheck,
      title: 'CDSCO Wholesale Operations',
      description: 'Licensed wholesale distribution under Drug License Wholesale-819-A.',
    },
    {
      ref: 'WHO-GDP GWALIOR',
      icon: ThermometerSnowflake,
      title: '2°C–8°C Cold-Chain Protocol',
      description: 'WHO-GDP Gwalior depot with continuous IoT temperature monitoring.',
    },
    {
      ref: 'BATCH TRACEABILITY',
      icon: FileCheck2,
      title: 'Batch CoA & GST Invoicing',
      description: 'Direct WHO-GMP sourcing with verified batch CoAs and GST invoices.',
    },
    {
      ref: 'BUYER CREDENTIALS',
      icon: UserCheck,
      title: 'Mandatory DL & GST KYC',
      description: 'Supply restricted to verified licensed healthcare entities only.',
    },
  ];

  return (
    <section
      id="compliance"
      className="bg-[#F0F9FF] border-y border-[#BAE6FD] py-14 sm:py-20"
      aria-labelledby="compliance-title"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Head */}
        <div className="border-l-[3px] border-[#C9A451] pl-5 sm:pl-6 max-w-[840px] mb-10">
          <span className="block font-mono-ui text-xs uppercase tracking-[0.14em] text-[#A38442] font-bold mb-2">
            03 · Quality &amp; Statutory Compliance
          </span>
          <h2
            id="compliance-title"
            className="font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#0369A1] leading-[1.2]"
          >
            Uncompromising Compliance. Source to Ward.
          </h2>
        </div>

        {/* 4 Compliance Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {compliancePoints.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#BAE6FD] rounded-[12px] p-6 shadow-xs relative flex flex-col justify-between hover:shadow-md hover:border-[#0284C7] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-full bg-[#E0F2FE] flex items-center justify-center text-[#0284C7]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-ui text-[10px] tracking-wider text-[#0369A1] font-bold bg-[#E0F2FE] px-2 py-0.5 rounded">
                      {item.ref}
                    </span>
                  </div>
                  <h3 className="font-editorial text-xl font-semibold text-[#0369A1] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Institutional Verification Notice Banner */}
        <div className="bg-white border-l-4 border-l-[#0284C7] border border-[#BAE6FD] rounded-[8px] p-4.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs mb-6">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#0284C7] shrink-0" />
            <div className="text-xs sm:text-sm text-[#082F49]">
              <strong className="font-semibold text-[#0369A1]">B2B Verification Policy: </strong>
              Dispatched exclusively to licensed hospitals, clinics, government tenders, and pharmacies.
            </div>
          </div>
          <span className="font-mono-ui text-[11px] text-[#0284C7] font-semibold bg-[#E0F2FE] px-3 py-1 rounded-[4px] shrink-0">
            Mandatory KYC: DL + GST
          </span>
        </div>

        {/* Link to Dedicated Certificates Page */}
        <div className="flex justify-center">
          <Link
            to="/certificates"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0284C7] text-white hover:bg-[#0369A1] transition-all font-semibold text-xs font-mono-ui shadow-sm hover:shadow-md group"
          >
            <FileCheck2 className="w-4 h-4 text-[#BAE6FD]" />
            <span>Inspect All Regulatory Certificates &amp; Licenses (Form 20B/21B, WHO-GDP, ISO 9001)</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};
