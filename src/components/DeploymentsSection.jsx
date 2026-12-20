import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, ExternalLink, MapPin, X } from 'lucide-react'
import { DEPLOYMENTS } from '../data/deploymentsData'
import { ARCHITECTURAL_EASE, REVEAL_VIEWPORT, fadeUpVariant } from '../utils/motion'

function DeploymentCard({ item, featured = false, onSelect }) {
  return (
    <motion.article
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={REVEAL_VIEWPORT}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(item)
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Inspect ${item.client} case study`}
      className="group rounded-3xl surface-card overflow-hidden flex flex-col hover:border-emerald-500/45 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      {/* Rounded Image Container */}
      <div className="relative overflow-hidden aspect-[16/10] bg-[#0B120E]">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover object-center opacity-92 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C1410]/85 via-transparent to-black/25"
        />

        <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 text-[11px] font-bold backdrop-blur-md border ${
              item.featured
                ? 'bg-[#059669]/90 border-emerald-300/40 text-white'
                : 'bg-[#080C0A]/75 border-white/20 text-[#F2F0EB]'
            }`}
          >
            {item.featured ? 'Live Deployment' : 'System Blueprint'}
          </span>

          {item.domain && (
            <span className="rounded-full bg-[#080C0A]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[11px] font-medium text-[#F2F0EB]">
              {item.domain}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-col flex-1 justify-between ${featured ? 'p-6 sm:p-7' : 'p-5 sm:p-6'}`}>
        <div>
          <div className="text-[12px] font-semibold text-[#10B981]">
            {item.sector}
          </div>

          <h3
            className={`mt-1.5 font-bold text-[#F2F0EB] group-hover:text-white transition-colors ${
              featured ? 'text-[22px] sm:text-[25px] leading-[1.2]' : 'text-[19px] leading-[1.25]'
            }`}
          >
            {item.client}
          </h3>

          <div className="mt-1.5 inline-flex items-center gap-1.5 text-[12.5px] text-[#9AA59F]">
            <MapPin className="w-3.5 h-3.5 text-[#738079]" />
            <span>{item.location}</span>
          </div>

          <p className="mt-3.5 text-[14px] leading-[1.65] text-[#9AA59F]">
            {item.tagline}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/[0.08] space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/[0.05] border border-white/[0.09] px-2.5 py-1 text-[11px] font-medium text-[#D5D2CA]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-[#10B981] group-hover:text-white transition-colors">
              View Case Breakdown
            </span>
            <span className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center group-hover:bg-[#059669] transition-colors">
              <ArrowUpRight className="w-4 h-4 text-[#F2F0EB]" />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

function DeploymentModal({ item, onClose, onOpenAudit }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="deployment-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[900px] max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#0C1410] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
      >
        <div className="sticky top-0 z-10 px-6 py-4 border-b border-white/10 bg-[#0C1410]/95 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 text-[11px] font-bold text-[#10B981]">
              {item.featured ? 'Live Deployment' : 'System Blueprint'}
            </span>
            <span className="hidden sm:inline text-[12.5px] text-[#9AA59F] truncate">
              {item.sector}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 inline-flex items-center justify-center text-[#F2F0EB] hover:border-emerald-500 hover:text-[#10B981] transition-colors cursor-pointer shrink-0"
            aria-label="Close case study details"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-[16/8] sm:aspect-[21/9] overflow-hidden bg-[#080C0A]">
          <img
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1410] via-[#0C1410]/30 to-transparent"
          />
          <div className="absolute bottom-5 left-6 right-6">
            <h3
              id="deployment-modal-title"
              className="text-[26px] sm:text-[36px] font-bold text-[#F2F0EB] leading-[1.15]"
            >
              {item.client}
            </h3>
            <div className="mt-1.5 text-[13px] text-[#D5D2CA]">
              {item.location}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {item.specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl bg-[#080C0A] border border-white/[0.08] p-4"
              >
                <div className="text-[11px] text-[#738079]">{spec.label}</div>
                <div className="mt-1 text-[13.5px] font-bold text-[#F2F0EB]">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5">
              <div className="text-[12px] font-bold text-[#10B981] mb-2">
                01. The Problem
              </div>
              <p className="text-[14px] leading-[1.68] text-[#9AA59F]">{item.problem}</p>
            </div>

            <div className="rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/25 p-5">
              <div className="text-[12px] font-bold text-[#10B981] mb-2">
                02. The System Built
              </div>
              <p className="text-[14px] leading-[1.68] text-[#E5E3DD]">
                {item.systemBuilt}
              </p>
            </div>
          </div>

          <div>
            <div className="text-[13px] font-bold text-[#F2F0EB] mb-3.5">
              03. How It Works
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {item.howItWorks.map((step, idx) => (
                <div
                  key={step}
                  className="rounded-2xl bg-[#080C0A] border border-white/[0.08] p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-bold text-[#738079] mb-1">
                      Step {idx + 1}
                    </div>
                    <p className="text-[13.5px] leading-[1.6] text-[#D5D2CA]">
                      {step}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {item.liveUrl ? (
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-3 text-[13px] font-bold text-[#F2F0EB] hover:border-emerald-500 hover:text-[#10B981] transition-colors"
              >
                <span>Visit {item.domain}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <span className="text-[12.5px] text-[#738079]">
                Reference blueprint — tailored for your business during onboarding.
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                const preset = item.bottleneckPreset
                onClose()
                onOpenAudit(preset)
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] px-6 py-3 text-[13px] font-bold text-white hover:bg-[#10B981] transition-colors cursor-pointer"
            >
              <span>Request Similar System</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function DeploymentsSection({ onOpenAudit }) {
  const [selected, setSelected] = useState(null)
  const featuredItems = DEPLOYMENTS.filter((d) => d.featured)
  const blueprintItems = DEPLOYMENTS.filter((d) => !d.featured)

  return (
    <section
      id="deployments"
      className="py-24 sm:py-28 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[12px] font-semibold text-[#10B981] mb-4">
              Client Deployments &amp; Blueprints
            </div>
            <h2 className="text-[30px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] tracking-[-0.02em] text-[#F2F0EB]">
              Production systems &amp;{' '}
              <span className="serif-accent text-[#10B981]">vertical blueprints.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#9AA59F] max-w-[460px]">
              Two live flagship builds in Gurugram alongside three industry blueprints
              built for clinics, diagnostics labs, and luxury real estate advisory. Click
              any card to inspect how the system works.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredItems.map((item) => (
            <DeploymentCard
              key={item.id}
              item={item}
              featured
              onSelect={setSelected}
            />
          ))}
        </div>

        <div className="mt-12 mb-5 flex items-center justify-between gap-4">
          <h3 className="text-[16px] font-bold text-[#D5D2CA]">
            Vertical System Blueprints
          </h3>
          <span className="hidden sm:inline text-[12.5px] text-[#738079]">
            Select any card for problem, system &amp; workflow details
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blueprintItems.map((item) => (
            <DeploymentCard key={item.id} item={item} onSelect={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <DeploymentModal
            item={selected}
            onClose={() => setSelected(null)}
            onOpenAudit={onOpenAudit}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
