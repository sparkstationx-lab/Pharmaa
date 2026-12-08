import {
  NavItem,
  StatItem,
  ProductItem,
  ServiceItem,
  MarketItem,
  ShipmentPattern,
  InsightArticle,
  LeadershipProfile,
  StructureStep,
} from '../types';
import { PHARMA_PRODUCTS } from './productData';
export {
  MANUFACTURER_DIVISIONS,
  THERAPEUTIC_CATEGORIES,
  DOSAGE_FORMS,
  PHARMA_PRODUCTS,
  enrichProduct,
  getProductById,
  getRelatedProducts,
} from './productData';

export const COMPANY_INFO = {
  name: 'Jadon Pharmaceuticals India Private Limited',
  shortName: 'Jadon Pharmaceuticals',
  licenseNo: 'Wholesale-819-A',
  regulator: 'CDSCO-Authorized Wholesale Operations',
  location: 'Gwalior, Madhya Pradesh, India',
  coldChain: '2°C–8°C Active Temperature Monitoring',
  partners: ['Senores Pharmaceuticals', 'Concord Biotech (INCA)'],
  email: 'inquiry@jadonpharma.com',
  phone: '+91 (0) 751-000-0000',
  hours: 'Mon–Sat · 09:30–18:30 IST · Dedicated Institutional Desk',
};

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Services', href: '/services' },
  { label: 'Markets', href: '/markets' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
  { label: 'Book a Meeting', href: '/book-a-meeting', isCta: true },
];

export const TRUST_BAR_ITEMS = [
  'Wholesale License: Wholesale-819-A',
  'CDSCO-Authorized Wholesale Distribution',
  'WHO-GDP Compliant Hub · Gwalior (M.P.)',
  '2°C–8°C Active Cold-Chain Monitored',
  'Distribution Partner: Senores Pharma & Concord Biotech (INCA)',
  'PAN-India Institutional Supply',
];

export const HERO_STATS: StatItem[] = [
  { value: 'Wholesale-819-A', label: 'CDSCO Wholesale Drug License' },
  { value: '2°C–8°C', label: 'Active Cold-Chain Monitoring' },
  { value: 'PAN-India', label: 'Hospitals, Clinics & Pharmacies' },
  { value: '100% Traceable', label: 'Batch CoAs & GST Invoiced' },
];

export const TRUST_BADGES = [
  'Wholesale License Wholesale-819-A',
  'CDSCO Regulated Distribution',
  'WHO-GDP Compliant Gwalior Depot',
  '2°C–8°C Active Telemetry Monitored',
  'Authorized: Senores & Concord Biotech',
  'Drug License + GST Verified Buyers',
];

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    name: 'Aman Jadon',
    role: 'Executive Director · Strategic Direction & Alliances',
    focus: [
      'Strategic direction and overall corporate growth',
      'Institutional pharmaceutical supply networks',
      'Manufacturer and healthcare-provider partnerships',
      'Logistics modernization and regulatory standards',
    ],
    bio: 'Steering long-term strategic direction and institutional alliances for Jadon Pharmaceuticals, cultivating key distribution relationships with premier manufacturers and modernizing logistics infrastructure across Indian healthcare networks.',
  },
  {
    name: 'Achal Jadon',
    role: 'Director of Operations & Supply Chain Logistics',
    focus: [
      'Daily operations and supply chain logistics',
      'Hospital, institutional, and pharmacy distribution',
      'Cold-chain integrity (2°C–8°C) & WHO-GDP compliance',
      'Gwalior warehouse workflows and tech integration',
    ],
    bio: 'Directing operational workflows at our central Gwalior distribution hub, ensuring stringent 2°C–8°C cold-chain integrity, end-to-end batch traceability, inventory precision, and seamless multi-destination dispatch.',
  },
  {
    name: 'Radhe Shyam Jadon',
    role: 'Senior Director · Governance & Regulatory Affairs',
    focus: [
      'Corporate governance and institutional experience',
      'Statutory compliance and pharmaceutical business ethics',
      'Comprehensive quality assurance frameworks',
      'Long-term organizational guidance & stewardship',
    ],
    bio: 'Providing foundational institutional guidance and compliance oversight, ensuring Jadon Pharmaceuticals operates with uncompromising regulatory fidelity, strict ethical standards, and high-trust institutional governance.',
  },
];

export const STRUCTURE_STEPS: StructureStep[] = [
  {
    step: '01',
    title: 'WHO-GMP Manufacturers',
    subtitle: 'Authorized Direct Sourcing',
    details: 'Direct lines from Senores Pharmaceuticals and Concord Biotech (INCA).',
  },
  {
    step: '02',
    title: 'Gwalior Central Depot',
    subtitle: 'WHO-GDP Hub · Lic. 819-A',
    details: 'Regulated quarantine, batch sorting, and statutory quality checks.',
  },
  {
    step: '03',
    title: 'Active Cold-Chain',
    subtitle: '2°C–8°C Monitored Transit',
    details: 'IoT-monitored refrigeration and validated thermal packouts.',
  },
  {
    step: '04',
    title: 'Clinical Handover',
    subtitle: 'Hospitals & Pharmacies',
    details: 'Licensed delivery with batch CoAs and GST invoices.',
  },
];

export const PRODUCT_LIST: ProductItem[] = PHARMA_PRODUCTS;

export const MARQUEE_CATEGORIES = [
  'Critical Care Formulations',
  'Plasma & Albumin Derivatives',
  'Hospital-Grade Therapeutics',
  'Senores Pharmaceuticals Lines',
  'Concord Biotech (INCA) Specialty',
  'WHO-GDP Compliant Cold-Chain',
  '2°C–8°C Monitored Logistics',
  'Government & Military Procurement',
  'Tertiary Hospital Supply',
  'Super-Specialty Clinics',
  'Retail & Hospital Pharmacies',
  'Batch Traceability & CoA',
  'Wholesale License Wholesale-819-A',
];

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: 'serv-01',
    icon: '❄',
    title: 'Active Cold-Chain Storage & Transit',
    description: 'WHO-GDP 2°C–8°C warehousing in Gwalior with IoT temperature logging.',
    linkText: 'Cold-Chain Protocol',
  },
  {
    id: 'serv-02',
    icon: 'Rx',
    title: 'Hospital & Institutional Supply',
    description: 'Scheduled supply to tertiary hospitals and pharmacies with CoAs and GST invoices.',
    linkText: 'Institutional Framework',
  },
  {
    id: 'serv-03',
    icon: '⚕',
    title: 'Government & Military Tenders',
    description: 'Empaneled wholesale supply for state healthcare and defense medical procurement.',
    linkText: 'Tender Capabilities',
  },
  {
    id: 'serv-04',
    icon: '◈',
    title: 'Batch Traceability & QA',
    description: 'CDSCO Wholesale-819-A chain of custody from WHO-GMP facilities.',
    linkText: 'Compliance Dossier',
  },
];

export const TOP_MARKETS: MarketItem[] = [
  { id: 'm-01', name: 'Tertiary Hospitals', regulator: 'ICU & Specialty Inpatient', flagCode: 'TH' },
  { id: 'm-02', name: 'Military Healthcare', regulator: 'Defense Medical Services', flagCode: 'MH' },
  { id: 'm-03', name: 'Government Tenders', regulator: 'State Health Procurement', flagCode: 'GT' },
  { id: 'm-04', name: 'Private Clinics', regulator: 'Super-Specialty Centers', flagCode: 'PC' },
  { id: 'm-05', name: 'Hospital Pharmacies', regulator: 'Licensed In-House Desks', flagCode: 'HP' },
  { id: 'm-06', name: 'Retail Pharmacies', regulator: 'PAN-India Licensed Stores', flagCode: 'RP' },
  { id: 'm-07', name: 'Institutional Groups', regulator: 'Corporate Hospital Chains', flagCode: 'IG' },
  { id: 'm-08', name: 'Clinical Centers', regulator: 'Regulated Specialty Units', flagCode: 'CC' },
  { id: 'm-09', name: 'Regional Depots', regulator: 'WHO-GDP Transit Hubs', flagCode: 'RD' },
];

export const SHIPMENT_PATTERNS: ShipmentPattern[] = [
  {
    id: 'ship-01',
    route: 'GWALIOR DEPOT → TERTIARY HOSPITAL NETWORK',
    title: 'Critical Care Cold-Chain Corridor (2°C–8°C).',
    description: 'Plasma and ICU infusions dispatched with IoT sensors and zero thermal excursions.',
    entity: 'Regional Tertiary Hospital Desk',
    meta: 'Lic. Wholesale-819-A · Calibrated Cold-Pack · Verified CoA',
  },
  {
    id: 'ship-02',
    route: 'MANUFACTURER → GWALIOR WAREHOUSE',
    title: 'Senores & Concord Biotech (INCA) Sourcing.',
    description: 'Direct manufacturer intake quarantined, audited, and indexed by batch.',
    entity: 'Authorized Manufacturer Line',
    meta: 'Direct Invoiced · WHO-GDP Verified · Batch Traceable',
  },
  {
    id: 'ship-03',
    route: 'CENTRAL WAREHOUSE → GOVT & MILITARY STORES',
    title: 'Institutional Healthcare Tender Supply.',
    description: 'Bulk tender fulfillment with batch CoAs, GST invoices, and verified handover.',
    entity: 'Defense & State Procurement Board',
    meta: 'Tender Batch · Verified CoAs · Signed Delivery',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'ins-01',
    tag: 'REGULATORY COMPLIANCE · CDSCO',
    title: 'Wholesale License Wholesale-819-A Governance',
    summary: 'Statutory compliance and authorized B2B distribution standards.',
  },
  {
    id: 'ins-02',
    tag: 'COLD-CHAIN · WHO-GDP',
    title: '2°C–8°C Active Telemetry in Logistics',
    summary: 'Cold-room calibration, logging, and packouts for biologicals.',
  },
  {
    id: 'ins-03',
    tag: 'BUYER ONBOARDING',
    title: 'Drug License & GST Buyer Requirements',
    summary: 'KYC documentation required for licensed hospitals and pharmacies.',
  },
];
