import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, MapPin, ShieldCheck } from 'lucide-react'
import { SystemTerminal } from './SystemTerminal'
import { BRAND_ICONS } from './BrandLogos'
import { SITE_CONFIG } from '../data/siteConfig'
import { ARCHITECTURAL_EASE } from '../utils/motion'

const HERO_LOGO_STRIP = ['claude', 'chatgpt', 'gemini', 'perplexity', 'google', 'microsoft', 'meta', 'whatsapp']

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-[108px] sm:pt-[124px] pb-16 sm:pb-20 overflow-hidden"
    >
      {/* Subtle soft ambient top gradient (refined luxury, not neon blob) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[520px] bg-gradient-to-b from-[#0E1E17]/65 via-[#080C0A]/30 to-transparent"
      />

      <div className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            {/* Location Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 mb-7"
            >
              <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="text-[12px] font-semibold text-[#D5D2CA]">
                Gurugram, Delhi NCR &bull; Autonomous Growth Systems
              </span>
            </motion.div>

            {/* Primary Headline in clean Arial */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: ARCHITECTURAL_EASE }}
              className="text-[36px] sm:text-[48px] xl:text-[56px] font-bold leading-[1.1] tracking-[-0.025em] text-[#F2F0EB]"
            >
              We engineer{' '}
              <span className="serif-accent text-[#10B981]">autonomous systems</span>{' '}
              that capture, convert, and scale revenue.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: ARCHITECTURAL_EASE }}
              className="mt-6 max-w-[540px] text-[16px] sm:text-[17.5px] leading-[1.68] text-[#9AA59F]"
            >
              Bespoke web engineering, WhatsApp automation, Meta Ads, Google &amp; Microsoft
              business services, and AI-first search visibility (SEO, GEO, AEO)—powered by{' '}
              <strong className="text-[#F2F0EB] font-bold">Mavren Autobot</strong>.
            </motion.p>

            {/* Rounded CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: ARCHITECTURAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#mavren-autobot"
                className="group inline-flex items-center gap-2 rounded-full bg-[#059669] px-6 py-3.5 text-[14px] font-bold text-white hover:bg-[#10B981] transition-colors duration-200 shadow-[0_12px_28px_-10px_rgba(5,150,105,0.65)]"
              >
                <span>Explore Mavren Autobot</span>
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#deployments"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-[14px] font-semibold text-[#F2F0EB] hover:border-emerald-500/50 hover:bg-white/[0.08] transition-colors duration-200"
              >
                <span>View Client Systems</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            {/* Trusted Direct Contact Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34, ease: ARCHITECTURAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4 text-[13px] text-[#9AA59F]"
            >
              <a
                href={SITE_CONFIG.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[#F2F0EB] hover:border-emerald-500/50 transition-colors"
              >
                {BRAND_ICONS.whatsapp.render('w-4 h-4')}
                <span className="font-semibold tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-[12.5px]">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                <span>Sector 3A, Gurugram &bull; Direct Founder Desk</span>
              </span>
            </motion.div>

            {/* Direct Ecosystem Logo Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: ARCHITECTURAL_EASE }}
              className="mt-9 pt-7 border-t border-white/10"
            >
              <div className="text-[11.5px] font-semibold text-[#738079] mb-3.5">
                Direct integration across leading AI &amp; business platforms
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {HERO_LOGO_STRIP.map((key) => {
                  const brand = BRAND_ICONS[key]
                  return (
                    <span
                      key={key}
                      title={`${brand.name} — ${brand.subtitle}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] px-3 py-1.5 text-[11.5px] font-medium text-[#D5D2CA]"
                    >
                      {brand.render('w-3.5 h-3.5')}
                      <span>{brand.name}</span>
                    </span>
                  )
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Real Gurugram Studio Photo + Live Workflow Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.16, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-6 space-y-4"
          >
            {/* Rounded Real Executive Studio Photograph */}
            <div className="relative rounded-3xl overflow-hidden border border-white/12 aspect-[16/9] bg-[#0E1612] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-studio.jpg`}
                alt="Kairos Elite Digital Agency executive boardroom studio in Gurugram"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080C0A]/80 via-[#080C0A]/15 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <div className="rounded-2xl bg-[#080C0A]/80 backdrop-blur-md border border-white/15 px-4 py-2.5">
                  <div className="text-[12px] font-bold text-[#F2F0EB]">
                    Kairos Elite Studio
                  </div>
                  <div className="text-[11px] text-[#B8C2BC]">
                    Laxman Vihar, Sector 3A, Gurugram
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-3.5 py-1.5 text-[11px] font-bold text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Accepting Projects
                </span>
              </div>
            </div>

            {/* Interactive Live Mavren Autobot Telemetry Preview */}
            <SystemTerminal />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
