import { BrandLogo } from './BrandLogo'
import { BRAND_ICONS } from './BrandLogos'
import { NAV_LINKS, SITE_CONFIG } from '../data/siteConfig'

export function Footer() {
  return (
    <footer className="bg-[#080C0A] pt-16 pb-10">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" aria-label="Back to top">
              <BrandLogo showSub />
            </a>
            <p className="mt-4 text-[14px] leading-[1.68] text-[#9AA59F] max-w-[380px]">
              {SITE_CONFIG.fullName} &bull; {SITE_CONFIG.locationShort}. Custom websites,
              Google &amp; Microsoft business services, AI search visibility, and WhatsApp
              automation powered by Mavren Autobot.
            </p>
            <p className="mt-3 text-[12.5px] text-[#738079]">{SITE_CONFIG.address}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {['claude', 'chatgpt', 'gemini', 'google', 'microsoft', 'meta', 'whatsapp'].map((key) => (
                <span
                  key={key}
                  title={BRAND_ICONS[key].name}
                  className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 inline-flex items-center justify-center"
                >
                  {BRAND_ICONS[key].render('w-3.5 h-3.5')}
                </span>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <div className="text-[13px] font-bold text-[#F2F0EB] mb-4">Navigation</div>
            <ul className="space-y-2.5 text-[14px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#9AA59F] hover:text-[#10B981] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#invoicing"
                  className="text-[#9AA59F] hover:text-[#10B981] transition-colors"
                >
                  Services &amp; Invoicing
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-[#9AA59F] hover:text-[#10B981] transition-colors"
                >
                  Book System Audit
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <div className="text-[13px] font-bold text-[#F2F0EB] mb-4">
              Direct Contact
            </div>
            <ul className="space-y-3 text-[14px]">
              <li>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-semibold text-[#F2F0EB] hover:text-[#10B981] transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="text-[#D5D2CA] hover:text-[#10B981] transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-500/35 px-4 py-2 text-[12.5px] font-bold text-[#10B981] hover:bg-[#059669] hover:text-white transition-colors"
                >
                  {BRAND_ICONS.whatsapp.render('w-4 h-4')}
                  <span>Chat On WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#738079]">
          <span>{SITE_CONFIG.copyright}</span>
          <span>
            {SITE_CONFIG.fullName} &bull; {SITE_CONFIG.locationShort}
          </span>
        </div>
      </div>
    </footer>
  )
}
