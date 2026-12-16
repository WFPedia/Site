// GA4 web stream ID. No reporting or server-side credentials belong in this file.
const id = 'G-QBSP3VM12L'
const preference = 'wfpedia:analytics'
let initialized = false

export function isLiveSite() {
  return window.self === window.top &&
    ['https://wfpedia.com', 'https://www.wfpedia.com'].includes(location.origin)
}

export function readChoice() {
  try {
    const value = localStorage.getItem(preference)
    if (value === 'allow' || value === 'decline') return value
  } catch { /* Storage is optional. */ }
  return null
}

export function applyChoice(choice) {
  if (!isLiveSite()) return
  try { localStorage.setItem(preference, choice) } catch { /* This tab only. */ }
  const allow = choice === 'allow'
  window['ga-disable-' + id] = !allow
  if (!allow) {
    // Clear only Analytics cookies, including those set on the parent domain.
    for (const part of document.cookie.split(';')) {
      const name = part.trim().split('=')[0]
      if (name !== '_ga' && name !== '_ga_' + id.slice(2)) continue
      for (const domain of ['', '; Domain=wfpedia.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain
      }
    }
    return
  }
  if (initialized) return
  initialized = true
  window.dataLayer ||= []
  function gtag() { window.dataLayer.push(arguments) }
  window.gtag = gtag
  gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  })
  gtag('js', new Date())
  // GA4 enhanced measurement handles SPA history changes without a second router hook.
  gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  document.head.appendChild(script)
}
