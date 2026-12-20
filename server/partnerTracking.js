import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { Buffer } from 'node:buffer'

const BLOCKED_HOSTNAMES = new Set([
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  '::1',
  '169.254.169.254',
  'metadata.google.internal'
])

function isPrivateIpv4(hostname) {
  const parts = hostname.split('.')
  if (parts.length !== 4 || parts.some((p) => !/^\d{1,3}$/.test(p))) return false
  const nums = parts.map(Number)
  if (nums.some((n) => n < 0 || n > 255)) return false
  const [a, b] = nums
  if (a === 10 || a === 127 || a === 0) return true
  if (a === 169 && b === 254) return true
  if (a === 172 && b >= 16 && b <= 31) return true
  if (a === 192 && b === 168) return true
  return false
}

export function sanitizeTrackingParam(rawValue, fallback = '') {
  const cleaned = String(rawValue ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 40)
  return cleaned || fallback
}

export function validateSafeRedirectUrl(rawUrl) {
  const candidate = String(rawUrl ?? '').trim()
  if (!candidate) return { ok: false, reason: 'empty_url' }

  let parsed
  try {
    parsed = new URL(candidate)
  } catch {
    return { ok: false, reason: 'invalid_url' }
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, reason: 'unsupported_protocol' }
  }
  if (parsed.username || parsed.password) {
    return { ok: false, reason: 'credentials_not_allowed' }
  }

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (!host || BLOCKED_HOSTNAMES.has(host) || isPrivateIpv4(host) || host.endsWith('.local')) {
    return { ok: false, reason: 'blocked_host' }
  }

  return { ok: true, url: parsed.toString(), host }
}

export function resolvePartnerReferralConfig(partner, env = {}) {
  if (!partner) return { hasReferral: false, referralUrl: '', host: '' }

  const envUrl = partner.referralEnvVar ? String(env[partner.referralEnvVar] || '').trim() : ''
  const rawUrl = envUrl || String(partner.referralUrl || '').trim()
  if (!rawUrl) {
    return { hasReferral: false, referralUrl: '', host: '' }
  }

  const validated = validateSafeRedirectUrl(rawUrl)
  if (!validated.ok) {
    return { hasReferral: false, referralUrl: '', host: '', invalidReason: validated.reason }
  }

  return {
    hasReferral: true,
    referralUrl: validated.url,
    host: validated.host
  }
}

export function createRateLimiter({ maxRequests = 60, windowMs = 60_000, now = () => Date.now() } = {}) {
  const buckets = new Map()

  return function checkLimit(key) {
    const safeKey = String(key || 'unknown').slice(0, 80)
    const currentTime = now()
    const entry = buckets.get(safeKey)

    if (!entry || currentTime - entry.windowStart >= windowMs) {
      if (buckets.size > 5000) {
        for (const [k, v] of buckets.entries()) {
          if (currentTime - v.windowStart >= windowMs) buckets.delete(k)
        }
      }
      buckets.set(safeKey, { count: 1, windowStart: currentTime })
      return { allowed: true, remaining: maxRequests - 1 }
    }

    if (entry.count >= maxRequests) {
      return { allowed: false, remaining: 0 }
    }

    entry.count += 1
    return { allowed: true, remaining: maxRequests - entry.count }
  }
}

export class PartnerClickStore {
  constructor({ baseDir = '', filename = 'partner-clicks.jsonl', maxMemoryEvents = 2000 } = {}) {
    this.events = []
    this.maxMemoryEvents = maxMemoryEvents
    this.persistEnabled = false
    this.filePath = ''

    if (baseDir) {
      const resolvedBase = path.resolve(baseDir)
      const resolvedTarget = path.resolve(resolvedBase, filename)
      if (resolvedTarget.startsWith(resolvedBase + path.sep)) {
        this.filePath = resolvedTarget
        this.persistEnabled = true
        this.loadExisting()
      }
    }
  }

  loadExisting() {
    if (!this.persistEnabled || !this.filePath) return
    try {
      if (!fs.existsSync(this.filePath)) return
      const lines = fs.readFileSync(this.filePath, 'utf8').split('\n').filter(Boolean)
      const tail = lines.slice(-this.maxMemoryEvents)
      for (const line of tail) {
        try {
          const parsed = JSON.parse(line)
          if (parsed && parsed.partnerId && parsed.timestamp) {
            this.events.push(parsed)
          }
        } catch {
          // Skip malformed log lines
        }
      }
    } catch {
      // Disable file persistence gracefully on read-only environments
      this.persistEnabled = false
    }
  }

  recordClick({ partnerId, partnerName, source, campaign, destinationHost, referrerHost = '' }) {
    const event = {
      id: crypto.randomUUID(),
      eventType: 'outbound_click',
      partnerId: String(partnerId),
      partnerName: String(partnerName),
      timestamp: new Date().toISOString(),
      source: sanitizeTrackingParam(source, 'website'),
      campaign: sanitizeTrackingParam(campaign, ''),
      destinationHost: String(destinationHost || '').slice(0, 120),
      referrerHost: String(referrerHost || '').slice(0, 120)
    }

    this.events.push(event)
    if (this.events.length > this.maxMemoryEvents) {
      this.events.splice(0, this.events.length - this.maxMemoryEvents)
    }

    if (this.persistEnabled && this.filePath) {
      try {
        const dir = path.dirname(this.filePath)
        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true })
        }
        fs.appendFileSync(this.filePath, `${JSON.stringify(event)}\n`, 'utf8')
      } catch {
        // Serverless / read-only filesystem fallback: keep in-memory store active
        this.persistEnabled = false
      }
    }

    return event
  }

  getSummary({ partnerId = '', limit = 50 } = {}) {
    const filtered = partnerId
      ? this.events.filter((e) => e.partnerId === partnerId)
      : this.events

    const byPartner = {}
    const bySource = {}
    const byCampaign = {}

    for (const ev of filtered) {
      byPartner[ev.partnerId] = (byPartner[ev.partnerId] || 0) + 1
      bySource[ev.source || 'website'] = (bySource[ev.source || 'website'] || 0) + 1
      if (ev.campaign) {
        byCampaign[ev.campaign] = (byCampaign[ev.campaign] || 0) + 1
      }
    }

    const safeLimit = Math.max(1, Math.min(200, Number(limit) || 50))
    return {
      totalOutboundClicks: filtered.length,
      conversionNote:
        'Outbound clicks measure referral traffic only. Subscriptions, purchases, and commissions are tracked by the partner affiliate platform.',
      byPartner,
      bySource,
      byCampaign,
      recentClicks: filtered.slice(-safeLimit).reverse()
    }
  }
}

export function extractReferrerHost(rawReferrer) {
  if (!rawReferrer) return ''
  try {
    return new URL(String(rawReferrer)).hostname.toLowerCase().slice(0, 120)
  } catch {
    return ''
  }
}

export function verifyBearerToken(authHeader, expectedToken) {
  const expected = String(expectedToken || '').trim()
  if (!expected) return false
  const header = String(authHeader || '')
  if (!header.startsWith('Bearer ')) return false
  const provided = header.slice('Bearer '.length).trim()
  if (!provided) return false

  const bufA = Buffer.from(provided, 'utf8')
  const bufB = Buffer.from(expected, 'utf8')
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}
