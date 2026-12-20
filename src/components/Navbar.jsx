import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BrandLogo } from './BrandLogo'
import { BRAND_ICONS } from './BrandLogos'
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig'
import { ARCHITECTURAL_EASE } from '../utils/motion'

export function Navbar({ onOpenAudit }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080C0A]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.7)]'
          : 'bg-[#080C0A]/65 backdrop-blur-md border-b border-white/[0.06]'
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 h-[74px] flex items-center justify-between gap-6">
        <a
          href="#top"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
          aria-label="Kairos Elite Digital Agency home"
        >
          <BrandLogo />
        </a>

        {/* Desktop navigation inside subtle pill rail */}
        <nav
          className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.08] px-2 py-1.5"
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-[13px] font-medium text-[#B8C2BC] hover:text-white hover:bg-white/[0.07] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop right action */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={SITE_CONFIG.whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-[12px] font-medium text-[#D5D2CA] hover:border-emerald-500/50 hover:text-white transition-colors"
            title="Direct WhatsApp"
          >
            {BRAND_ICONS.whatsapp.render('w-3.5 h-3.5')}
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenAudit('')}
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#059669] border border-emerald-400/30 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#10B981] transition-colors duration-200 cursor-pointer shadow-[0_6px_20px_-6px_rgba(5,150,105,0.65)]"
          >
            <span>Book System Audit</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-[#F2F0EB] hover:border-emerald-500 transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
            className="md:hidden bg-[#0A110E] border-b border-white/10 px-5 pt-3 pb-7"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-[#F2F0EB] hover:bg-white/[0.06] hover:text-[#10B981] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenAudit('')
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] px-5 py-3.5 text-[14px] font-bold text-white cursor-pointer"
              >
                <span>Book System Audit</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={SITE_CONFIG.whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-[13px] font-medium text-[#F2F0EB]"
              >
                {BRAND_ICONS.whatsapp.render('w-4 h-4')}
                <span>WhatsApp &middot; {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
