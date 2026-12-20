import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PARTNERS,
  PARTNER_RELATIONSHIP_TYPES,
  getPublishedPartners,
  getFeaturedPartners,
  getIndexablePartners,
  getPartnerBySlug,
  buildPartnerOutboundPath
} from './partners.js'
import {
  sanitizeTrackingParam,
  validateSafeRedirectUrl,
  resolvePartnerReferralConfig,
  createRateLimiter,
  PartnerClickStore,
  verifyBearerToken
} from '../../server/partnerTracking.js'
import { resolveRouteSeo, buildSitemapXml } from '../seo/routeMeta.js'

test('central partner registry publishes Promised and Primus accurately with no invented referral URLs', () => {
  const published = getPublishedPartners()
  const featured = getFeaturedPartners()
  const indexable = getIndexablePartners()

  assert.ok(published.some((p) => p.slug === 'promised'))
  assert.ok(published.some((p) => p.slug === 'primus'))
  assert.ok(featured.some((p) => p.slug === 'promised'))
  assert.ok(featured.some((p) => p.slug === 'primus'))
  assert.ok(indexable.some((p) => p.slug === 'promised'))
  assert.ok(indexable.some((p) => p.slug === 'primus'))

  const promised = getPartnerBySlug('promised')
  assert.equal(promised.relationshipType, '')
  assert.equal(promised.discloseReferral, true)
  assert.equal(promised.websiteUrl, 'https://promisedhq.com')
  assert.equal(promised.referralUrl, 'https://promisedhq.com/?via=brian')
  assert.equal(promised.logoApproved, true)
  assert.doesNotMatch(promised.seoTitle, /Affiliate Partner/i)
  assert.doesNotMatch(promised.seoDescription, /Affiliate Partner/i)
  assert.match(promised.affiliateDisclosure, /commission/i)

  const primus = getPartnerBySlug('primus')
  assert.equal(primus.publicationStatus, 'published')
  assert.equal(primus.relationshipType, PARTNER_RELATIONSHIP_TYPES.RECOMMENDED)
  assert.equal(primus.websiteUrl, 'https://primuswebhosting.com')
  assert.equal(primus.referralUrl, 'https://primuswebhosting.com/purchase/aff.php?aff=8')
  assert.equal(primus.logoApproved, true)
  assert.equal(primus.logoLight, '/assets/aistudio/primus-web-hosting-logo_c2a0d578.png')
  assert.ok(PARTNERS.length >= 2)
})

test('outbound path builder and parameter sanitizer strip unsafe input', () => {
  assert.equal(sanitizeTrackingParam('FaceBook!! <script>', 'website'), 'facebookscript')
  assert.equal(sanitizeTrackingParam('', 'website'), 'website')
  assert.equal(
    buildPartnerOutboundPath('promised', { source: 'whatsapp', campaign: 'q4 launch!' }),
    '/go/promised?source=whatsapp&campaign=q4launch'
  )
})

test('validateSafeRedirectUrl blocks open-redirect tricks and private hosts', () => {
  assert.equal(validateSafeRedirectUrl('https://promisedhq.com/?via=test').ok, true)
  assert.equal(validateSafeRedirectUrl('javascript:alert(1)').ok, false)
  assert.equal(validateSafeRedirectUrl('data:text/html,hi').ok, false)
  assert.equal(validateSafeRedirectUrl('http://localhost:3000/secret').ok, false)
  assert.equal(validateSafeRedirectUrl('http://127.0.0.1/admin').ok, false)
  assert.equal(validateSafeRedirectUrl('http://169.254.169.254/latest/meta-data').ok, false)
  assert.equal(validateSafeRedirectUrl('http://192.168.1.10/panel').ok, false)
  assert.equal(validateSafeRedirectUrl('https://user:pass@example.com').ok, false)
  assert.equal(validateSafeRedirectUrl('').ok, false)
})

test('resolvePartnerReferralConfig reads valid env URL and falls back to configured referralUrl', () => {
  const unconfigured = { referralEnvVar: 'TEST_PARTNER_URL', referralUrl: '' }
  assert.equal(resolvePartnerReferralConfig(unconfigured, {}).hasReferral, false)

  const promised = getPartnerBySlug('promised')
  const defaultPromised = resolvePartnerReferralConfig(promised, {})
  assert.equal(defaultPromised.hasReferral, true)
  assert.equal(defaultPromised.referralUrl, 'https://promisedhq.com/?via=brian')
  assert.equal(defaultPromised.host, 'promisedhq.com')

  const primus = getPartnerBySlug('primus')
  const defaultPrimus = resolvePartnerReferralConfig(primus, {})
  assert.equal(defaultPrimus.hasReferral, true)
  assert.equal(defaultPrimus.referralUrl, 'https://primuswebhosting.com/purchase/aff.php?aff=8')
  assert.equal(defaultPrimus.host, 'primuswebhosting.com')

  const active = resolvePartnerReferralConfig(promised, {
    PROMISED_REFERRAL_URL: 'https://promisedhq.com/?via=softkhlome-verified'
  })
  assert.equal(active.hasReferral, true)
  assert.equal(active.referralUrl, 'https://promisedhq.com/?via=softkhlome-verified')

  const invalid = resolvePartnerReferralConfig(unconfigured, {
    TEST_PARTNER_URL: 'javascript:alert(1)'
  })
  assert.equal(invalid.hasReferral, false)
})

test('rate limiter enforces window quota', () => {
  let t = 1000
  const check = createRateLimiter({ maxRequests: 2, windowMs: 10_000, now: () => t })
  assert.equal(check('client-a').allowed, true)
  assert.equal(check('client-a').allowed, true)
  assert.equal(check('client-a').allowed, false)
  t += 10_001
  assert.equal(check('client-a').allowed, true)
})

test('PartnerClickStore records outbound clicks only (never conversions) and summarizes cleanly', () => {
  const store = new PartnerClickStore()
  store.recordClick({
    partnerId: 'promised',
    partnerName: 'Promised',
    source: 'facebook',
    campaign: 'launch',
    destinationHost: 'promisedhq.com'
  })
  store.recordClick({
    partnerId: 'promised',
    partnerName: 'Promised',
    source: 'whatsapp',
    campaign: 'launch',
    destinationHost: 'promisedhq.com'
  })

  const summary = store.getSummary({ partnerId: 'promised' })
  assert.equal(summary.totalOutboundClicks, 2)
  assert.equal(summary.byPartner.promised, 2)
  assert.equal(summary.bySource.facebook, 1)
  assert.equal(summary.bySource.whatsapp, 1)
  assert.equal(summary.byCampaign.launch, 2)
  assert.equal(summary.recentClicks[0].eventType, 'outbound_click')
  assert.match(summary.conversionNote, /partner affiliate platform/i)
})

test('verifyBearerToken checks token accurately and rejects missing secrets', () => {
  assert.equal(verifyBearerToken('Bearer my-secret', ''), false)
  assert.equal(verifyBearerToken('Bearer wrong', 'my-secret'), false)
  assert.equal(verifyBearerToken('Basic my-secret', 'my-secret'), false)
  assert.equal(verifyBearerToken('Bearer my-secret', 'my-secret'), true)
})

test('SSR SEO metadata and sitemap include /partners, /partners/promised, and /partners/primus while keeping /go/* noindex', () => {
  const partnersSeo = resolveRouteSeo('/partners')
  assert.equal(partnersSeo.statusCode, 200)
  assert.equal(partnersSeo.canonical, 'https://softkhlome.vercel.app/partners')
  assert.match(partnersSeo.robots, /index, follow/)
  assert.ok(partnersSeo.title.length <= 60)
  assert.ok(partnersSeo.description.length >= 120 && partnersSeo.description.length <= 160)
  assert.ok(partnersSeo.jsonLd['@graph'].some((node) => node['@type'] === 'ItemList' && node.numberOfItems >= 2))

  const promisedSeo = resolveRouteSeo('/partners/promised', 'https://softkhlome.vercel.app')
  assert.equal(promisedSeo.statusCode, 200)
  assert.equal(promisedSeo.canonical, 'https://softkhlome.vercel.app/partners/promised')
  assert.match(promisedSeo.robots, /index, follow/)
  assert.ok(promisedSeo.title.length <= 60)
  assert.ok(promisedSeo.description.length >= 120 && promisedSeo.description.length <= 160)
  assert.equal(
    promisedSeo.jsonLd['@graph'][0].about.logo,
    'https://softkhlome.vercel.app/assets/partners/promised-light.svg'
  )

  const primusSeo = resolveRouteSeo('/partners/primus', 'https://softkhlome.vercel.app')
  assert.equal(primusSeo.statusCode, 200)
  assert.equal(primusSeo.canonical, 'https://softkhlome.vercel.app/partners/primus')
  assert.match(primusSeo.robots, /index, follow/)
  assert.ok(primusSeo.title.length <= 60)
  assert.ok(primusSeo.description.length >= 120 && primusSeo.description.length <= 160)
  assert.equal(
    primusSeo.image,
    'https://softkhlome.vercel.app/assets/aistudio/primus-web-hosting-logo_c2a0d578.png'
  )
  assert.ok(primusSeo.jsonLd['@graph'][0].about.hasOfferCatalog.itemListElement.length >= 3)

  const unknownSeo = resolveRouteSeo('/partners/nonexistent-partner', 'https://softkhlome.vercel.app')
  assert.equal(unknownSeo.statusCode, 404)
  assert.match(unknownSeo.robots, /noindex, nofollow/)

  const goSeo = resolveRouteSeo('/go/promised', 'https://softkhlome.vercel.app')
  assert.match(goSeo.robots, /noindex, nofollow/)

  const sitemap = buildSitemapXml('https://softkhlome.vercel.app')
  assert.ok(sitemap.includes('<loc>https://softkhlome.vercel.app/partners</loc>'))
  assert.ok(sitemap.includes('<loc>https://softkhlome.vercel.app/partners/promised</loc>'))
  assert.ok(sitemap.includes('<loc>https://softkhlome.vercel.app/partners/primus</loc>'))
  assert.ok(!sitemap.includes('web.app'))
  assert.ok(!sitemap.includes('/go/promised'))
  assert.ok(!sitemap.includes('/go/primus'))
})
