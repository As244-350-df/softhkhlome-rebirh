import { useState, useEffect } from 'react'

/**
 * Fetches live non-sensitive partner activation flags from /api/partners/status.
 * Allows referral CTAs to activate automatically once PROMISED_REFERRAL_URL or
 * PRIMUS_REFERRAL_URL is configured on the server, without exposing private tokens.
 */
export function usePartnerStatus() {
  const [statusMap, setStatusMap] = useState({})
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/partners/status', { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.partners) return
        setStatusMap(data.partners)
        setLoaded(true)
      })
      .catch(() => {
        if (active) setLoaded(true)
      })

    return () => {
      active = false
    }
  }, [])

  return { statusMap, loaded }
}
