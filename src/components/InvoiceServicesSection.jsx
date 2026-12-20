import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  FileText,
  Globe,
  Mail,
  MessageSquare,
  Phone,
  Receipt,
  ShieldCheck,
} from 'lucide-react'
import { BRAND_ICONS } from './BrandLogos'
import { SITE_CONFIG } from '../data/siteConfig'
import { ARCHITECTURAL_EASE, REVEAL_VIEWPORT, fadeUpVariant } from '../utils/motion'

const INVOICE_PRESETS = [
  {
    id: 'retainer',
    label: 'Monthly Retainer',
    invoiceNo: 'KE-INV-2026-041',
    date: '20 Dec 2026',
    due: '25 Dec 2026',
    clientName: 'Sample Client — Aesthetic Studio',
    clientCity: 'Sector 3A, Gurugram, Haryana',
    items: [
      {
        title: 'Mavren Autobot WhatsApp Retainer',
        desc: '24/7 qualification, automated follow-backs & calendar confirmations',
        qty: '1 Month',
        rate: 25000,
      },
      {
        title: 'Local SEO, GMB & GEO/AEO Maintenance',
        desc: 'Maps ranking signals, review funnel & Claude/ChatGPT/Gemini citations',
        qty: '1 Month',
        rate: 18000,
      },
      {
        title: 'Meta Ads Management & Optimization',
        desc: 'Click-to-WhatsApp campaign tuning, retargeting & creative refreshes',
        qty: '1 Month',
        rate: 15000,
      },
    ],
  },
  {
    id: 'flagship',
    label: 'Website + 3D + SEO',
    invoiceNo: 'KE-INV-2026-042',
    date: '20 Dec 2026',
    due: 'On Kickoff',
    clientName: 'Sample Client — Interiors Brand',
    clientCity: 'Dwarka Expressway, Gurugram',
    items: [
      {
        title: 'Custom React Flagship Website',
        desc: 'Bespoke responsive engineering, fast edge hosting & lead routing',
        qty: '1 Project',
        rate: 65000,
      },
      {
        title: 'Interactive 3D / Diagnostic Experience',
        desc: 'Custom Three.js browser visualizer connected to inquiry flow',
        qty: '1 Module',
        rate: 35000,
      },
      {
        title: 'Programmatic Sector SEO Matrix',
        desc: 'Location pages, JSON-LD schema & Search Console deployment',
        qty: '1 Setup',
        rate: 30000,
      },
    ],
  },
  {
    id: 'full',
    label: 'Full Growth System',
    invoiceNo: 'KE-INV-2026-043',
    date: '20 Dec 2026',
    due: 'Milestone Based',
    clientName: 'Sample Client — Healthcare Clinic',
    clientCity: 'Delhi NCR',
    items: [
      {
        title: 'Complete Web, GMB & GEO/AEO Buildout',
        desc: 'Custom site, Google Business Profile dominance & AI visibility',
        qty: '1 System',
        rate: 85000,
      },
      {
        title: 'Mavren Autobot & CRM Deployment',
        desc: 'WhatsApp Business API, missed-call recovery & automated follow-back',
        qty: '1 Setup',
        rate: 45000,
      },
      {
        title: 'Automated Invoicing & Review Funnels',
        desc: 'GST invoice triggers, Razorpay links & post-visit Google reviews',
        qty: '1 Module',
        rate: 20000,
      },
    ],
  },
]

const AVAILABLE_DELIVERABLES = [
  'Custom React & Three.js Websites',
  '3D Interactive Product Diagnostics',
  'WhatsApp Business API & Management',
  'Mavren Autobot Follow-Back Engine',
  'Automated GST Invoicing & Reminders',
  'Google Review Collection Funnels',
  'Google Business Profile (GMB) Dominance',
  'Programmatic Sector-Level SEO',
  'GEO (Claude, ChatGPT, Gemini, Perplexity)',
  'AEO (Direct Answer Engine Schema)',
  'Meta Ads & Click-to-WhatsApp Funnels',
  'Google Search Ads & Retargeting',
  'Microsoft 365 & CRM Pipeline Sync',
  'Commercial Ad Creative Direction',
]

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function InvoiceServicesSection({ onOpenAudit }) {
  const [presetId, setPresetId] = useState(INVOICE_PRESETS[0].id)
  const preset =
    INVOICE_PRESETS.find((item) => item.id === presetId) || INVOICE_PRESETS[0]

  const subtotal = preset.items.reduce((acc, item) => acc + item.rate, 0)
  const gst = Math.round(subtotal * 0.18)
  const total = subtotal + gst

  return (
    <section
      id="invoicing"
      className="py-24 sm:py-28 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: All Available Services Checklist + Studio Photo */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[12px] font-semibold text-[#10B981] mb-4">
                <Receipt className="w-3.5 h-3.5" />
                <span>Automated Billing &amp; All Available Services</span>
              </div>

              <h2 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.02em] text-[#F2F0EB] leading-[1.15]">
                Every service documented, billed, and tracked cleanly
              </h2>

              <p className="mt-4 text-[15px] leading-[1.68] text-[#9AA59F]">
                We build automated GST invoicing, payment reminders, and WhatsApp receipt
                delivery for both our clients and our own engagements—so billing never
                relies on chasing screenshots manually.
              </p>
            </div>

            {/* Rounded editorial photo */}
            <div className="rounded-3xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#0E1612]">
              <img
                src={`${import.meta.env.BASE_URL}images/strategy-desk.jpg`}
                alt="Kairos Elite strategy and documentation desk"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Complete Available Services Pills */}
            <div className="rounded-3xl surface-card-soft p-6">
              <div className="text-[13px] font-bold text-[#F2F0EB] mb-4">
                All Available Capabilities ({AVAILABLE_DELIVERABLES.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {AVAILABLE_DELIVERABLES.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3 py-1.5 text-[12px] text-[#D5D2CA]"
                  >
                    <Check className="w-3 h-3 text-[#10B981] shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Automated GST Invoice Document Preview */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="lg:col-span-7"
          >
            {/* Preset Selector Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="text-[13px] font-semibold text-[#D5D2CA]">
                Sample Automated Invoice Preview
              </span>
              <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#0E1612] border border-white/10 p-1">
                {INVOICE_PRESETS.map((tab) => {
                  const active = tab.id === presetId
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPresetId(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#059669] text-white'
                          : 'text-[#9AA59F] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Crisp Light/Ivory Paper-Style Rounded Invoice Card for Instant Trust & Contrast */}
            <div className="rounded-3xl bg-[#F8F7F4] text-[#111815] p-6 sm:p-9 shadow-[0_30px_80px_-28px_rgba(0,0,0,0.75)] border border-white/20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={preset.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                >
                  {/* Top Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5 pb-6 border-b border-[#E1E0DB]">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="w-9 h-9 rounded-xl bg-[#059669] flex items-center justify-center text-white font-bold text-[16px]">
                          K
                        </span>
                        <div>
                          <div className="text-[16px] font-bold tracking-[0.04em] text-[#0D1612]">
                            {SITE_CONFIG.fullName}
                          </div>
                          <div className="text-[11.5px] text-[#526059]">
                            {SITE_CONFIG.address}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[#526059]">
                        <span className="inline-flex items-center gap-1">
                          <Phone className="w-3 h-3 text-[#059669]" />
                          {SITE_CONFIG.phoneDisplay}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Mail className="w-3 h-3 text-[#059669]" />
                          {SITE_CONFIG.email}
                        </span>
                      </div>
                    </div>

                    <div className="sm:text-right">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4EE] text-[#047857] px-3 py-1 text-[11px] font-bold">
                        <FileText className="w-3 h-3" />
                        Sample Tax Invoice
                      </span>
                      <div className="mt-2 text-[14px] font-bold text-[#0D1612] tabular-nums">
                        {preset.invoiceNo}
                      </div>
                      <div className="text-[11.5px] text-[#526059] tabular-nums">
                        Issued: {preset.date} &middot; Due: {preset.due}
                      </div>
                    </div>
                  </div>

                  {/* Billed To Row */}
                  <div className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-[#E1E0DB]">
                    <div>
                      <div className="text-[11px] font-bold text-[#66756D]">Billed To</div>
                      <div className="mt-1 text-[14px] font-bold text-[#0D1612]">
                        {preset.clientName}
                      </div>
                      <div className="text-[12px] text-[#526059]">{preset.clientCity}</div>
                    </div>
                    <div className="sm:text-right">
                      <div className="text-[11px] font-bold text-[#66756D]">
                        Illustrative Format
                      </div>
                      <div className="mt-1 text-[12px] text-[#526059]">
                        GSTIN &amp; exact custom quote issued on formal onboarding
                      </div>
                    </div>
                  </div>

                  {/* Line Items Table */}
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E1E0DB] text-[11px] font-bold text-[#66756D]">
                          <th className="py-2.5 pr-4">Deliverable</th>
                          <th className="py-2.5 px-3 whitespace-nowrap">Unit</th>
                          <th className="py-2.5 pl-3 text-right whitespace-nowrap">
                            Amount (INR)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAE9E4]">
                        {preset.items.map((item) => (
                          <tr key={item.title}>
                            <td className="py-3.5 pr-4">
                              <div className="text-[13.5px] font-bold text-[#0D1612]">
                                {item.title}
                              </div>
                              <div className="text-[12px] text-[#5C6B63] mt-0.5">
                                {item.desc}
                              </div>
                            </td>
                            <td className="py-3.5 px-3 text-[12.5px] text-[#526059] whitespace-nowrap align-top">
                              {item.qty}
                            </td>
                            <td className="py-3.5 pl-3 text-right text-[13.5px] font-bold text-[#0D1612] tabular-nums whitespace-nowrap align-top">
                              {formatINR(item.rate)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals Block */}
                  <div className="mt-5 pt-5 border-t border-[#E1E0DB] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#047857]">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Supports Automated WhatsApp PDF + Payment Links</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DEDCD6] px-2.5 py-1 text-[11px] font-medium text-[#37433D]">
                          {BRAND_ICONS.razorpay.render('w-3.5 h-3.5')} Razorpay
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DEDCD6] px-2.5 py-1 text-[11px] font-medium text-[#37433D]">
                          {BRAND_ICONS.stripe.render('w-3.5 h-3.5')} Stripe
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DEDCD6] px-2.5 py-1 text-[11px] font-medium text-[#37433D]">
                          {BRAND_ICONS.whatsapp.render('w-3.5 h-3.5')} WhatsApp PDF
                        </span>
                      </div>
                    </div>

                    <div className="w-full sm:w-[260px] rounded-2xl bg-[#EFEEE9] p-4 space-y-2">
                      <div className="flex justify-between text-[12.5px] text-[#526059]">
                        <span>Subtotal</span>
                        <span className="font-semibold text-[#0D1612] tabular-nums">
                          {formatINR(subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[12.5px] text-[#526059]">
                        <span>Sample GST (18%)</span>
                        <span className="font-semibold text-[#0D1612] tabular-nums">
                          {formatINR(gst)}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-[#D8D6CF] flex justify-between text-[15px] font-bold text-[#0D1612]">
                        <span>Sample Total</span>
                        <span className="text-[#047857] tabular-nums">
                          {formatINR(total)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Disclaimer + CTA */}
              <div className="mt-6 pt-5 border-t border-[#E1E0DB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#66756D]">
                  <Globe className="w-3.5 h-3.5" />
                  Illustrative demo invoice only — final scope quoted after System Audit.
                </span>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenAudit('Full System Automation')}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-4 py-2 text-[12px] font-bold text-white hover:bg-[#047857] transition-colors cursor-pointer"
                  >
                    <span>Request Custom Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={SITE_CONFIG.whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C9C7BF] bg-white px-4 py-2 text-[12px] font-bold text-[#0D1612] hover:border-[#059669] transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-[#059669]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
