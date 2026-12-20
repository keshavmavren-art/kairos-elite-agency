import { useEffect, useState } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { BRAND_ICONS } from './BrandLogos'
import {
  BOTTLENECK_OPTIONS,
  SITE_CONFIG,
  buildAuditWhatsAppUrl,
} from '../data/siteConfig'

export function AuditForm({ initialBottleneck = '', idPrefix = 'audit' }) {
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [link, setLink] = useState('')
  const [bottleneck, setBottleneck] = useState(
    BOTTLENECK_OPTIONS.includes(initialBottleneck)
      ? initialBottleneck
      : BOTTLENECK_OPTIONS[3],
  )
  const [error, setError] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState('')

  useEffect(() => {
    if (initialBottleneck && BOTTLENECK_OPTIONS.includes(initialBottleneck)) {
      setBottleneck(initialBottleneck)
    }
  }, [initialBottleneck])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !business.trim()) {
      setError('Please enter your name and business name to prepare the audit brief.')
      return
    }
    setError('')

    const waUrl = buildAuditWhatsAppUrl({
      name,
      business,
      link,
      bottleneck,
    })

    setSubmittedUrl(waUrl)
    window.open(waUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-[12.5px] font-semibold text-[#D5D2CA] mb-1.5"
          >
            Your Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Sharma"
            className="w-full rounded-xl bg-[#080C0A] border border-white/15 px-4 py-3 text-[14px] text-[#F2F0EB] placeholder:text-[#66756D] focus:outline-none focus:border-[#10B981] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-business`}
            className="block text-[12.5px] font-semibold text-[#D5D2CA] mb-1.5"
          >
            Business Name *
          </label>
          <input
            id={`${idPrefix}-business`}
            type="text"
            required
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="e.g. Woodside Interiors"
            className="w-full rounded-xl bg-[#080C0A] border border-white/15 px-4 py-3 text-[14px] text-[#F2F0EB] placeholder:text-[#66756D] focus:outline-none focus:border-[#10B981] transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-link`}
          className="block text-[12.5px] font-semibold text-[#D5D2CA] mb-1.5"
        >
          Website / Google Business Profile Link
        </label>
        <input
          id={`${idPrefix}-link`}
          type="text"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="https://yourbusiness.in or Google Maps link"
          className="w-full rounded-xl bg-[#080C0A] border border-white/15 px-4 py-3 text-[14px] text-[#F2F0EB] placeholder:text-[#66756D] focus:outline-none focus:border-[#10B981] transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-bottleneck`}
          className="block text-[12.5px] font-semibold text-[#D5D2CA] mb-1.5"
        >
          Primary Bottleneck
        </label>
        <select
          id={`${idPrefix}-bottleneck`}
          value={bottleneck}
          onChange={(e) => setBottleneck(e.target.value)}
          className="w-full rounded-xl bg-[#080C0A] border border-white/15 px-4 py-3 text-[14px] text-[#F2F0EB] focus:outline-none focus:border-[#10B981] transition-colors cursor-pointer"
        >
          {BOTTLENECK_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-[#080C0A] text-[#F2F0EB]">
              {option}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <p className="rounded-xl text-[12.5px] text-amber-200 border border-amber-500/35 bg-amber-950/30 px-4 py-2.5">
          {error}
        </p>
      )}

      {submittedUrl && (
        <div className="rounded-2xl border border-emerald-500/45 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
            <p className="text-[13px] leading-relaxed text-[#E5E3DD]">
              Audit brief prepared for WhatsApp. If a new tab did not open automatically,
              continue below.
            </p>
          </div>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full bg-[#059669] px-3.5 py-1.5 text-[12px] font-bold text-white hover:bg-[#10B981]"
          >
            Open WhatsApp
          </a>
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="submit"
          className="flex-1 group inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] px-6 py-3.5 text-[13.5px] font-bold text-white hover:bg-[#10B981] transition-colors cursor-pointer shadow-[0_10px_26px_-10px_rgba(5,150,105,0.65)]"
        >
          <span>Send Audit Brief On WhatsApp</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>

        <a
          href={SITE_CONFIG.whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-[13px] font-semibold text-[#F2F0EB] hover:border-emerald-500/50 transition-colors"
        >
          {BRAND_ICONS.whatsapp.render('w-4 h-4')}
          <span>Direct WhatsApp</span>
        </a>
      </div>

      <p className="text-[12px] text-[#738079]">
        Opens WhatsApp ({SITE_CONFIG.phoneDisplay}) with your formatted audit brief.
      </p>
    </form>
  )
}
