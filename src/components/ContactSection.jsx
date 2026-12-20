import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { AuditForm } from './AuditForm'
import { SITE_CONFIG } from '../data/siteConfig'
import { REVEAL_VIEWPORT, fadeUpVariant } from '../utils/motion'

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 sm:py-28 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info & Boutique Lounge Photo */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-[12px] font-semibold text-[#10B981] mb-4">
                Book System Audit
              </div>

              <h2 className="text-[32px] sm:text-[44px] font-bold leading-[1.1] tracking-[-0.02em] text-[#F2F0EB]">
                Stop leaking leads to{' '}
                <span className="serif-accent text-[#10B981]">slow follow-ups.</span>
              </h2>

              <p className="mt-4 text-[15px] leading-[1.68] text-[#9AA59F]">
                Tell us where inquiries stall today. We will map the leak points across
                your search visibility, paid ads, and WhatsApp follow-back—and reply
                directly with a practical build plan.
              </p>
            </div>

            {/* Rounded studio lounge image */}
            <div className="rounded-3xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#0E1612]">
              <img
                src={`${import.meta.env.BASE_URL}images/agency-lounge.jpg`}
                alt="Kairos Elite Digital Agency client consultation lounge"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Rounded Contact Pills */}
            <div className="space-y-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="rounded-2xl surface-card-soft px-4 py-3.5 flex items-center justify-between gap-3 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#10B981]" />
                  </span>
                  <div>
                    <div className="text-[11px] text-[#738079]">Phone / WhatsApp</div>
                    <div className="text-[14.5px] font-bold text-[#F2F0EB] tabular-nums">
                      {SITE_CONFIG.phoneDisplay}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-[#D5D2CA]">
                  Call
                </span>
              </a>

              <a
                href={SITE_CONFIG.emailHref}
                className="rounded-2xl surface-card-soft px-4 py-3.5 flex items-center justify-between gap-3 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#10B981]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] text-[#738079]">Direct Email</div>
                    <div className="text-[14px] font-bold text-[#F2F0EB] truncate">
                      {SITE_CONFIG.email}
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-[#D5D2CA] shrink-0">
                  Mail
                </span>
              </a>

              <div className="rounded-2xl surface-card-soft px-4 py-3.5 flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-emerald-500/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#10B981]" />
                </span>
                <div>
                  <div className="text-[11px] text-[#738079]">Studio Location</div>
                  <div className="text-[13.5px] font-medium text-[#E5E3DD]">
                    {SITE_CONFIG.address}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={REVEAL_VIEWPORT}
            className="lg:col-span-7 rounded-3xl surface-card p-6 sm:p-9 lg:p-10"
          >
            <div className="pb-5 mb-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[12px] font-semibold text-[#10B981]">
                  System Audit Intake
                </div>
                <div className="mt-0.5 text-[22px] font-bold text-[#F2F0EB]">
                  Send your brief directly to WhatsApp
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/35 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#10B981]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                Accepting Builds
              </span>
            </div>

            <AuditForm idPrefix="contact-audit" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
