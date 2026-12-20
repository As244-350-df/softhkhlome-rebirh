/**
 * Centralized Partners & Recommended Solutions registry for Softkhlome.
 * Pure ES module safe for browser, SSR (entry-server.jsx), Vite config, and Express.
 *
 * IMPORTANT:
 * - Never invent affiliate referral URLs, partner IDs, or unverified claims.
 * - Supply live affiliate URLs via environment variables (PROMISED_REFERRAL_URL,
 *   PRIMUS_REFERRAL_URL) or directly on the partner record's `referralUrl` field
 *   once confirmed by the partner.
 * - Only set `logoApproved: true` after official brand asset permission is confirmed.
 * - Only set `publicationStatus: 'published'` for confirmed public relationships.
 */

export const PARTNER_RELATIONSHIP_TYPES = Object.freeze({
  STRATEGIC: 'Strategic Partner',
  TECHNOLOGY: 'Technology Partner',
  AFFILIATE: 'Affiliate Partner',
  RECOMMENDED: 'Recommended Solution',
  SERVICE_PROVIDER: 'Service Provider'
})

export const PARTNER_CATEGORIES = Object.freeze([
  'Business Software',
  'Cloud & Hosting',
  'Productivity & Automation'
])

export const PARTNERS = Object.freeze([
  {
    id: 'promised',
    slug: 'promised',
    name: 'Promised',
    tagline: 'Get overdue invoices paid faster—without awkward follow-ups',
    category: 'Business Software',
    relationshipType: '',
    discloseReferral: true,
    relationshipStatus: 'active',
    publicationStatus: 'published',
    indexable: true,
    featured: true,
    displayOrder: 1,
    websiteUrl: 'https://promisedhq.com',
    // Official logo supplied by user
    logoApproved: true,
    logoLight: '/assets/partners/promised-light.svg',
    logoDark: '/assets/partners/promised-dark.svg',
    logoAlt: 'Promised official logo',
    monogram: 'Pr',
    accentColor: '#004CF6',
    // Affiliate tracking configuration (no invented referral URLs!)
    affiliateProgram: 'Friends of Promised',
    affiliatePlatform: 'Rewardful',
    referralUrl: 'https://promisedhq.com/?via=brian',
    referralEnvVar: 'PROMISED_REFERRAL_URL',
    partnerIdEnvVar: '',
    referralPendingMessage:
      'Our direct Friends of Promised referral link is being connected. Visit the official Promised website in the meantime to explore the product.',
    affiliateDisclosure:
      'Softkhlome may earn a commission when you subscribe through this referral link. This does not affect the price you pay.',
    ctaText: 'Explore Promised',
    referralCtaText: 'Try Promised',
    shortDescription:
      'Stop chasing late invoices in spreadsheets. Promised flags overdue accounts each morning, drafts follow-up reminders you approve before sending, and tracks every payment promise so nothing slips through the cracks.',
    fullDescription:
      'Promised is a focused B2B accounts receivable and promise-to-pay collections platform built for small service firms, wholesale distributors, and accounting advisors. Rather than automating impersonal bulk emails, it prepares a prioritized daily exception queue and drafts reminder messages for human review before sending. When a customer replies with a payment commitment, Promised logs the date in a dedicated promise ledger, pauses follow-ups until that date, and automatically flags the invoice again if payment does not arrive.',
    seoTitle: 'Promised – Invoicing & Receivable Tracking | Softkhlome',
    seoDescription:
      'Stop chasing late invoices. Explore Promised—accounts receivable tracking, approved payment reminders, and QuickBooks, Xero, and Stripe sync via Softkhlome.',
    productsAndServices: [
      {
        title: 'Morning Exception Queue',
        description:
          'Groups open and overdue invoices into a prioritized daily review list ordered by age and balance so finance teams focus on what matters first.'
      },
      {
        title: 'Human-in-the-Loop Reminder Drafting',
        description:
          'Drafts payment follow-up emails aligned to your business tone while requiring explicit team approval before any message is sent to a client.'
      },
      {
        title: 'Promise Tracking Ledger',
        description:
          'Records committed payment dates when customers reply, pauses reminders automatically, and re-surfaces overdue commitments if unpaid.'
      },
      {
        title: 'Reply Classification & Guardrails',
        description:
          'Categorizes incoming replies (promise to pay, dispute, question, hardship, or already paid) alongside custom rules for tone, frequency, and protected accounts.'
      },
      {
        title: 'One-Tap Invoice Payment Links',
        description:
          'Connects with Stripe so reminder emails can link customers directly to a balance payment page.'
      }
    ],
    integrations: ['QuickBooks Online', 'Xero', 'Stripe', 'CSV Import'],
    clientBenefits: [
      'A structured workflow for following up on overdue B2B invoices without losing client goodwill.',
      'Centralized visibility into who promised to pay, when they committed, and which balances need attention.',
      'Direct compatibility with common accounting tools including QuickBooks Online, Xero, Stripe, and CSV exports.',
      'Flat monthly pricing tiers based on open invoice volume rather than a percentage of collected balances.'
    ],
    useCases: [
      {
        title: 'Small B2B Service Firms & Agencies',
        description:
          'Keep recurring retainer and project invoices moving smoothly while preserving personal client relationships.'
      },
      {
        title: 'Wholesale Distributors & Suppliers',
        description:
          'Track credit-term invoices and follow up systematically on broken payment promises across busy trade accounts.'
      },
      {
        title: 'Bookkeepers & Fractional Finance Advisors',
        description:
          'Coordinate accounts receivable follow-up across multiple client workspaces from one organized daily queue.'
      }
    ],
    verifiedHighlights: [
      { label: 'Program', value: 'Friends of Promised' },
      { label: 'Platform', value: 'Rewardful' },
      { label: 'Pricing Model', value: 'Flat monthly tiers (Solo, Growth, Advisor)' },
      { label: 'Integrations', value: 'QuickBooks, Xero, Stripe, CSV' }
    ]
  },
  {
    id: 'primus',
    slug: 'primus',
    name: 'Primus Cloud Solutions',
    tagline: 'Reliable hosting, VPS, and AWS cloud expertise built to scale with you',
    category: 'Cloud & Hosting',
    relationshipType: PARTNER_RELATIONSHIP_TYPES.RECOMMENDED,
    relationshipStatus: 'active',
    publicationStatus: 'published',
    indexable: true,
    featured: true,
    displayOrder: 2,
    websiteUrl: 'https://primuswebhosting.com',
    // Official logo supplied by user
    logoApproved: true,
    logoLight: '/assets/aistudio/primus-web-hosting-logo_c2a0d578.png',
    logoDark: '/assets/aistudio/primus-web-hosting-logo_c2a0d578.png',
    logoBg: '#101216',
    ogImage: '/assets/aistudio/primus-web-hosting-logo_c2a0d578.png',
    logoAlt: 'Primus Web Hosting official logo',
    monogram: 'PC',
    accentColor: '#0039B8',
    // Referral configuration (no invented referral URLs or partner IDs!)
    affiliateProgram: 'Hosting Referral Arrangement',
    affiliatePlatform: 'Direct',
    referralUrl: 'https://primuswebhosting.com/purchase/aff.php?aff=8',
    referralEnvVar: 'PRIMUS_REFERRAL_URL',
    partnerIdEnvVar: 'PRIMUS_PARTNER_ID',
    referralPendingMessage:
      'Our direct Primus Web Hosting referral link is being connected. Visit the official Primus Web Hosting website in the meantime to explore available hosting and cloud services.',
    affiliateDisclosure:
      'Softkhlome may earn a referral fee when you sign up through this referral link. This does not affect the price you pay.',
    ctaText: 'Explore Primus',
    referralCtaText: 'Get Primus Hosting',
    shortDescription:
      'Launch fast and scale with confidence. Get web hosting, VPS servers, and domains through Primus Web Hosting—backed by hands-on AWS architecture, cloud migrations, DevOps, and security reviews from Primus Cloud Solutions.',
    fullDescription:
      'Primus Cloud Solutions Inc. is a cloud computing and IT infrastructure firm specializing in Amazon Web Services (AWS) architecture, cloud migrations, DevOps workflows, cost optimization, and security audits for small and mid-sized businesses. Through its hosting brand, Primus Web Hosting, the company provides shared web hosting, virtual private servers (VPS), and domain name registration. Founded and led by Dr. Primus Vekuh, Primus serves clients globally with direct technical oversight across cloud and hosting engagements.',
    seoTitle: 'Primus Web Hosting & Cloud Solutions | Softkhlome',
    seoDescription:
      'Launch fast with Primus Web Hosting & Cloud Solutions—web hosting, VPS servers, domains, AWS architecture, migrations, and security audits via Softkhlome.',
    productsAndServices: [
      {
        title: 'Web Hosting & Domain Registration',
        description:
          'Provides web hosting infrastructure and domain name registration through Primus Web Hosting for business websites and online projects.'
      },
      {
        title: 'Virtual Private Servers (VPS)',
        description:
          'Offers virtual private server environments suited for web applications, custom backends, and workloads needing dedicated resources.'
      },
      {
        title: 'AWS Architecture & Cloud Migrations',
        description:
          'Designs cloud infrastructure on Amazon Web Services and supports small and mid-sized teams migrating existing workloads to the cloud.'
      },
      {
        title: 'DevOps, Cost Optimization & Security Audits',
        description:
          'Reviews cloud environments to strengthen deployment workflows, control infrastructure spend, and address configuration security gaps.'
      }
    ],
    integrations: ['AWS Cloud', 'Web Hosting', 'VPS', 'Domain Registration'],
    clientBenefits: [
      'A clear option for web hosting, VPS environments, and domain registration alongside sites built by Softkhlome.',
      'Access to specialized cloud engineering expertise for growing projects that outgrow basic shared hosting.',
      'Direct visibility into Primus Cloud Solutions’ focus areas—cloud migrations, DevOps, cost optimization, and security reviews—before engaging.',
      'Independent hosting accounts and billing managed directly between the client and Primus.'
    ],
    useCases: [
      {
        title: 'Business Websites & Domains',
        description:
          'Host company websites, landing pages, and registered domains on a dedicated hosting platform independent of development retainers.'
      },
      {
        title: 'Custom Web Applications',
        description:
          'Deploy full-stack applications and APIs onto virtual private servers or scalable cloud infrastructure as traffic grows.'
      },
      {
        title: 'Cloud Architecture Reviews',
        description:
          'Work with cloud specialists on AWS setup, migrations, cost efficiency, and environment security checks.'
      }
    ],
    verifiedHighlights: [
      { label: 'Parent Firm', value: 'Primus Cloud Solutions Inc.' },
      { label: 'Hosting Brand', value: 'Primus Web Hosting' },
      { label: 'Founder', value: 'Dr. Primus Vekuh' },
      { label: 'Core Focus', value: 'Cloud, VPS, Hosting & Domains' }
    ]
  }
])

export function getPublishedPartners() {
  return [...PARTNERS]
    .filter((partner) => partner.publicationStatus === 'published')
    .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
}

export function getFeaturedPartners() {
  return getPublishedPartners().filter((partner) => partner.featured)
}

export function getIndexablePartners() {
  return getPublishedPartners().filter((partner) => partner.indexable !== false)
}

export function getPartnerBySlug(slug, { includeUnpublished = false } = {}) {
  const normalized = String(slug || '').trim().toLowerCase()
  if (!normalized || !/^[a-z0-9-]+$/.test(normalized)) return null
  const found = PARTNERS.find((partner) => partner.slug === normalized) || null
  if (!found) return null
  if (!includeUnpublished && found.publicationStatus !== 'published') return null
  return found
}

export function getPartnerCategories() {
  const set = new Set(getPublishedPartners().map((partner) => partner.category).filter(Boolean))
  return Array.from(set)
}

export function buildPartnerOutboundPath(slug, { source = 'website', campaign = '' } = {}) {
  const cleanSlug = encodeURIComponent(String(slug || '').trim().toLowerCase())
  const params = new URLSearchParams()
  if (source) {
    params.set('source', String(source).trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || 'website')
  }
  if (campaign) {
    const cleanCampaign = String(campaign).trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40)
    if (cleanCampaign) params.set('campaign', cleanCampaign)
  }
  const qs = params.toString()
  return `/go/${cleanSlug}${qs ? `?${qs}` : ''}`
}

export function isValidHttpUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || '').trim())
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}
