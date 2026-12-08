export type InsightCategory =
  | 'all'
  | 'importer-guides'
  | 'cold-chain-gdp'
  | 'regulatory-paper-trail'
  | 'events-recaps';

export interface InsightSectionBlock {
  heading: string;
  body: string;
  checklist?: string[];
}

export interface InsightArticle {
  id: string;
  tag: string;
  category: Exclude<InsightCategory, 'all'>;
  typeLabel: 'Working Brief' | 'Field Report' | 'Audit Guide';
  title: string;
  summary: string;
  covers: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  diagramType: 'dossier' | 'cold-chain' | 'gdp-audit' | 'procurement' | 'summit' | 'stewardship';
  keyTakeaways: string[];
  sections: InsightSectionBlock[];
}

export const INSIGHT_CATEGORIES: { id: InsightCategory; label: string }[] = [
  { id: 'all', label: 'All Insights' },
  { id: 'importer-guides', label: 'Working Briefs & Guides' },
  { id: 'cold-chain-gdp', label: 'Cold-Chain & GDP' },
  { id: 'regulatory-paper-trail', label: 'Regulatory & Paper Trail' },
  { id: 'events-recaps', label: 'Events & Field Reports' },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'bulk-hospital-medicines-india-guide',
    tag: 'Working Brief',
    category: 'importer-guides',
    typeLabel: 'Working Brief',
    title: 'How to Source Bulk Hospital-Grade Medicines from India: SKU Lists, MOQs & Document Packs',
    summary:
      'A practical procurement brief for hospital pharmacy directors and licensed importers: how to structure an RFQ, verify manufacturer origin, align batch expiry windows, and assemble customs-ready documentation without delays.',
    covers: 'SKU specifications · MOQs · Batch shelf-life · GST & Export paper packs',
    date: '18 November 2026',
    readTime: '8 min read',
    author: 'Aman Jadon',
    authorRole: 'Executive Director · Strategic Alliances',
    featured: true,
    diagramType: 'procurement',
    keyTakeaways: [
      'Specify generic INN molecule, exact strength, dosage form, pack size, and minimum remaining shelf life (typically 75–80%) on the initial SKU sheet.',
      'Consolidate sterile injectables and ambient oral lines into separate thermal manifests to avoid customs hold-ups on cold-chain pallets.',
      'Verify direct distributor authorization letters from WHO-GMP plants before approving proforma invoices.',
    ],
    sections: [
      {
        heading: '1. Structuring a clean hospital or import SKU sheet',
        body: 'Most procurement delays happen before pricing is even issued because enquiry spreadsheets omit pack configuration or pharmacopoeial grade (IP/BP/USP). A clean enquiry lists the molecule INN, exact strength, route of administration, unit pack size, and target volume per quarter.',
        checklist: [
          'Generic INN name and required pharmacopoeia standard (IP / BP / USP)',
          'Dosage form and primary packaging (vial, ampoule, pre-filled syringe, blister)',
          'Target order quantity and recurring monthly or quarterly consumption',
          'Destination state or port of entry plus any tender-mandated shelf-life floor',
        ],
      },
      {
        heading: '2. Understanding MOQs and batch consolidation',
        body: 'Authorized wholesale houses operating direct factory allocations—such as our Senores Pharmaceuticals and Concord Biotech (INCA) channels—can supply institutional quantities from existing WHO-GDP inventory without forcing full manufacturing batch runs, while still providing single-batch continuity for hospital formularies.',
      },
      {
        heading: '3. The compliance pack that clears receiving audits',
        body: 'Before dispatch leaves our Gwalior central hub under Wholesale License Wholesale-819-A, every consignment is paired with an indexed document folder matching physical carton batch numbers line-by-line.',
        checklist: [
          'Batch-specific Manufacturer Certificate of Analysis (CoA)',
          'CDSCO Form 20B / 21B Wholesale License & GST E-Invoice with IRN',
          'Authorized distributor letter and WHO-GMP plant certification (plus CoPP where required for export)',
          'Calibrated 2°C–8°C temperature logger readout for thermal-sensitive consignments',
        ],
      },
    ],
  },
  {
    id: 'who-gdp-indian-wholesaler-audit-checklist',
    tag: 'Cold-Chain & GDP',
    category: 'cold-chain-gdp',
    typeLabel: 'Audit Guide',
    title: 'Good Distribution Practice (WHO-GDP) and the Indian Pharmaceutical Wholesaler: The One-Day Audit Checklist',
    summary:
      'The ten-item inspection protocol hospital trusts, corporate chains, and international tender desks use to audit a pharmaceutical distributor before onboarding.',
    covers: 'Thermal mapping · Quarantine segregation · CAPA logs · 2-hour recall drills',
    date: '04 November 2026',
    readTime: '7 min read',
    author: 'Achal Jadon',
    authorRole: 'Director of Operations & Logistics',
    diagramType: 'gdp-audit',
    keyTakeaways: [
      'Demand seasonal thermal mapping studies (summer and monsoon) rather than single-point thermostat readings.',
      'Confirm physical lockable quarantine bays for incoming inspection, returns, and short-expiry stock.',
      'Test batch recall traceability live during onboarding—an audit-ready depot traces every vial to recipient within 2 hours.',
    ],
    sections: [
      {
        heading: 'What WHO TRS 957 Annex 5 actually inspects on site',
        body: 'Paper certificates alone do not guarantee storage discipline. During a one-day supplier qualification audit, quality assurance officers verify that environmental controls, personnel qualification, and digital inventory logs operate continuously on the warehouse floor.',
        checklist: [
          '24-point calibrated warehouse thermal mapping across ambient (15°C–25°C) and cold-room (2°C–8°C) zones',
          'Redundant refrigeration compressors with automatic diesel generator switchover',
          'Documented SOPs for excursion investigation, CAPA tracking, and mock product recalls',
          'Verified KYC files (Drug License + GSTIN / Import Permit) on every active buyer account',
        ],
      },
      {
        heading: 'Chain-of-custody verification from plant gate to ward',
        body: 'Every pallet entering our Gwalior depot is cross-checked against direct manufacturer invoices from WHO-GMP sites. Zero secondary-market or open-broker stock enters the warehouse, eliminating counterfeit and re-labeling risk at the source.',
      },
    ],
  },
  {
    id: 'cdsco-form-20b-21b-paper-trail',
    tag: 'Regulatory & Paper Trail',
    category: 'regulatory-paper-trail',
    typeLabel: 'Working Brief',
    title: 'CDSCO Form 20B & 21B and WHO-GMP: The Pharma Paper Trail Institutional Buyers Actually Verify',
    summary:
      'A concise breakdown of statutory Indian wholesale licensing, batch analytical releases, and how procurement teams validate supplier authenticity in under ten minutes.',
    covers: 'Wholesale-819-A · Form 20B/21B · CoA matching · Registered pharmacist oversight',
    date: '21 October 2026',
    readTime: '6 min read',
    author: 'Radhe Shyam Jadon',
    authorRole: 'Senior Director · Governance & Regulatory Affairs',
    diagramType: 'dossier',
    keyTakeaways: [
      'Form 20B governs general allopathic wholesale distribution; Form 21B specifically covers biologicals and Schedule C/C(1) sterile products.',
      'Always cross-verify the batch number, manufacturing date, and expiry on the CoA against the secondary carton and tax invoice.',
      'Confirm active retention status of the drug license and GSTIN before issuing institutional purchase orders.',
    ],
    sections: [
      {
        heading: 'Distinguishing Form 20B from Form 21B',
        body: 'Under the Drugs and Cosmetics Rules, 1945, a wholesale distributor supplying biologicals, human albumin, vaccines, and critical-care injectables must hold both Form 20B and Form 21B authorizations. Operating under CDSCO Wholesale License Wholesale-819-A, Jadon Pharmaceuticals maintains full statutory compliance across both schedules.',
      },
      {
        heading: 'Five verification checks before releasing a purchase order',
        body: 'Hospital formulary committees and NABH auditors typically run five rapid checks on every new wholesale vendor prior to empanelment.',
        checklist: [
          'Valid Form 20B & 21B Drug License with current retention fee endorsement',
          'Registered pharmacist / competent person documentation on premises',
          'Direct manufacturer authorization letter confirming genuine factory-line supply',
          'Sample batch CoA showing assay, sterility, endotoxin, and dissolution parameters',
          'GST REG-06 registration with E-Invoicing (IRN) and E-Way Bill capability',
        ],
      },
    ],
  },
  {
    id: 'cold-chain-2c-8c-multi-destination-transit',
    tag: 'Cold-Chain & GDP',
    category: 'cold-chain-gdp',
    typeLabel: 'Working Brief',
    title: 'Maintaining 2°C–8°C Cold-Chain Integrity Across Summer & Multi-State Transit',
    summary:
      'Engineering thermal holdover for plasma derivatives, human albumin, and biological injectables using conditioned phase-change materials and continuous IoT telemetry.',
    covers: 'PCM thermal shippers · 72-hour holdover · Telemetry alerts · Excursion protocols',
    date: '09 October 2026',
    readTime: '6 min read',
    author: 'Achal Jadon',
    authorRole: 'Director of Operations & Logistics',
    diagramType: 'cold-chain',
    keyTakeaways: [
      'Standard ice packs risk freezing sensitive biologicals below 2°C; pre-conditioned 5°C phase-change materials prevent freeze excursions.',
      'Dual-threshold alerts at 2.5°C and 7.5°C allow proactive intervention before a regulatory temperature breach occurs.',
      'Every cold-chain handover includes a printable PDF temperature curve for hospital pharmacy QA archives.',
    ],
    sections: [
      {
        heading: 'Why freeze excursions are as dangerous as heat excursions',
        body: 'In Indian summer transit corridors where ambient temperatures exceed 44°C, poorly qualified shippers often over-pack frozen gel bricks, driving core payload temperatures below 0°C and denaturing protein therapeutics. Validated phase-change material (PCM) bricks lock payload chambers strictly inside the 2°C–8°C band for up to 72 hours.',
      },
      {
        heading: 'Standard cold-chain dispatch protocol from Gwalior',
        body: 'All temperature-sensitive orders are packed inside pre-chilled staging rooms, sealed with tamper-evident security tape, and paired with NABL-calibrated digital loggers.',
        checklist: [
          'Pre-conditioning of insulated shippers and PCM packs for 24 hours prior to loading',
          'Calibrated digital data logger placed adjacent to the thermal worst-case payload corner',
          'Real-time dispatch milestone notifications from depot exit to hospital pharmacy dock',
          'Immediate PDF telemetry download upon consignee receipt for QA release sign-off',
        ],
      },
    ],
  },
  {
    id: 'india-health-procurement-summit-recap',
    tag: 'Field Report',
    category: 'events-recaps',
    typeLabel: 'Field Report',
    title: 'Field Report — Hospital Procurement & Pharma Supply Summit: What Buyers Are Asking Now',
    summary:
      'Notes from three days speaking with tertiary hospital pharmacy heads, corporate chain buyers, and regional importers: the shift from lowest-quote sourcing to audit-proof batch continuity.',
    covers: 'Hospital tenders · Batch continuity · Cold-chain QA · Direct plant sourcing',
    date: '26 September 2026',
    readTime: '5 min read',
    author: 'Aman Jadon',
    authorRole: 'Executive Director · Strategic Alliances',
    diagramType: 'summit',
    keyTakeaways: [
      'Hospital buyers rarely lead with unit price anymore—first questions are consistently about batch CoAs, remaining shelf life, and cold-chain logger data.',
      'Multi-specialty chains are consolidating fragmented local traders into 2–3 CDSCO-verified institutional distribution partners.',
      'Predictable 24–48 hour emergency replenishment on ICU anti-infectives now outweighs marginal spot discounts.',
    ],
    sections: [
      {
        heading: 'How procurement conversations have changed in 2026',
        body: 'Five years ago, institutional meetings opened with a rate sheet comparison. Across more than forty meetings with pharmacy directors and medical superintendents this quarter, almost every conversation opened with supply reliability: how fast can you verify batch authenticity, and can you hold dedicated safety stock for critical-care lines?',
      },
      {
        heading: 'Three concrete priorities voiced by hospital pharmacy teams',
        body: 'These recurring operational pain points now guide how we structure our central inventory and institutional onboarding at Jadon Pharmaceuticals.',
        checklist: [
          'Zero-gap supply on high-rotation ICU beta-lactams, carbapenems, and albumin lines',
          'Pre-compiled NABH-ready vendor dossiers delivered on day one of empanelment',
          'Single-invoice GST reconciliation with batch numbers and HSN codes accurately mapped',
        ],
      },
    ],
  },
  {
    id: 'export-dossier-copp-customs-clearance',
    tag: 'Regulatory & Paper Trail',
    category: 'regulatory-paper-trail',
    typeLabel: 'Working Brief',
    title: 'Export Dossiers in Practice: CoPP, Free Sale Certificates & Consular Legalization',
    summary:
      'What international importers across GCC, ASEAN, and East Africa need prepared before cargo books on air freight—and where incomplete paperwork stalls customs.',
    covers: 'WHO-GMP CoPP · Free Sale · Apostille & Consular · Air Waybill matching',
    date: '11 September 2026',
    readTime: '6 min read',
    author: 'Regulatory Affairs Desk',
    authorRole: 'Jadon Pharmaceuticals · Gwalior Hub',
    diagramType: 'dossier',
    keyTakeaways: [
      'Match HS codes, batch quantities, and manufacturer plant addresses identically across Commercial Invoice, Packing List, and CoA.',
      'Begin consular legalization or MEA apostille workflows at least 10 business days ahead of cold-chain air booking.',
      'Confirm importer license validity and country-specific labeling language before final dispatch.',
    ],
    sections: [
      {
        heading: 'Eliminating customs bottlenecks before departure',
        body: 'Temperature-sensitive air cargo cannot afford 48-hour customs queries caused by mismatched document fields. Our export desk runs a pre-shipment triple check aligning manufacturer CoPP details, batch CoAs, and consignee import permits prior to airline handover.',
        checklist: [
          'WHO-GMP Certificate of a Pharmaceutical Product (CoPP) issued by State Licensing Authority',
          'Certificate of Free Sale (CFS) and Non-Conviction Certificate where mandated',
          'Commercial Invoice, itemized Packing List, and Batch Certificate of Analysis',
          'Chamber of Commerce attestation, MEA Apostille, or Embassy Legalization as required',
        ],
      },
    ],
  },
  {
    id: 'icu-antimicrobial-stewardship-supply',
    tag: 'Working Brief',
    category: 'importer-guides',
    typeLabel: 'Working Brief',
    title: 'Critical-Care Anti-Infectives in Tertiary Hospitals: Sourcing Continuity for Beta-Lactams',
    summary:
      'Why formulary continuity on Piperacillin-Tazobactam, Meropenem, and third/fourth-generation Cephalosporins requires direct manufacturer alliances rather than spot purchasing.',
    covers: 'ICU formularies · Senores & Concord lines · Batch potency · Emergency dispatch',
    date: '28 August 2026',
    readTime: '5 min read',
    author: 'Clinical Supply Advisory',
    authorRole: 'Jadon Pharmaceuticals India Pvt. Ltd.',
    diagramType: 'stewardship',
    keyTakeaways: [
      'Switching injectable antibiotic brands mid-quarter creates nursing reconstitution errors and formulary audit friction.',
      'Direct manufacturer supply secures uniform excipient profiles, dissolution clarity, and continuous batch availability.',
      'Dedicated institutional buffer stock protects ICUs against seasonal monsoon infection surges.',
    ],
    sections: [
      {
        heading: 'Consistency matters in critical-care reconstitution',
        body: 'Hospital antimicrobial stewardship committees carefully vet injectable anti-infectives for reconstitution clarity, stability after dilution, and assay consistency. By sourcing directly through our authorized partnerships with Senores Pharmaceuticals and Concord Biotech (INCA), hospitals receive consistent factory-sealed stock across every replenishment cycle.',
      },
    ],
  },
  {
    id: 'regional-cold-chain-symposium-notes',
    tag: 'Field Report',
    category: 'events-recaps',
    typeLabel: 'Field Report',
    title: 'Field Report — Central India Cold-Chain & Hospital Pharmacy Symposium',
    summary:
      'Key takeaways from our operations team on telemetry standardization, NABH cold-room audits, and regional rapid-dispatch corridors serving Madhya Pradesh and NCR hospitals.',
    covers: 'NABH cold-room norms · Gwalior corridor · Telemetry PDFs · Emergency handovers',
    date: '14 August 2026',
    readTime: '4 min read',
    author: 'Achal Jadon',
    authorRole: 'Director of Operations & Logistics',
    diagramType: 'summit',
    keyTakeaways: [
      'Hospital accreditation auditors increasingly request inbound transit temperature records, not just internal hospital fridge logs.',
      'Central Gwalior positioning enables 24-hour cold-chain coverage across MP, UP, and Delhi NCR.',
      'Standardized digital handover sheets speed up pharmacy receiving checks by over 50%.',
    ],
    sections: [
      {
        heading: 'Bridging the last-mile audit gap',
        body: 'Many hospitals maintain impeccable internal cold rooms yet struggle during NABH inspections when asked to prove the temperature history of vials before they reached the loading bay. Pairing every cold-chain consignment with an instant transit telemetry record closes that compliance loop completely.',
      },
    ],
  },
];
