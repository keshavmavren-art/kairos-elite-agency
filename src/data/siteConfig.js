export const SITE_CONFIG = {
  brandName: 'KAIROS ELITE',
  fullName: 'Kairos Elite Digital Agency',
  tagline: 'Autonomous Growth Systems & Engineering',
  region: 'GURUGRAM / DELHI NCR',
  locationShort: 'Gurugram, Haryana, India',
  address: 'Laxman Vihar, Sector 3A, Gurugram, Haryana, India',
  phoneDisplay: '+91 7042401365',
  phoneHref: 'tel:+917042401365',
  whatsappNumber: '917042401365',
  whatsappDirectUrl:
    'https://wa.me/917042401365?text=Hi%20Keshav%2C%20I%20want%20to%20book%20a%20System%20Audit%20for%20my%20business%20with%20Kairos%20Elite.',
  email: 'keshav.kairoselite@gmail.com',
  emailHref: 'mailto:keshav.kairoselite@gmail.com',
  copyright: '© 2026 Kairos Elite Digital Agency. All rights reserved.',
}

export const NAV_LINKS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Mavren Autobot', href: '#mavren-autobot' },
  { label: 'Deployments', href: '#deployments' },
  { label: 'The Process', href: '#process' },
]

export const BOTTLENECK_OPTIONS = [
  'Lead Gen',
  'WhatsApp Follow-ups',
  'GMB & SEO',
  'Full System Automation',
]

export function buildAuditWhatsAppUrl({ name, business, link, bottleneck }) {
  const cleanName = (name || '').trim()
  const cleanBusiness = (business || '').trim()
  const cleanLink = (link || '').trim() || 'Not provided'
  const cleanBottleneck = (bottleneck || '').trim() || 'Full System Automation'

  const lines = [
    'Hi Keshav, I want to book a System Audit for my business with Kairos Elite.',
    '',
    `Name: ${cleanName}`,
    `Business: ${cleanBusiness}`,
    `Website / GBP: ${cleanLink}`,
    `Primary Bottleneck: ${cleanBottleneck}`,
  ]

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n'),
  )}`
}

export const MARQUEE_ITEMS = [
  'WHATSAPP API AUTOMATION',
  'MAVREN AUTOBOT ENGINE',
  'GEO — CHATGPT / GEMINI / PERPLEXITY',
  'ANSWER ENGINE OPTIMIZATION',
  'PROGRAMMATIC LOCAL SEO',
  'HIGH-INTENT META ADS',
  'CUSTOM REACT / THREE.JS INFRASTRUCTURE',
  'AUTOMATED FOLLOW-BACK ENGINES',
  'GMB / GBP DOMINANCE',
  'CRM PIPELINE ARCHITECTURE',
]
