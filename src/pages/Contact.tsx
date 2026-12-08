import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Copy,
  Check,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface ContactPageProps {
  onOpenMeetingModal?: () => void;
}

const ENQUIRY_TYPES = [
  'General product enquiry',
  'Quote request',
  'Bulk or regular institutional supply',
  'Data package request (CoA, CoPP, Form 20B/21B, Batch Dossier)',
  'Government or hospital tender response',
  'Named-patient / specialty critical-care import',
  'Cold-chain / biological (2°C–8°C)',
  'Long-term hospital formulary supply contract',
  'Other',
];

const CONTACT_FAQS = [
  {
    q: 'What details help your desk quote fastest?',
    a: 'Molecule or brand name, strength, dosage form, quantity, and destination. Requests before 14:00 IST typically receive same-day pricing.',
  },
  {
    q: 'How do you verify WHO-GMP origin and CDSCO compliance?',
    a: 'We operate under CDSCO License Wholesale-819-A (Form 20B/21B) and source directly from authorized manufacturers with zero broker stock.',
  },
  {
    q: 'Which compliance documents ship with every consignment?',
    a: 'Batch CoA, GST E-Invoice, and E-Way Bill domestically; CoPP, Free Sale Certificates, and legalization for exports.',
  },
  {
    q: 'How are 2°C–8°C cold-chain shipments protected in transit?',
    a: 'Validated 72-hour PCM shippers with NABL-calibrated digital loggers and PDF temperature reports on delivery.',
  },
  {
    q: 'Do you supply retail walk-in patients or unlicensed buyers?',
    a: 'No. Strict B2B supply only to licensed hospitals, clinics, pharmacies, and importers with valid Drug Licenses and GSTIN.',
  },
  {
    q: 'Can we schedule a direct call with your desk?',
    a: 'Yes. Book a 30-minute consultation directly or prefix urgent WhatsApp messages with "URGENT".',
  },
];

interface ContactFormState {
  name: string;
  company: string;
  email: string;
  country: string;
  phone: string;
  enquiryType: string;
  message: string;
  verified: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  country?: string;
  message?: string;
  verified?: string;
}

export const Contact: React.FC<ContactPageProps> = ({ onOpenMeetingModal }) => {
  useEffect(() => {
    document.title = 'Contact · Pharmaceutical Wholesale & Export Enquiry · Jadon Pharmaceuticals';
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    company: '',
    email: '',
    country: 'India',
    phone: '',
    enquiryType: ENQUIRY_TYPES[1],
    message: '',
    verified: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.country.trim()) {
      next.country = 'Please specify your country or Indian state.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please describe the molecule(s), volume, or requirement (at least 10 characters).';
    }
    if (!form.verified) {
      next.verified = 'Please confirm the verification checkbox before sending.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const refCode = `JP-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setForm({
      name: '',
      company: '',
      email: '',
      country: 'India',
      phone: '',
      enquiryType: ENQUIRY_TYPES[1],
      message: '',
      verified: false,
    });
    setErrors({});
    setSubmittedRef(null);
  };

  const handleCopy = (value: string, field: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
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
            <span className="text-[#0369A1] font-semibold">Contact</span>
          </div>
          <div className="text-[#475569]">
            Direct Commercial &amp; Regulatory Desk · Mon–Sat 09:30–18:30 IST (04:00–13:00 UTC)
          </div>
        </div>
      </nav>

      {/* 2. Editorial Hero Header — Replicating mcareexports.com/contact/ */}
      <section className="bg-white border-b border-[#BAE6FD]/80 pt-12 sm:pt-16 pb-12 sm:pb-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-[820px]">
            <p className="font-mono-ui text-xs tracking-[0.12em] text-[#A38442] font-semibold mb-3">
              Contact Jadon Pharmaceuticals · Institutional &amp; Export Enquiry
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#0369A1] leading-[1.1] tracking-tight mb-5 [text-wrap:balance]">
              Tell us what you need. We’ll reply by tomorrow.
            </h1>
            <p className="text-base text-[#475569] max-w-[58ch]">
              Direct to our Gwalior commercial desk—written pricing and compliance reply within one working day.
            </p>
          </div>

          {/* Unboxed Credential Strip */}
          <div className="mt-8 pt-6 border-t border-[#BAE6FD]/70 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono-ui text-[#475569]">
            <span className="text-[#0369A1] font-semibold">CDSCO License Wholesale-819-A</span>
            <span aria-hidden="true" className="text-[#BAE6FD]">·</span>
            <span>WHO-GDP Compliant Depot</span>
            <span aria-hidden="true" className="text-[#BAE6FD]">·</span>
            <span>ISO 9001:2015 QMS</span>
            <span aria-hidden="true" className="text-[#BAE6FD]">·</span>
            <span>2°C–8°C Active Cold-Chain</span>
            <span aria-hidden="true" className="text-[#BAE6FD]">·</span>
            <span>Authorized: Senores &amp; Concord Biotech (INCA)</span>
          </div>
        </div>
      </section>

      {/* 3. Main 2-Column Split: B2B Enquiry Form (Left) + Direct Channels, Hours & Desks (Right) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Interactive B2B Procurement & Export Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#BAE6FD] rounded-xl p-6 sm:p-9">
            {submittedRef ? (
              <div className="py-4 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#F0F9FF] border border-[#BAE6FD] text-[#0284C7] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-mono-ui text-xs text-[#A38442] font-semibold mb-1">
                      Enquiry Logged · Reference {submittedRef}
                    </p>
                    <h2 className="font-editorial text-3xl font-semibold text-[#0369A1] leading-tight">
                      Received by our Gwalior Commercial Desk.
                    </h2>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                      Thank you, <strong className="text-[#082F49]">{form.name}</strong>. Our desk will reply in
                      writing to <strong className="text-[#082F49]">{form.email}</strong> within one working day
                      (same working day if submitted before 14:00 IST).
                    </p>
                  </div>
                </div>

                {/* Submitted Details Summary */}
                <div className="bg-[#FBFAF6] border border-[#BAE6FD] rounded-lg p-5 space-y-2.5 text-xs font-mono-ui">
                  <div className="flex justify-between gap-4 border-b border-[#BAE6FD]/60 pb-2">
                    <span className="text-[#475569]">Reference ID</span>
                    <span className="text-[#0369A1] font-semibold tabular-nums">{submittedRef}</span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#BAE6FD]/60 pb-2">
                    <span className="text-[#475569]">Enquiry Type</span>
                    <span className="text-[#082F49] text-right">{form.enquiryType}</span>
                  </div>
                  {form.company && (
                    <div className="flex justify-between gap-4 border-b border-[#BAE6FD]/60 pb-2">
                      <span className="text-[#475569]">Organisation</span>
                      <span className="text-[#082F49] text-right">{form.company}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-4 border-b border-[#BAE6FD]/60 pb-2">
                    <span className="text-[#475569]">Destination</span>
                    <span className="text-[#082F49] text-right">{form.country}</span>
                  </div>
                  <div className="pt-1">
                    <span className="text-[#475569] block mb-1">Requirement Summary</span>
                    <p className="font-sans text-sm text-[#082F49] leading-relaxed">{form.message}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                  <Link
                    to="/certificates"
                    className="px-5 py-2.5 rounded-lg border border-[#BAE6FD] bg-white hover:border-[#0284C7] text-[#0369A1] text-sm font-semibold transition-colors"
                  >
                    Review licenses &amp; certificates
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#BAE6FD]/80">
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0369A1]">
                    Send an enquiry
                  </h2>
                </div>

                {/* Row 1: Name + Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#082F49] mb-1.5"
                    >
                      Your Name <span className="text-[#0284C7]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Dr. / Mr. / Ms. Full Name"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#082F49] placeholder:text-[#94A3B8] focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#BAE6FD] focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#082F49] mb-1.5"
                    >
                      Company / Hospital / Organisation
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Hospital, Pharmacy Chain or Importer"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#BAE6FD] text-sm bg-white text-[#082F49] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7] transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Email + Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#082F49] mb-1.5"
                    >
                      Email Address <span className="text-[#0284C7]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="procurement@hospital.org"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#082F49] placeholder:text-[#94A3B8] focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#BAE6FD] focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-country"
                      className="block text-xs font-semibold text-[#082F49] mb-1.5"
                    >
                      Country / Destination State <span className="text-[#0284C7]">*</span>
                    </label>
                    <input
                      id="contact-country"
                      type="text"
                      required
                      value={form.country}
                      onChange={(e) => {
                        setForm({ ...form, country: e.target.value });
                        if (errors.country) setErrors({ ...errors, country: undefined });
                      }}
                      placeholder="e.g. India (Madhya Pradesh), UAE, Kenya"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#082F49] placeholder:text-[#94A3B8] focus:outline-none transition-colors ${
                        errors.country
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#BAE6FD] focus:border-[#0284C7]'
                      }`}
                    />
                    {errors.country && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.country}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Phone + Enquiry Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#082F49] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#BAE6FD] text-sm bg-white text-[#082F49] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-enquiry-type"
                      className="block text-xs font-semibold text-[#082F49] mb-1.5"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="contact-enquiry-type"
                      value={form.enquiryType}
                      onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#BAE6FD] text-sm bg-white text-[#082F49] focus:outline-none focus:border-[#0284C7] transition-colors"
                    >
                      {ENQUIRY_TYPES.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 4: What do you need? */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#082F49] mb-1.5"
                  >
                    What do you need? <span className="text-[#0284C7]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="List molecule(s) or product names, strength, dosage form, quantity/volume, target lead time, and any dossier requirements (CoA, CoPP, Form 20B/21B)..."
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-white text-[#082F49] placeholder:text-[#94A3B8] focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-[#BAE6FD] focus:border-[#0284C7]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Verification Gate (Clean B2B Anti-Spam Check) */}
                <div className="bg-[#FBFAF6] border border-[#BAE6FD] rounded-lg p-4">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.verified}
                      onChange={(e) => {
                        setForm({ ...form, verified: e.target.checked });
                        if (errors.verified) setErrors({ ...errors, verified: undefined });
                      }}
                      className="mt-0.5 w-4 h-4 rounded border-[#0284C7] text-[#0284C7] focus:ring-[#0284C7] cursor-pointer"
                    />
                    <span className="text-xs text-[#334155]">
                      Licensed B2B / institutional trade enquiry (Drug License &amp; GSTIN required).
                    </span>
                  </label>
                  {errors.verified && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.verified}</span>
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send enquiry</span>
                  </button>
                  <span className="text-xs font-mono-ui text-[#475569]">
                    Written reply within 1 working day
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: Direct Channels, Operating Hours & Coordination Desks */}
          <aside className="lg:col-span-5 space-y-6">
            {/* Direct Communication Card */}
            <div className="bg-white border border-[#BAE6FD] rounded-xl p-6 sm:p-7 space-y-5">
              <div>
                <p className="font-mono-ui text-xs text-[#A38442] font-semibold mb-1">
                  Direct Commercial Desk
                </p>
                <h2 className="font-editorial text-2xl font-semibold text-[#0369A1]">
                  Reach our team directly
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                {/* Email */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#BAE6FD]/70">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#0284C7] mt-1 shrink-0" />
                    <div>
                      <span className="block text-xs font-mono-ui text-[#475569]">Commercial &amp; Quotes</span>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-semibold text-[#082F49] hover:text-[#0284C7] transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#BAE6FD] text-xs font-mono-ui text-[#475569] hover:text-[#0369A1] hover:border-[#0284C7] transition-colors cursor-pointer shrink-0"
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {/* Phone & WhatsApp Urgent Routing */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#BAE6FD]/70">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#0284C7] mt-1 shrink-0" />
                    <div>
                      <span className="block text-xs font-mono-ui text-[#475569]">Gwalior Desk · Phone &amp; WhatsApp</span>
                      <a
                        href={`tel:${COMPANY_INFO.phone.replace(/[^+\d]/g, '')}`}
                        className="font-semibold text-[#082F49] hover:text-[#0284C7] transition-colors tabular-nums"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                      <p className="text-xs text-[#475569] mt-1">
                        Prefix urgent WhatsApp messages with <strong className="text-[#082F49]">URGENT</strong>.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.phone, 'phone')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#BAE6FD] text-xs font-mono-ui text-[#475569] hover:text-[#0369A1] hover:border-[#0284C7] transition-colors cursor-pointer shrink-0"
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? <Check className="w-3 h-3 text-emerald-700" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {/* Book a 30-Minute Meeting */}
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#0284C7] mt-1 shrink-0" />
                  <div className="flex-1">
                    <span className="block text-xs font-mono-ui text-[#475569] mb-1.5">Regular Orders &amp; Hospital Tenders</span>
                    <button
                      type="button"
                      onClick={() => onOpenMeetingModal?.()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors cursor-pointer"
                    >
                      <span>Book a 30-minute consultation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours & Response Commitment Card */}
            <div className="bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#0369A1]">
                <Clock className="w-4 h-4 text-[#0284C7]" />
                <h3 className="font-editorial text-xl font-semibold text-[#0369A1]">
                  Desk Hours &amp; Turnaround
                </h3>
              </div>
              <dl className="space-y-2 text-xs font-mono-ui">
                <div className="flex justify-between gap-4 border-b border-[#BAE6FD]/70 pb-2">
                  <dt className="text-[#475569]">Working Days</dt>
                  <dd className="text-[#082F49] font-semibold">Monday – Saturday</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#BAE6FD]/70 pb-2">
                  <dt className="text-[#475569]">Operating Hours</dt>
                  <dd className="text-[#082F49] font-semibold tabular-nums">09:30 – 18:30 IST</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#BAE6FD]/70 pb-2">
                  <dt className="text-[#475569]">UTC Equivalent</dt>
                  <dd className="text-[#082F49] tabular-nums">04:00 – 13:00 UTC</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#475569]">Written Reply SLA</dt>
                  <dd className="text-[#0369A1] font-semibold">Within 1 Working Day</dd>
                </div>
              </dl>
              <p className="text-xs text-[#475569] pt-1">
                Same-day reply for complete specs received before 14:00 IST.
              </p>
            </div>

            {/* Offices & Operational Desks */}
            <div className="bg-white border border-[#BAE6FD] rounded-xl p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0284C7]" />
                <h3 className="font-editorial text-xl font-semibold text-[#0369A1]">
                  Hubs &amp; Operational Desks
                </h3>
              </div>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="pb-3 border-b border-[#BAE6FD]/70">
                  <p className="font-semibold text-[#082F49]">Gwalior Central Hub (HQ)</p>
                  <p className="text-[#475569] mt-0.5">WHO-GDP 2°C–8°C Depot &amp; Dispatch · Gwalior (M.P.).</p>
                </div>

                <div className="pb-3 border-b border-[#BAE6FD]/70">
                  <p className="font-semibold text-[#082F49]">PAN-India Institutional Desk</p>
                  <p className="text-[#475569] mt-0.5">Hospitals, clinics, pharmacy chains &amp; government tenders.</p>
                </div>

                <div>
                  <p className="font-semibold text-[#082F49]">International Export Desk</p>
                  <p className="text-[#475569] mt-0.5">GCC, Asia &amp; East Africa · CoPP, CoA &amp; air cold-chain.</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#BAE6FD]/70 flex items-start gap-2.5 text-xs text-[#475569]">
                <ShieldCheck className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Strict B2B licensed wholesale only (Form 20B/21B + GSTIN).</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. Procurement FAQ Accordion — Mirroring M Care Exports Regulatory & Logistics FAQs */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16">
        <div className="max-w-[760px] mb-8">
          <p className="font-mono-ui text-xs text-[#A38442] font-semibold mb-1.5">
            Before you write
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0369A1] leading-tight">
            Common procurement &amp; compliance questions
          </h2>
        </div>

        <div className="bg-white border border-[#BAE6FD] rounded-xl divide-y divide-[#BAE6FD]/80">
          {CONTACT_FAQS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FBFAF6] transition-colors cursor-pointer"
                >
                  <span className="font-editorial text-xl sm:text-[22px] font-semibold text-[#082F49]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#0284C7] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#475569] leading-relaxed max-w-[75ch]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
