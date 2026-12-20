import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Pause, Play, RotateCcw } from 'lucide-react'
import { HERO_TELEMETRY_STEPS } from '../data/mavrenData'
import { ARCHITECTURAL_EASE } from '../utils/motion'

export function SystemTerminal() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_TELEMETRY_STEPS.length)
    }, 3400)
    return () => clearInterval(timer)
  }, [playing])

  const current = HERO_TELEMETRY_STEPS[activeIndex]

  return (
    <div className="rounded-3xl surface-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.08] bg-[#0B120E]/90">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0" />
          <span className="text-[13px] font-bold text-[#F2F0EB] truncate">
            Mavren Autobot &middot; Live Workflow
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline-flex rounded-full bg-emerald-500/15 text-[#10B981] px-2.5 py-0.5 text-[11px] font-semibold">
            {playing ? 'Auto-playing' : 'Paused'}
          </span>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-white/[0.06] border border-white/10 text-[#D5D2CA] hover:text-white hover:border-emerald-500/50 transition-colors cursor-pointer"
            aria-label={playing ? 'Pause live workflow' : 'Play live workflow'}
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveIndex(0)
              setPlaying(true)
            }}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-white/[0.06] border border-white/10 text-[#D5D2CA] hover:text-white hover:border-emerald-500/50 transition-colors cursor-pointer"
            aria-label="Replay workflow"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive 5-Step Pills */}
      <div className="p-3.5 border-b border-white/[0.08] flex flex-wrap gap-1.5 bg-[#090F0C]">
        {HERO_TELEMETRY_STEPS.map((step, index) => {
          const isActive = index === activeIndex
          const isDone = index < activeIndex
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => {
                setActiveIndex(index)
                setPlaying(false)
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#059669] text-white'
                  : isDone
                  ? 'bg-emerald-500/15 text-[#10B981]'
                  : 'bg-white/[0.04] text-[#9AA59F] hover:text-white hover:bg-white/[0.08]'
              }`}
            >
              {isDone ? (
                <Check className="w-3 h-3" />
              ) : (
                <span className="tabular-nums opacity-80">{step.step}</span>
              )}
              <span>{step.shortLabel}</span>
            </button>
          )
        })}
      </div>

      {/* Active Event Detail */}
      <div className="p-5 min-h-[158px] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-[12px] font-bold text-[#10B981]">
                Step {current.step} &middot; {current.shortLabel}
              </span>
              <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] text-[#B8C2BC] tabular-nums">
                {current.timestamp}
              </span>
            </div>

            <p className="text-[13.5px] leading-[1.6] text-[#F2F0EB]">
              {current.message}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {Object.entries(current.payload).map(([k, v]) => (
                <span
                  key={k}
                  className="rounded-lg bg-white/[0.05] border border-white/[0.08] px-2.5 py-1 text-[11px] text-[#B8C2BC]"
                >
                  <strong className="text-[#738079] font-normal capitalize">
                    {k.replaceAll('_', ' ')}:
                  </strong>{' '}
                  <span className={k === 'status' ? 'text-[#10B981] font-semibold' : 'text-[#F2F0EB]'}>
                    {String(v)}
                  </span>
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Rounded progress bar */}
        <div className="mt-4 h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
          <motion.div
            key={`${activeIndex}-${playing}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: playing ? 1 : (activeIndex + 1) / HERO_TELEMETRY_STEPS.length }}
            transition={{ duration: playing ? 3.4 : 0.3, ease: 'linear' }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full rounded-full bg-[#10B981]"
          />
        </div>
      </div>
    </div>
  )
}
