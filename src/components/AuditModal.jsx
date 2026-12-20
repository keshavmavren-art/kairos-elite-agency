import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { AuditForm } from './AuditForm'
import { SITE_CONFIG } from '../data/siteConfig'
import { ARCHITECTURAL_EASE } from '../utils/motion'

export function AuditModal({ isOpen, initialBottleneck, onClose }) {
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="audit-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[640px] rounded-3xl border border-white/15 bg-[#0C1410] overflow-hidden shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="px-6 sm:px-7 py-5 border-b border-white/10 bg-[#0A110E] flex items-center justify-between gap-4">
              <div>
                <div className="text-[12px] font-semibold text-[#10B981]">
                  System Audit Intake
                </div>
                <h3
                  id="audit-modal-title"
                  className="mt-0.5 text-[22px] sm:text-[24px] font-bold text-[#F2F0EB]"
                >
                  Book Your System Audit
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 inline-flex items-center justify-center text-[#F2F0EB] hover:border-emerald-500 hover:text-[#10B981] transition-colors cursor-pointer shrink-0"
                aria-label="Close audit modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-[14px] leading-[1.65] text-[#9AA59F] mb-5">
                Share your business details and primary bottleneck. Your brief opens
                directly with Keshav on WhatsApp (
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-[#F2F0EB] font-semibold hover:text-[#10B981]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                ).
              </p>
              <AuditForm
                initialBottleneck={initialBottleneck}
                idPrefix="modal-audit"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
