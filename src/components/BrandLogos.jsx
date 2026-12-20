import {
  siAnthropic,
  siClaude,
  siGoogle,
  siGoogleads,
  siGoogleanalytics,
  siGooglecloud,
  siGooglegemini,
  siGooglemaps,
  siGooglesearchconsole,
  siMeta,
  siPerplexity,
  siRazorpay,
  siReact,
  siStripe,
  siThreedotjs,
  siVite,
  siWhatsapp,
} from 'simple-icons'

function SimpleIconSvg({ icon, className = 'w-5 h-5', color = 'currentColor' }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill={color}
      aria-label={icon.title}
    >
      <path d={icon.path} />
    </svg>
  )
}

export function MicrosoftMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Microsoft"
    >
      <rect x="2" y="2" width="9.3" height="9.3" fill="#F25022" />
      <rect x="12.7" y="2" width="9.3" height="9.3" fill="#7FBA00" />
      <rect x="2" y="12.7" width="9.3" height="9.3" fill="#00A4EF" />
      <rect x="12.7" y="12.7" width="9.3" height="9.3" fill="#FFB900" />
    </svg>
  )
}

export function OpenAIMark({ className = 'w-5 h-5', color = 'currentColor' }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="OpenAI ChatGPT"
    >
      <path d="M12 2.75l4.4 2.54v5.08L12 12.91 7.6 10.37V5.29L12 2.75z" />
      <path d="M16.4 5.29l4.4 2.54v5.08L16.4 15.45 12 12.91" />
      <path d="M20.8 12.91l-2.2 3.81-4.4 2.54-4.4-2.54v-5.08" />
      <path d="M14.2 19.26L9.8 21.8l-4.4-2.54v-5.08l4.4-2.54" />
      <path d="M5.4 14.18L1 11.64l2.2-3.81 4.4-2.54 4.4 2.54" />
      <path d="M7.6 10.37L3.2 7.83" />
    </svg>
  )
}

export const BRAND_ICONS = {
  claude: {
    name: 'Claude',
    subtitle: 'Anthropic AI',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siClaude} className={cls} color="#D97757" />,
  },
  anthropic: {
    name: 'Anthropic',
    subtitle: 'Foundation Models',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siAnthropic} className={cls} color="#F2F0EB" />,
  },
  chatgpt: {
    name: 'ChatGPT',
    subtitle: 'OpenAI Search & GEO',
    render: (cls = 'w-5 h-5') => <OpenAIMark className={cls} color="#F2F0EB" />,
  },
  gemini: {
    name: 'Gemini',
    subtitle: 'Google AI Overview',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siGooglegemini} className={cls} color="#8AB4F8" />,
  },
  perplexity: {
    name: 'Perplexity',
    subtitle: 'Answer Engine (AEO)',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siPerplexity} className={cls} color="#20B8CD" />,
  },
  google: {
    name: 'Google',
    subtitle: 'Search & Workspace',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siGoogle} className={cls} color="#FFFFFF" />,
  },
  googleAds: {
    name: 'Google Ads',
    subtitle: 'Search Campaigns',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siGoogleads} className={cls} color="#4285F4" />,
  },
  googleMaps: {
    name: 'Google Business',
    subtitle: 'Maps & Local SEO',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siGooglemaps} className={cls} color="#34A853" />,
  },
  googleAnalytics: {
    name: 'Google Analytics',
    subtitle: 'GA4 Attribution',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siGoogleanalytics} className={cls} color="#F9AB00" />,
  },
  searchConsole: {
    name: 'Search Console',
    subtitle: 'Indexing & Queries',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siGooglesearchconsole} className={cls} color="#458CF5" />,
  },
  googleCloud: {
    name: 'Google Cloud',
    subtitle: 'Hosting & APIs',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siGooglecloud} className={cls} color="#4285F4" />,
  },
  microsoft: {
    name: 'Microsoft',
    subtitle: '365, Azure & Ads',
    render: (cls = 'w-5 h-5') => <MicrosoftMark className={cls} />,
  },
  meta: {
    name: 'Meta',
    subtitle: 'Facebook & Instagram',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siMeta} className={cls} color="#0081FB" />,
  },
  whatsapp: {
    name: 'WhatsApp',
    subtitle: 'Business API',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siWhatsapp} className={cls} color="#25D366" />,
  },
  react: {
    name: 'React',
    subtitle: 'Custom Frontends',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siReact} className={cls} color="#61DAFB" />,
  },
  threejs: {
    name: 'Three.js',
    subtitle: '3D Diagnostics',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siThreedotjs} className={cls} color="#F2F0EB" />,
  },
  vite: {
    name: 'Vite',
    subtitle: 'Edge Build Stack',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siVite} className={cls} color="#A78BFA" />,
  },
  razorpay: {
    name: 'Razorpay',
    subtitle: 'INR Billing Links',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siRazorpay} className={cls} color="#3395FF" />,
  },
  stripe: {
    name: 'Stripe',
    subtitle: 'Global Payments',
    render: (cls = 'w-5 h-5') => <SimpleIconSvg icon={siStripe} className={cls} color="#8B85FF" />,
  },
}
