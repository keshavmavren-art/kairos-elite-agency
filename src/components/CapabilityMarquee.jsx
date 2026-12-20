import { BRAND_ICONS } from './BrandLogos'

const MARQUEE_ENTRIES = [
  { label: 'Claude & Anthropic GEO', icon: 'claude' },
  { label: 'ChatGPT Search Optimization', icon: 'chatgpt' },
  { label: 'Google Gemini & AI Overviews', icon: 'gemini' },
  { label: 'Perplexity Answer Engine', icon: 'perplexity' },
  { label: 'Google Business & Ads', icon: 'google' },
  { label: 'Microsoft 365 & Ads', icon: 'microsoft' },
  { label: 'Meta Ads & Retargeting', icon: 'meta' },
  { label: 'WhatsApp Business API', icon: 'whatsapp' },
  { label: 'Custom React Websites', icon: 'react' },
  { label: '3D Interactive Diagnostics', icon: 'threejs' },
]

export function CapabilityMarquee() {
  const repeated = [...MARQUEE_ENTRIES, ...MARQUEE_ENTRIES]

  return (
    <div
      className="marquee-wrapper border-y border-white/[0.08] bg-[#0B120E] py-4 overflow-hidden select-none"
      aria-label="Integrated AI models and platform capabilities"
    >
      <div className="marquee-track flex items-center gap-4">
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.04] border border-white/[0.09] px-4 py-2 shrink-0"
          >
            {BRAND_ICONS[item.icon].render('w-4 h-4')}
            <span className="text-[12.5px] font-medium text-[#D5D2CA] whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
