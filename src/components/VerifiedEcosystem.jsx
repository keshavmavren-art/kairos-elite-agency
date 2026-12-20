import { motion } from 'framer-motion'
import { CheckCircle2, ShieldCheck } from 'lucide-react'
import { BRAND_ICONS } from './BrandLogos'
import { REVEAL_VIEWPORT, fadeUpVariant } from '../utils/motion'

const AI_AND_PLATFORM_LOGOS = [
  'claude',
  'chatgpt',
  'gemini',
  'perplexity',
  'google',
  'microsoft',
  'meta',
  'whatsapp',
  'react',
  'threejs',
]

const SERVICE_ECOSYSTEM_CARDS = [
  {
    id: 'google-services',
    iconKey: 'google',
    title: 'Google Services Stack',
    badge: 'Managed Setup',
    accent: 'text-[#34A853]',
    description:
      'Complete setup and management across Google Business Profile (GMB/GBP), Google Ads, Search Console, GA4 conversion tracking, and Google Cloud APIs.',
    subIcons: ['googleMaps', 'googleAds', 'googleAnalytics', 'searchConsole', 'googleCloud'],
    bullets: [
      'Google Business Profile & Maps ranking',
      'Google Search Ads & offline conversion sync',
      'GA4 & Search Console indexing reports',
    ],
  },
  {
    id: 'microsoft-services',
    iconKey: 'microsoft',
    title: 'Microsoft Services Stack',
    badge: 'Business Integration',
    accent: 'text-[#00A4EF]',
    description:
      'Workflow integration across Microsoft 365, Teams lead alerts, Excel/Power BI reporting pipes, Outlook booking calendars, and Microsoft Search Ads.',
    subIcons: ['microsoft'],
    bullets: [
      'Microsoft 365 & Outlook calendar sync',
      'Automated lead alerts inside Microsoft Teams',
      'Bing & Microsoft Ads visibility expansion',
    ],
  },
  {
    id: 'ai-visibility',
    iconKey: 'claude',
    title: 'AI Engines (GEO & AEO)',
    badge: 'Direct Optimization',
    accent: 'text-[#D97757]',
    description:
      'Entity structuring, citation-ready content, and JSON-LD schema engineered so buyers discover your brand inside Claude, ChatGPT, Gemini, and Perplexity.',
    subIcons: ['claude', 'anthropic', 'chatgpt', 'gemini', 'perplexity'],
    bullets: [
      'GEO visibility for Claude, ChatGPT & Gemini',
      'Direct-answer FAQ & entity schema for Perplexity',
      'Local sector coverage built for AI retrieval',
    ],
  },
  {
    id: 'meta-whatsapp',
    iconKey: 'whatsapp',
    title: 'Meta, WhatsApp & Payments',
    badge: 'Official API Flows',
    accent: 'text-[#25D366]',
    description:
      'High-intent Facebook & Instagram ads wired directly into the WhatsApp Business API, CRM pipelines, and automated Razorpay / Stripe invoice payment links.',
    subIcons: ['meta', 'whatsapp', 'razorpay', 'stripe'],
    bullets: [
      'Click-to-WhatsApp Meta Ads & retargeting',
      '24/7 Mavren Autobot qualification & follow-backs',
      'Automated GST invoice & payment link triggers',
    ],
  },
]

export function VerifiedEcosystem() {
  return (
    <section
      id="ecosystem"
      className="py-20 sm:py-24 border-b border-white/[0.08] bg-[#0B120E]/60"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="text-center max-w-[760px] mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[12px] font-semibold text-[#10B981] mb-5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Platforms, AI Models &amp; Partner Services</span>
          </div>

          <h2 className="text-[30px] sm:text-[42px] font-bold tracking-[-0.02em] text-[#F2F0EB] leading-[1.15]">
            Built directly on the platforms your customers trust
          </h2>

          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.65] text-[#9AA59F]">
            From Claude, ChatGPT, Gemini, and Perplexity to Google Services, Microsoft
            business tools, Meta Ads, and WhatsApp Business API—every system runs on
            verified, production-grade infrastructure.
          </p>
        </motion.div>

        {/* Direct Logo Grid (Rounded Luxury Pills) */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
          {AI_AND_PLATFORM_LOGOS.map((key) => {
            const brand = BRAND_ICONS[key]
            return (
              <div
                key={key}
                className="group rounded-2xl surface-card-soft px-4 py-4 sm:py-5 flex items-center gap-3.5 hover:border-emerald-500/40 hover:bg-[#14221B] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                  {brand.render('w-5 h-5')}
                </div>
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-[#F2F0EB] truncate">
                    {brand.name}
                  </div>
                  <div className="text-[11px] text-[#738079] truncate">
                    {brand.subtitle}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* 4 Service Stack Cards (Google, Microsoft, AI/GEO, Meta/WhatsApp/Payments) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {SERVICE_ECOSYSTEM_CARDS.map((card) => {
            const lead = BRAND_ICONS[card.iconKey]
            return (
              <motion.div
                key={card.id}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={REVEAL_VIEWPORT}
                className="rounded-3xl surface-card p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-emerald-500/35 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                        {lead.render('w-6 h-6')}
                      </div>
                      <div>
                        <h3 className="text-[19px] font-bold text-[#F2F0EB]">
                          {card.title}
                        </h3>
                        <span className={`text-[12px] font-medium ${card.accent}`}>
                          {card.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[14.5px] leading-[1.65] text-[#9AA59F]">
                    {card.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2.5 text-[13.5px] text-[#D5D2CA]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Sub-platform logo strip */}
                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
                  {card.subIcons.map((subKey) => {
                    const sub = BRAND_ICONS[subKey]
                    return (
                      <span
                        key={subKey}
                        className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/10 px-3 py-1.5 text-[11.5px] font-medium text-[#D5D2CA]"
                      >
                        {sub.render('w-3.5 h-3.5')}
                        <span>{sub.name}</span>
                      </span>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Subtle legal/trademark clarity note */}
        <p className="mt-6 text-center text-[11.5px] text-[#738079]">
          Platform logos identify the AI engines, ad networks, and cloud suites we configure and integrate. Trademarks belong to their respective owners.
        </p>
      </div>
    </section>
  )
}
