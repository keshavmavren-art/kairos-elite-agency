import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, CheckCircle2, Minus, Plus } from 'lucide-react'
import { CAPABILITY_PILLARS } from '../data/capabilitiesData'
import { ARCHITECTURAL_EASE, REVEAL_VIEWPORT, fadeUpVariant } from '../utils/motion'

export function CapabilitiesSection({ onOpenAudit }) {
  const [activeId, setActiveId] = useState(CAPABILITY_PILLARS[0].id)
  const activePillar =
    CAPABILITY_PILLARS.find((p) => p.id === activeId) || CAPABILITY_PILLARS[0]

  return (
    <section
      id="capabilities"
      className="py-24 sm:py-28 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[12px] font-semibold text-[#10B981] mb-4">
              Capabilities Architecture
            </div>
            <h2 className="text-[30px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] tracking-[-0.02em] text-[#F2F0EB]">
              Four interlocking{' '}
              <span className="serif-accent text-[#10B981]">pillars</span> built as one
              revenue system.
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#9AA59F] max-w-[460px]">
              Most agencies sell disconnected websites, ads, or SEO reports. Kairos Elite
              engineers search visibility, paid acquisition, bespoke infrastructure, and
              automated WhatsApp follow-back as one connected stack.
            </p>
          </div>
        </motion.div>

        {/* Desktop Rounded Tabbed Layout */}
        <div className="hidden lg:block space-y-5">
          {/* Pill Tabs */}
          <div
            role="tablist"
            aria-label="Capability Pillars"
            className="grid grid-cols-4 gap-2 rounded-2xl bg-[#0D1511] border border-white/10 p-2"
          >
            {CAPABILITY_PILLARS.map((pillar) => {
              const isActive = pillar.id === activeId
              return (
                <button
                  key={pillar.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`relative rounded-xl text-left px-5 py-4 transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#059669] text-white shadow-[0_8px_24px_-8px_rgba(5,150,105,0.6)]'
                      : 'text-[#9AA59F] hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold mb-1 ${
                      isActive ? 'text-emerald-100' : 'text-[#738079]'
                    }`}
                  >
                    Pillar {pillar.index}
                  </div>
                  <div className="text-[15.5px] font-bold">{pillar.shortTitle}</div>
                </button>
              )
            })}
          </div>

          {/* Rounded Split Content Card */}
          <div className="rounded-3xl surface-card p-8 xl:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                className="grid grid-cols-12 gap-10"
              >
                {/* Left Overview */}
                <div className="col-span-5 flex flex-col justify-between gap-8">
                  <div>
                    <span className="inline-flex rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-[11.5px] font-semibold text-[#10B981] mb-4">
                      Pillar {activePillar.index}
                    </span>
                    <h3 className="text-[28px] font-bold leading-[1.2] text-[#F2F0EB]">
                      {activePillar.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[1.7] text-[#9AA59F]">
                      {activePillar.summary}
                    </p>

                    {/* Connected Flow Pills */}
                    <div className="mt-7 pt-6 border-t border-white/10">
                      <div className="text-[12px] font-semibold text-[#B8C2BC] mb-3">
                        System Signal Flow
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {activePillar.architecture.nodes.map((node, idx) => (
                          <div key={node} className="flex items-center gap-2">
                            <span className="rounded-full border border-emerald-500/30 bg-[#0A1410] px-3 py-1.5 text-[11.5px] font-medium text-[#E6EAE7]">
                              {node}
                            </span>
                            {idx < activePillar.architecture.nodes.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="rounded-2xl bg-[#090F0C] border border-white/[0.08] p-4 space-y-2.5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-[#738079]">Integration</span>
                        <span className="font-semibold text-[#F2F0EB]">
                          {activePillar.architecture.coupling}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-[#738079]">Cadence</span>
                        <span className="font-semibold text-[#F2F0EB]">
                          {activePillar.architecture.cadence}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-[#738079]">Primary Output</span>
                        <span className="font-semibold text-[#10B981]">
                          {activePillar.architecture.output}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenAudit(activePillar.bottleneckPreset)}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#059669] px-5 py-3 text-[13px] font-bold text-white hover:bg-[#10B981] transition-colors cursor-pointer"
                    >
                      <span>Audit {activePillar.shortTitle}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>

                {/* Right Service Cards */}
                <div className="col-span-7 space-y-3">
                  {activePillar.services.map((service) => (
                    <div
                      key={service.name}
                      className="rounded-2xl bg-[#0A110E]/80 border border-white/[0.08] hover:border-emerald-500/35 p-5 transition-colors flex items-start gap-3.5"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-[16px] font-bold text-[#F2F0EB]">
                          {service.name}
                        </h4>
                        <p className="mt-1.5 text-[14px] leading-[1.65] text-[#9AA59F]">
                          {service.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Rounded Accordion */}
        <div className="lg:hidden space-y-3.5">
          {CAPABILITY_PILLARS.map((pillar) => {
            const isOpen = pillar.id === activeId
            return (
              <div
                key={pillar.id}
                className={`rounded-3xl surface-card overflow-hidden transition-colors ${
                  isOpen ? 'border-emerald-500/40' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? '' : pillar.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div>
                    <div className="text-[11.5px] font-semibold text-[#10B981] mb-1">
                      Pillar {pillar.index}
                    </div>
                    <div className="text-[19px] font-bold text-[#F2F0EB]">
                      {pillar.title}
                    </div>
                  </div>
                  <span className="w-9 h-9 rounded-full shrink-0 bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#F2F0EB]">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-white/[0.08]">
                        <p className="text-[14px] leading-[1.68] text-[#9AA59F] pt-4 mb-5">
                          {pillar.summary}
                        </p>

                        <div className="space-y-3">
                          {pillar.services.map((service) => (
                            <div
                              key={service.name}
                              className="rounded-2xl bg-[#090F0C] border border-white/[0.07] p-4"
                            >
                              <h4 className="text-[14.5px] font-bold text-[#F2F0EB]">
                                {service.name}
                              </h4>
                              <p className="mt-1 text-[13px] leading-[1.6] text-[#9AA59F]">
                                {service.detail}
                              </p>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenAudit(pillar.bottleneckPreset)}
                          className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] px-5 py-3 text-[13px] font-bold text-white cursor-pointer"
                        >
                          <span>Audit {pillar.shortTitle}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
