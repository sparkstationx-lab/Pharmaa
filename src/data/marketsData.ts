export interface MarketCountry {
  name: string;
  code: string;
  flag: string;
  regulator: string;
  status: 'Active Distribution' | 'Wholesale Supply' | 'Institutional Tender' | 'Authorized Export';
  compliance: string[];
  keyHubs: string[];
  leadTime: string;
}

export interface MarketRegion {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  badge: string;
  image: string;
  regulatoryFramework: string;
  temperatureControl: string;
  countries: MarketCountry[];
}

export const MARKET_REGIONS: MarketRegion[] = [
  {
    id: 'domestic-india',
    name: 'Domestic PAN-India Distribution',
    subtitle: 'Wholesale-819-A Regulated Network Across 28 States & UTs',
    description: 'Our primary domestic network spanning tertiary care government hospitals, corporate hospital chains, regional medical distribution hubs, and licensed retail pharmacy networks under CDSCO Form 20B/21B oversight.',
    badge: 'CDSCO Form 20B/21B Regulated',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80',
    regulatoryFramework: 'CDSCO (Central Drugs Standard Control Organization) & State FDA Madhya Pradesh',
    temperatureControl: '2°C–8°C Active Continuous Telemetry from Gwalior Hub',
    countries: [
      {
        name: 'Madhya Pradesh (Central Hub)',
        code: 'IN-MP',
        flag: '🇮🇳',
        regulator: 'State FDA & CDSCO Gwalior Zone',
        status: 'Active Distribution',
        compliance: ['Wholesale License 819-A', 'Form 20B/21B', 'FSSAI Central'],
        keyHubs: ['Gwalior', 'Indore', 'Bhopal', 'Jabalpur', 'Ujjain'],
        leadTime: 'Same-day / 24 Hours',
      },
      {
        name: 'Uttar Pradesh & NCR',
        code: 'IN-UP',
        flag: '🇮🇳',
        regulator: 'State FDA Uttar Pradesh',
        status: 'Wholesale Supply',
        compliance: ['Form 20B/21B', 'GSTIN Verified', 'E-Way Bill Integration'],
        keyHubs: ['Lucknow', 'Noida', 'Kanpur', 'Varanasi', 'Agra'],
        leadTime: '24–48 Hours',
      },
      {
        name: 'Maharashtra & Western Zone',
        code: 'IN-MH',
        flag: '🇮🇳',
        regulator: 'FDA Maharashtra',
        status: 'Institutional Tender',
        compliance: ['Wholesale Drug License', 'GSTIN E-Invoicing', 'Cold-Chain Validated'],
        keyHubs: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
        leadTime: '48 Hours',
      },
      {
        name: 'Delhi & Northern Region',
        code: 'IN-DL',
        flag: '🇮🇳',
        regulator: 'FDA Delhi',
        status: 'Active Distribution',
        compliance: ['Form 20B/21B', 'Hospital Formulary Approved'],
        keyHubs: ['New Delhi', 'Gurugram', 'Faridabad'],
        leadTime: '24 Hours',
      },
      {
        name: 'Southern Zone (Karnataka, TN, AP)',
        code: 'IN-SOUTH',
        flag: '🇮🇳',
        regulator: 'State FDAs Southern States',
        status: 'Authorized Export',
        compliance: ['WHO-GDP Compliant Shippers', 'Temperature Data Loggers'],
        keyHubs: ['Bengaluru', 'Chennai', 'Hyderabad', 'Kochi'],
        leadTime: '48–72 Hours',
      },
    ],
  },
  {
    id: 'middle-east-gcc',
    name: 'Middle East & GCC Region',
    subtitle: 'Compliant Pharmaceutical Supply to Healthcare Authorities & Hospitals',
    description: 'Exporting hospital-grade sterile injectables, anti-infectives, and specialty formulations to authorized healthcare distributors, private hospital groups, and government medical stores across the GCC.',
    badge: 'GCC / SFDA Aligned',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=80',
    regulatoryFramework: 'SFDA, MOHAP, DOH / DHA Guidelines & WHO-GMP Manufacturer Dossiers',
    temperatureControl: 'Air Cargo Active Thermal Shippers (2°C–8°C & 15°C–25°C)',
    countries: [
      {
        name: 'United Arab Emirates',
        code: 'AE',
        flag: '🇦🇪',
        regulator: 'Ministry of Health & Prevention (MOHAP) / DHA',
        status: 'Active Distribution',
        compliance: ['COPP / WHO-GMP Dossier', 'Certificate of Analysis', 'Apostilled Invoices'],
        keyHubs: ['Dubai', 'Abu Dhabi', 'Sharjah'],
        leadTime: '3–5 Business Days',
      },
      {
        name: 'Kingdom of Saudi Arabia',
        code: 'SA',
        flag: '🇸🇦',
        regulator: 'Saudi Food and Drug Authority (SFDA)',
        status: 'Authorized Export',
        compliance: ['SFDA Registered Manufacturing Alliances', 'Batch CoAs', 'Cold Chain Validated'],
        keyHubs: ['Riyadh', 'Jeddah', 'Dammam'],
        leadTime: '4–6 Business Days',
      },
      {
        name: 'Qatar',
        code: 'QA',
        flag: '🇶🇦',
        regulator: 'Ministry of Public Health (MoPH Qatar)',
        status: 'Institutional Tender',
        compliance: ['WHO-GDP Compliant Export', 'Temperature Loggers in Every Pallet'],
        keyHubs: ['Doha'],
        leadTime: '4–5 Business Days',
      },
      {
        name: 'Oman',
        code: 'OM',
        flag: '🇴🇲',
        regulator: 'Directorate General of Pharmaceutical Affairs',
        status: 'Wholesale Supply',
        compliance: ['Verified Manufacturer Dossiers', 'Consular Legalized Documentation'],
        keyHubs: ['Muscat', 'Salalah'],
        leadTime: '5 Business Days',
      },
    ],
  },
  {
    id: 'southeast-asia',
    name: 'Southeast Asia & South Asia',
    subtitle: 'Essential Therapeutics & Hospital Supplies for Emerging Healthcare Markets',
    description: 'Delivering critical care antibiotics, life-saving oncology supports, and plasma products to regional distributors and tertiary care teaching hospitals across South and Southeast Asia.',
    badge: 'ASEAN GDP Aligned',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1000&q=80',
    regulatoryFramework: 'National Drug Regulatory Authorities (NPRA, FDA Philippines, BPOM Aligned)',
    temperatureControl: 'Validated Insulated Shippers with Phase-Change Materials',
    countries: [
      {
        name: 'Vietnam',
        code: 'VN',
        flag: '🇻🇳',
        regulator: 'Drug Administration of Vietnam (DAV)',
        status: 'Active Distribution',
        compliance: ['WHO-GMP CoPP', 'Batch Analytical Release', 'Certificate of Free Sale'],
        keyHubs: ['Ho Chi Minh City', 'Hanoi'],
        leadTime: '5–7 Business Days',
      },
      {
        name: 'Philippines',
        code: 'PH',
        flag: '🇵🇭',
        regulator: 'Philippine FDA',
        status: 'Institutional Tender',
        compliance: ['Licensed Importer Verification', 'Full Batch Traceability'],
        keyHubs: ['Manila', 'Cebu'],
        leadTime: '6–8 Business Days',
      },
      {
        name: 'Nepal & Bhutan',
        code: 'NP',
        flag: '🇳🇵',
        regulator: 'Department of Drug Administration (DDA Nepal)',
        status: 'Wholesale Supply',
        compliance: ['Direct Land Freight Cold-Chain', 'CDSCO Wholesale Co-dispatch'],
        keyHubs: ['Kathmandu', 'Biratnagar', 'Thimphu'],
        leadTime: '2–3 Business Days',
      },
      {
        name: 'Sri Lanka',
        code: 'LK',
        flag: '🇱🇰',
        regulator: 'National Medicines Regulatory Authority (NMRA)',
        status: 'Authorized Export',
        compliance: ['NMRA Import License Support', 'Consignee Verification'],
        keyHubs: ['Colombo', 'Kandy'],
        leadTime: '4–5 Business Days',
      },
    ],
  },
  {
    id: 'africa-region',
    name: 'Africa & East Africa Health Corridors',
    subtitle: 'Affordable, High-Quality Essential Medicines & Institutional Tenders',
    description: 'Partnering with central medical stores, ministries of health, and accredited private importers to supply dependable anti-infectives, sterile injectables, and clinical nutrition.',
    badge: 'WHO-GDP / ISO Certified',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1000&q=80',
    regulatoryFramework: 'National Medicines Regulatory Authorities & WHO Prequalified Manufacturer Standards',
    temperatureControl: 'Rigorous Climate-Resilient Packaging & Thermal Protection',
    countries: [
      {
        name: 'Kenya',
        code: 'KE',
        flag: '🇰🇪',
        regulator: 'Pharmacy and Poisons Board (PPB Kenya)',
        status: 'Active Distribution',
        compliance: ['PPB Import Authorization', 'COPP Dossier', 'COA Verification'],
        keyHubs: ['Nairobi', 'Mombasa'],
        leadTime: '7–10 Business Days',
      },
      {
        name: 'Nigeria',
        code: 'NG',
        flag: '🇳🇬',
        regulator: 'NAFDAC (National Agency for Food and Drug Administration and Control)',
        status: 'Institutional Tender',
        compliance: ['NAFDAC Product Listing Support', 'Secure Batch Authentication'],
        keyHubs: ['Lagos', 'Abuja'],
        leadTime: '8–12 Business Days',
      },
      {
        name: 'Ghana',
        code: 'GH',
        flag: '🇬🇭',
        regulator: 'Food and Drugs Authority Ghana',
        status: 'Wholesale Supply',
        compliance: ['FDA Ghana Compliance', 'Cold Chain Validated Air Waybills'],
        keyHubs: ['Accra', 'Kumasi'],
        leadTime: '7–10 Business Days',
      },
    ],
  },
];

export const EXPORT_LOGISTICS_HIGHLIGHTS = [
  {
    title: 'CDSCO & State FDA Licensed Export Desk',
    description: 'Operating under valid Wholesale License Wholesale-819-A with full legal authority to export and distribute pharmaceutical formulations globally.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Active 2°C–8°C Cold-Chain Telemetry',
    description: 'Unbroken thermal monitoring from Gwalior warehouse to international port of discharge using calibrated multi-probe data loggers.',
    icon: 'ThermometerSnowflake',
  },
  {
    title: 'Complete Regulatory Dossier Support',
    description: 'Provision of WHO-GMP CoPP, Certificate of Analysis (CoA), Free Sale Certificates, and consular legalization for smooth customs clearance.',
    icon: 'FileCheck2',
  },
  {
    title: 'Strict B2B Verified Onboarding',
    description: 'Zero unregulated sales. Every international buyer undergoes rigorous KYC including valid import license and regulatory standing verification.',
    icon: 'Building2',
  },
];
