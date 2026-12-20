import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { PROCESS_STAGES } from '../data/processData'
import { ARCHITECTURAL_EASE, REVEAL_VIEWPORT, fadeUpVariant } from '../utils/motion'

export function ProcessSection({ onOpenAudit }) {
  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const activeStage = PROCESS_STAGES[activeStageIndex]

  return (
    <section
      id="process"
      className="py-24 sm:py-28 bg-[#0B120E]/65 border-b border-white/[0.08]"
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
              How Things Work
            </div>
            <h2 className="text-[30px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.12] tracking-[-0.02em] text-[#F2F0EB]">
              From <span className="serif-accent text-[#10B981]">audit</span> to
              autonomous revenue in four stages.
            </h2>
          </div>

          <div className="lg:col-span-5 flex items-end">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#9AA59F] max-w-[460px]">
              A straightforward four-stage rollout built for founders and clinic directors
              who want working systems—not bloated presentations.
            </p>
          </div>
        </motion.div>

        {/* Desktop Interactive Rounded Stepper */}
        <div className="hidden lg:block space-y-5">
          <div className="grid grid-cols-4 gap-4">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIndex
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStageIndex(idx)}
                  className={`rounded-3xl text-left p-6 border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#059669] border-emerald-400/50 text-white shadow-[0_14px_34px_-12px_rgba(5,150,105,0.65)]'
                      : 'surface-card-soft text-[#9AA59F] hover:text-white hover:border-emerald-500/35'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-[15px] font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white/[0.06] text-[#10B981]'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span
                      className={`text-[11.5px] font-medium ${
                        isActive ? 'text-emerald-100' : 'text-[#738079]'
                      }`}
                    >
                      {stage.duration}
                    </span>
                  </div>
                  <div
                    className={`text-[16px] font-bold leading-[1.35] ${
                      isActive ? 'text-white' : 'text-[#F2F0EB]'
                    }`}
                  >
                    {stage.title}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="rounded-3xl surface-card p-8 xl:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                className="grid grid-cols-12 gap-10 items-center"
              >
                <div className="col-span-6">
                  <span className="inline-flex rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-[11.5px] font-bold text-[#10B981] mb-4">
                    Stage {activeStage.number} &middot; {activeStage.duration}
                  </span>
                  <h3 className="text-[28px] font-bold text-[#F2F0EB]">
                    {activeStage.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#9AA59F]">
                    {activeStage.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenAudit('Full System Automation')}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#059669] px-5 py-3 text-[13px] font-bold text-white hover:bg-[#10B981] transition-colors cursor-pointer"
                  >
                    <span>Start With Stage 01 Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="col-span-6 space-y-5">
                  <div className="rounded-2xl bg-[#090F0C] border border-white/[0.08] p-5">
                    <div className="text-[12px] font-bold text-[#D5D2CA] mb-3">
                      Core Deliverables
                    </div>
                    <ul className="space-y-2.5">
                      {activeStage.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] text-[#E5E3DD]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4">
                      <div className="text-[11px] font-semibold text-[#738079]">
                        Client Input
                      </div>
                      <div className="mt-1 text-[13px] text-[#D5D2CA]">
                        {activeStage.clientInput}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-4">
                      <div className="text-[11px] font-semibold text-[#10B981]">
                        Stage Output
                      </div>
                      <div className="mt-1 text-[13.5px] font-bold text-white">
                        {activeStage.output}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Tablet Rounded Cards */}
        <div className="lg:hidden space-y-4">
          {PROCESS_STAGES.map((stage) => (
            <div key={stage.number} className="rounded-3xl surface-card p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="rounded-full bg-emerald-500/15 text-[#10B981] px-3 py-1 text-[11.5px] font-bold">
                  Stage {stage.number}
                </span>
                <span className="text-[12px] text-[#738079]">{stage.duration}</span>
              </div>
              <h3 className="text-[20px] font-bold text-[#F2F0EB]">{stage.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#9AA59F]">
                {stage.summary}
              </p>
              <ul className="mt-4 space-y-2">
                {stage.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[13px] text-[#D5D2CA]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
