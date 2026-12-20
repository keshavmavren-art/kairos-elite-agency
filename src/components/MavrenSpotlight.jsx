import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  CheckCheck,
  Clock3,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
} from 'lucide-react'
import { MAVREN_INDUSTRIES } from '../data/mavrenData'
import { BRAND_ICONS } from './BrandLogos'
import { ARCHITECTURAL_EASE, REVEAL_VIEWPORT, fadeUpVariant } from '../utils/motion'

const ENGINE_PILLARS = [
  {
    title: '24/7 WhatsApp Desk',
    text: 'Captures after-hours, Meta Ad, and Google Maps inquiries instantly with your brand tone.',
  },
  {
    title: 'Automated Follow-Backs',
    text: 'Sends Day 2, Day 5, and Day 12 follow-ups on silent quotes and unbooked consultations.',
  },
  {
    title: 'Intent & Budget Gates',
    text: 'Qualifies property type, location, timeline, and budget before escalating to senior staff.',
  },
  {
    title: 'CRM & Calendar Sync',
    text: 'Keeps deal stages, confirmed visits, and leadership alerts updated without manual work.',
  },
]

export function MavrenSpotlight({ onOpenAudit }) {
  const [industryId, setIndustryId] = useState(MAVREN_INDUSTRIES[0].id)
  const [visibleCount, setVisibleCount] = useState(1)
  const [autoPlay, setAutoPlay] = useState(true)
  const threadEndRef = useRef(null)

  const industry =
    MAVREN_INDUSTRIES.find((item) => item.id === industryId) || MAVREN_INDUSTRIES[0]
  const totalSteps = industry.steps.length
  const isComplete = visibleCount >= totalSteps
  const visibleSteps = industry.steps.slice(0, visibleCount)
  const latestStep = visibleSteps[visibleSteps.length - 1] || industry.steps[0]

  useEffect(() => {
    setVisibleCount(1)
    setAutoPlay(true)
  }, [industryId])

  useEffect(() => {
    if (!autoPlay || isComplete) return
    const delay = latestStep.sender === 'system' ? 1700 : 2100
    const timer = setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + 1, totalSteps))
    }, delay)
    return () => clearTimeout(timer)
  }, [autoPlay, isComplete, visibleCount, totalSteps, latestStep.sender])

  useEffect(() => {
    if (threadEndRef.current) {
      threadEndRef.current.scrollTop = threadEndRef.current.scrollHeight
    }
  }, [visibleCount, industryId])

  return (
    <section
      id="mavren-autobot"
      className="py-24 sm:py-28 bg-[#0A130F] border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Intro */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12"
        >
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[12px] font-semibold text-[#10B981] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Proprietary Automation Engine</span>
            </div>

            <h2 className="text-[32px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.1] tracking-[-0.02em] text-[#F2F0EB]">
              Meet <span className="serif-accent text-[#10B981]">Mavren Autobot.</span>
            </h2>

            <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#9AA59F] max-w-[560px]">
              High-ticket leads drop off in the gap between clicking an ad and getting a
              helpful reply. Mavren Autobot replaces inconsistent manual follow-ups—handling
              WhatsApp chats 24/7, sending quotes, reviving cold leads automatically, and
              keeping pipelines moving without bottlenecks.
            </p>

            {/* Quick platform badge strip */}
            <div className="mt-6 flex flex-wrap gap-2">
              {['whatsapp', 'meta', 'claude', 'chatgpt', 'google'].map((key) => (
                <span
                  key={key}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/10 px-3 py-1.5 text-[11.5px] font-medium text-[#D5D2CA]"
                >
                  {BRAND_ICONS[key].render('w-3.5 h-3.5')}
                  <span>{BRAND_ICONS[key].name}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ENGINE_PILLARS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl surface-card p-5"
              >
                <div className="text-[15px] font-bold text-[#F2F0EB]">{item.title}</div>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#9AA59F]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Industry Simulator Controls */}
        <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="text-[15px] font-bold text-[#F2F0EB]">
              Interactive Workflow Simulator
            </div>
            <p className="text-[13.5px] text-[#9AA59F] mt-0.5">
              Choose an industry to preview how Mavren Autobot qualifies, follows back, and books customers.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Mavren Autobot Industry Simulator"
            className="inline-flex flex-wrap gap-1.5 rounded-full bg-[#070B09] border border-white/12 p-1.5"
          >
            {MAVREN_INDUSTRIES.map((tab) => {
              const isSelected = tab.id === industryId
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setIndustryId(tab.id)}
                  className={`rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors cursor-pointer ${
                    isSelected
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

        {/* Rounded Simulator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: WhatsApp Thread */}
          <div className="lg:col-span-7 rounded-3xl surface-card overflow-hidden flex flex-col">
            <div className="px-5 py-4 border-b border-white/[0.08] bg-[#0D1612] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5 text-[#10B981]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[14.5px] font-bold text-[#F2F0EB] truncate">
                    {industry.contactName}
                  </div>
                  <div className="text-[12px] text-[#9AA59F] truncate">
                    {industry.contactMeta}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (isComplete) {
                      setVisibleCount(1)
                      setAutoPlay(true)
                    } else {
                      setAutoPlay((prev) => !prev)
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/12 px-3 py-1.5 text-[11.5px] font-semibold text-[#F2F0EB] hover:border-emerald-500/50 transition-colors cursor-pointer"
                >
                  {isComplete ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" /> Replay
                    </>
                  ) : autoPlay ? (
                    <>
                      <Pause className="w-3.5 h-3.5" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Play
                    </>
                  )}
                </button>

                {!isComplete && (
                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false)
                      setVisibleCount((prev) => Math.min(prev + 1, totalSteps))
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] border border-white/12 px-3 py-1.5 text-[11.5px] font-semibold text-[#D5D2CA] hover:text-white transition-colors cursor-pointer"
                    aria-label="Advance next simulation step"
                  >
                    <SkipForward className="w-3.5 h-3.5" /> Next
                  </button>
                )}
              </div>
            </div>

            <div
              ref={threadEndRef}
              className="p-5 space-y-3.5 h-[400px] overflow-y-auto bg-[#090F0C]"
            >
              <AnimatePresence initial={false}>
                {visibleSteps.map((step, index) => {
                  if (step.sender === 'system') {
                    return (
                      <motion.div
                        key={`${industry.id}-sys-${index}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                        className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 flex items-center gap-2.5"
                      >
                        <Clock3 className="w-4 h-4 text-[#10B981] shrink-0" />
                        <span className="text-[12px] font-semibold text-[#A7F3D0]">
                          {step.text}
                        </span>
                      </motion.div>
                    )
                  }

                  const isMavren = step.sender === 'mavren'
                  return (
                    <motion.div
                      key={`${industry.id}-msg-${index}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                      className={`flex ${isMavren ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 ${
                          isMavren
                            ? 'rounded-tr-sm bg-[#0E2B20] border border-emerald-500/35 text-[#F2F0EB]'
                            : 'rounded-tl-sm bg-[#161D19] border border-white/10 text-[#E5E3DD]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 mb-1">
                          <span
                            className={`text-[11px] font-bold ${
                              isMavren ? 'text-[#34D399]' : 'text-[#9AA59F]'
                            }`}
                          >
                            {isMavren ? 'Mavren Autobot' : industry.contactName}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10.5px] text-[#738079] tabular-nums">
                            {step.time}
                            {isMavren && <CheckCheck className="w-3.5 h-3.5 text-[#10B981]" />}
                          </span>
                        </div>
                        <p className="text-[13.5px] leading-[1.58]">{step.text}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>

              {!isComplete && autoPlay && (
                <div className="flex items-center gap-2 pt-1 text-[12px] text-[#738079]">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span>Typing next automated step...</span>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-white/[0.08] bg-[#0D1612] flex items-center justify-between gap-3">
              <span className="text-[12px] text-[#9AA59F] tabular-nums">
                Step {visibleCount} of {totalSteps}
              </span>
              {!isComplete && (
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay(false)
                    setVisibleCount(totalSteps)
                  }}
                  className="text-[12px] font-bold text-[#10B981] hover:text-white transition-colors cursor-pointer"
                >
                  Skip to Booked State
                </button>
              )}
            </div>
          </div>

          {/* Right: CRM Inspector Card */}
          <div className="lg:col-span-5 rounded-3xl surface-card p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <div>
                  <div className="text-[11.5px] font-semibold text-[#738079]">
                    Live CRM Pipeline Status
                  </div>
                  <div className="mt-0.5 text-[15px] font-bold text-[#F2F0EB]">
                    {industry.pipelineTitle}
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 text-[11px] font-bold text-[#10B981]">
                  Synced
                </span>
              </div>

              <div className="mt-5 space-y-2">
                {industry.steps.map((step, idx) => {
                  const reached = idx < visibleCount
                  const isCurrent = idx === visibleCount - 1
                  return (
                    <div
                      key={`${industry.id}-stage-${idx}`}
                      className={`rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 border transition-colors ${
                        isCurrent
                          ? 'border-emerald-500/60 bg-emerald-500/15'
                          : reached
                          ? 'border-white/[0.08] bg-white/[0.03]'
                          : 'border-white/[0.04] opacity-40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            isCurrent
                              ? 'bg-[#10B981]'
                              : reached
                              ? 'bg-[#059669]'
                              : 'bg-white/25'
                          }`}
                        />
                        <span
                          className={`text-[12.5px] font-semibold capitalize truncate ${
                            isCurrent ? 'text-white' : 'text-[#D5D2CA]'
                          }`}
                        >
                          {step.crmStage.replaceAll('_', ' ').toLowerCase()}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#738079] tabular-nums shrink-0">
                        {step.time}
                      </span>
                    </div>
                  )
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.08]">
                <div className="text-[11.5px] font-semibold text-[#738079]">
                  Latest Action
                </div>
                <p className="mt-1 text-[13.5px] font-medium text-[#F2F0EB]">
                  {latestStep.crmNote}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {latestStep.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#090F0C] border border-white/10 px-3 py-1 text-[11.5px] font-medium text-[#34D399]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-4">
              <div className="grid grid-cols-3 gap-2.5">
                {industry.outcomes.map((out) => (
                  <div
                    key={out.label}
                    className="rounded-xl bg-[#090F0C] border border-white/[0.07] p-2.5"
                  >
                    <div className="text-[10.5px] text-[#738079]">{out.label}</div>
                    <div className="mt-0.5 text-[12px] font-bold text-[#F2F0EB]">
                      {out.value}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenAudit('WhatsApp Follow-ups')}
                className="w-full group inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] px-5 py-3.5 text-[13.5px] font-bold text-white hover:bg-[#10B981] transition-colors cursor-pointer"
              >
                <span>Deploy Mavren For My Business</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
