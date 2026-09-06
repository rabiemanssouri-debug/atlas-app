// Gestión mínima de consentimiento de cookies (RGPD/LSSI). No se cargan
// cookies no esenciales (Analytics/Ads) hasta que el usuario acepta.

export interface ConsentState {
  necessary: true
  analytics: boolean
  ts: number
}

const STORAGE_KEY = "ry_cookie_consent"
export const CONSENT_EVENT = "ry-consent-changed"

export function getConsent(): ConsentState | null {
  if (typeof window === "undefined") return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as ConsentState) : null
  } catch {
    return null
  }
}

export function setConsent(analytics: boolean) {
  if (typeof window === "undefined") return
  const state: ConsentState = { necessary: true, analytics, ts: Date.now() }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage no disponible (modo privado, etc.) — el banner volverá a
    // mostrarse en la siguiente visita, comportamiento aceptable.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: state }))
}
