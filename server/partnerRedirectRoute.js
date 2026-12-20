import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import {
  getPartnerBySlug,
  getPublishedPartners
} from '../src/data/partners.js'
import {
  PartnerClickStore,
  createRateLimiter,
  extractReferrerHost,
  resolvePartnerReferralConfig,
  sanitizeTrackingParam,
  verifyBearerToken
} from './partnerTracking.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.resolve(__dirname, '..', 'data')

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderStatusHtml({ title, heading, message, backHref = '/partners', backLabel = 'Back to Partners', secondaryHref = '', secondaryLabel = '' }) {
  const secondaryAction = secondaryHref
    ? `<a href="${escapeHtml(secondaryHref)}" rel="noopener noreferrer" style="display:inline-flex;align-items:center;padding:0.65rem 1.2rem;border-radius:8px;border:1px solid #cbd5e1;color:#0b0f19;text-decoration:none;font-weight:600;font-size:0.9rem;">${escapeHtml(secondaryLabel)}</a>`
    : ''

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow, noarchive" />
    <title>${escapeHtml(title)} – Softkhlome</title>
  </head>
  <body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem 1.25rem;background:#f8fafc;color:#0b0f19;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;">
    <main style="max-width:520px;width:100%;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:2.25rem;">
      <div style="font-size:0.78rem;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#004cf6;margin-bottom:0.5rem;">Softkhlome Partners</div>
      <h1 style="margin:0 0 0.75rem;font-size:1.55rem;line-height:1.25;color:#0b0f19;">${escapeHtml(heading)}</h1>
      <p style="margin:0 0 1.5rem;font-size:0.95rem;line-height:1.65;color:#525866;">${escapeHtml(message)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
        <a href="${escapeHtml(backHref)}" style="display:inline-flex;align-items:center;padding:0.65rem 1.25rem;border-radius:8px;background:#004cf6;color:#ffffff;text-decoration:none;font-weight:600;font-size:0.9rem;">${escapeHtml(backLabel)}</a>
        ${secondaryAction}
      </div>
    </main>
  </body>
</html>`
}

export function registerPartnerRoutes(app, options = {}) {
  const env = options.env || process.env
  const clickStore =
    options.clickStore || new PartnerClickStore({ baseDir: DATA_DIR, filename: 'partner-clicks.jsonl' })
  const checkRateLimit = createRateLimiter({ maxRequests: 60, windowMs: 60_000 })

  const setNoIndexHeaders = (res) => {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private')
  }

  // Public non-sensitive referral activation status so the UI enables /go/:slug once configured
  app.get('/api/partners/status', (_req, res) => {
    setNoIndexHeaders(res)
    const statusMap = {}
    for (const partner of getPublishedPartners()) {
      const resolved = resolvePartnerReferralConfig(partner, env)
      statusMap[partner.slug] = {
        referralActive: resolved.hasReferral,
        logoApproved: Boolean(partner.logoApproved)
      }
    }
    return res.status(200).json({ partners: statusMap })
  })

  // Protected reporting endpoint (requires server-side PARTNER_REPORT_TOKEN Bearer header)
  app.get('/api/partners/report', (req, res) => {
    setNoIndexHeaders(res)
    const expectedToken = String(env.PARTNER_REPORT_TOKEN || '').trim()
    if (!expectedToken) {
      return res.status(503).json({
        error: 'Partner click reporting token is not configured on the server.'
      })
    }
    if (!verifyBearerToken(req.headers.authorization, expectedToken)) {
      return res.status(401).json({ error: 'Unauthorized.' })
    }

    const partnerFilter = sanitizeTrackingParam(req.query.partner, '')
    const limit = Number(req.query.limit) || 50
    return res.status(200).json(clickStore.getSummary({ partnerId: partnerFilter, limit }))
  })

  // Internal outbound referral redirect routes (e.g., /go/promised?source=facebook&campaign=spring)
  app.get('/go/:slug', (req, res) => {
    setNoIndexHeaders(res)

    const clientKey = req.headers['x-forwarded-for']
      ? String(req.headers['x-forwarded-for']).split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown'

    const limit = checkRateLimit(clientKey)
    if (!limit.allowed) {
      return res
        .status(429)
        .type('html')
        .send(
          renderStatusHtml({
            title: 'Too Many Requests',
            heading: 'Please Wait a Moment',
            message: 'Too many referral redirect requests were sent in a short time. Please try again in a minute.'
          })
        )
    }

    const partnerSlug = sanitizeTrackingParam(req.params.slug, '')
    const partner = getPartnerBySlug(partnerSlug, { includeUnpublished: false })

    if (!partner) {
      return res
        .status(404)
        .type('html')
        .send(
          renderStatusHtml({
            title: 'Partner Link Unavailable',
            heading: 'Partner Referral Unavailable',
            message: 'This referral link is not currently published or does not exist.'
          })
        )
    }

    const resolved = resolvePartnerReferralConfig(partner, env)
    if (!resolved.hasReferral) {
      return res
        .status(503)
        .type('html')
        .send(
          renderStatusHtml({
            title: `${partner.name} Referral Pending`,
            heading: `${partner.name} Referral Link Pending`,
            message:
              partner.referralPendingMessage ||
              `The direct referral link for ${partner.name} is not active yet. Please visit the partner profile page for verified details.`,
            backHref: `/partners/${partner.slug}`,
            backLabel: `View ${partner.name} Profile`,
            secondaryHref: partner.websiteUrl || '',
            secondaryLabel: partner.websiteUrl ? `Visit ${partner.name} Website` : ''
          })
        )
    }

    const source = sanitizeTrackingParam(req.query.source || req.query.utm_source, 'website')
    const campaign = sanitizeTrackingParam(req.query.campaign || req.query.utm_campaign, '')
    const referrerHost = extractReferrerHost(req.headers.referer || req.headers.referrer)

    clickStore.recordClick({
      partnerId: partner.id,
      partnerName: partner.name,
      source,
      campaign,
      destinationHost: resolved.host,
      referrerHost
    })

    return res.redirect(302, resolved.referralUrl)
  })
}
