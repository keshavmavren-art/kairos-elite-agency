export const CAPABILITY_PILLARS = [
  {
    id: 'automation',
    index: '01',
    title: 'AI & System Automation',
    shortTitle: 'AI & Automation',
    code: 'SYS / PILLAR_01',
    summary:
      'Replace fragmented spreadsheets, missed calls, and manual front-desk chasing with deterministic pipelines running 24/7 via the official WhatsApp Business API and Mavren Autobot.',
    services: [
      {
        name: 'WhatsApp Management & API',
        detail:
          'Verified WABA setup, multi-step conversational qualification, rich media brochure dispatch, and instant team handover rules.',
      },
      {
        name: 'Automated Follow-Back Engines',
        detail:
          'Scheduled Day 1, Day 3, Day 7, and Day 21 contextual nudges for cold quotes, unbooked consultations, and silent inquiries.',
      },
      {
        name: 'CRM Pipeline Sync',
        detail:
          'Bi-directional webhook synchronization mapping every ad click, chat reply, budget band, and booking directly to deal stages.',
      },
      {
        name: 'Internal Company System Automation',
        detail:
          'Site-visit dispatching, vendor alerts, technician task assignment, and automated morning briefing logs for leadership.',
      },
      {
        name: 'Automated Invoicing & Review Funnels',
        detail:
          'GST-ready quote and invoice triggers paired with post-service Google review collection workflows.',
      },
    ],
    architecture: {
      coupling: 'WABA v21 + Webhook Bus',
      cadence: '24/7 Autonomous Dispatch',
      output: 'Qualified, Booked Pipeline',
      nodes: ['Lead Trigger', 'Mavren Parser', 'CRM Sync', 'Follow-Back Loop'],
    },
    bottleneckPreset: 'WhatsApp Follow-ups',
  },
  {
    id: 'visibility',
    index: '02',
    title: 'Search & AI Visibility',
    shortTitle: 'Search & GEO/AEO',
    code: 'VIS / PILLAR_02',
    summary:
      'Capture high-intent local buyers both inside Google Map Packs and inside generative AI answers across ChatGPT, Gemini, and Perplexity—built on structured authority rather than thin blog spam.',
    services: [
      {
        name: 'Google Business Profile (GMB/GBP) Dominance',
        detail:
          'Category architecture, geo-tagged proof feeds, Q&A seeding, review-velocity routing, and service-area authority expansion.',
      },
      {
        name: 'Local & Programmatic SEO',
        detail:
          'Hundreds of clean, fast, sector-targeted landing pages engineered for Gurugram sectors, Dwarka Expressway, and NCR micro-markets.',
      },
      {
        name: 'GEO (Generative Engine Optimization)',
        detail:
          'Entity structuring, citation-grade schema, and corroborative authority built so ChatGPT, Gemini, and Perplexity recommend your brand.',
      },
      {
        name: 'AEO (Answer Engine Optimization)',
        detail:
          'Direct-answer content blocks, clinical/technical FAQ graphs, and crisp JSON-LD markup built for zero-click and voice-search capture.',
      },
    ],
    architecture: {
      coupling: 'JSON-LD Graph + Sector Matrix',
      cadence: 'Compound Organic Indexing',
      output: 'Map Pack + AI Citations',
      nodes: ['Entity Schema', 'Sector Pages', 'GBP Signals', 'LLM Retrieval'],
    },
    bottleneckPreset: 'GMB & SEO',
  },
  {
    id: 'acquisition',
    index: '03',
    title: 'Paid Acquisition',
    shortTitle: 'Paid Acquisition',
    code: 'ACQ / PILLAR_03',
    summary:
      'Precision media buying built around real booked visits and revenue qualification—not vanity clicks. Every campaign plugs directly into Mavren Autobot so paid leads never sit unanswered.',
    services: [
      {
        name: 'High-Intent Meta Ads (Facebook & Instagram)',
        detail:
          'Pin-code and affluence-filtered acquisition campaigns across Gurugram and Delhi NCR engineered for high-ticket inquiries.',
      },
      {
        name: 'WhatsApp-Click Funnels',
        detail:
          'Click-to-WhatsApp ads that drop buyers straight into a live automated qualification flow—cutting form friction and dead numbers.',
      },
      {
        name: 'Google Search Ads',
        detail:
          'Exact-match commercial intent capture for urgent buyers searching right when they are ready to compare and book.',
      },
      {
        name: 'Retargeting Sequences',
        detail:
          'Multi-angle proof, walkthrough, and objection-handling creative routed specifically to site visitors and unbooked leads.',
      },
    ],
    architecture: {
      coupling: 'Meta CAPI + Google Offline Sync',
      cadence: 'Daily Creative & Bid Pruning',
      output: 'Verified High-Ticket Leads',
      nodes: ['Ad Creative', 'CTWA Entry', 'Mavren Filter', 'CAPI Signal'],
    },
    bottleneckPreset: 'Lead Gen',
  },
  {
    id: 'infrastructure',
    index: '04',
    title: 'Digital Infrastructure',
    shortTitle: 'Web & 3D Systems',
    code: 'INF / PILLAR_04',
    summary:
      'Bespoke web engineering and visual direction that signal category leadership immediately. Zero drag-and-drop page builders, zero bloated WordPress themes, zero generic templates.',
    services: [
      {
        name: 'Custom React / Three.js Websites',
        detail:
          'Architectural frontend systems built for sub-second loading, editorial craft, clean technical SEO, and direct conversion.',
      },
      {
        name: '3D Interactive Product Diagnostics',
        detail:
          'Real-time WebGL visualizers and guided diagnostic flows (like interactive scalp or layout mapping) that turn browsers into booked consultations.',
      },
      {
        name: 'Commercial Ad Direction',
        detail:
          'Sharp visual scripting, studio shot direction, and editorial creative systems aligned with high-trust luxury positioning.',
      },
    ],
    architecture: {
      coupling: 'React 19 + Vite + WebGL',
      cadence: 'Edge-Delivered Static Build',
      output: 'Flagship Brand Authority',
      nodes: ['Brand System', '3D Diagnostic', 'Speed & Schema', 'Lead Routing'],
    },
    bottleneckPreset: 'Full System Automation',
  },
]
