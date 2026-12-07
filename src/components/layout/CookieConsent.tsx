import { useEffect, useState } from 'react'
import { Cookie, Settings2, X } from 'lucide-react'

const CONSENT_KEY = 'onlycloz_cookie_consent'

type Consent = {
  essential: true
  analytics: boolean
  choiceMade: true
  updatedAt: string
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [preferencesOpen, setPreferencesOpen] = useState(false)
  const [analytics, setAnalytics] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY)
      if (!saved) setVisible(true)
      else {
        const consent = JSON.parse(saved) as Consent
        setAnalytics(consent.analytics)
      }
    } catch {
      setVisible(true)
    }

    const openPreferences = () => {
      setPreferencesOpen(true)
      setVisible(true)
    }

    window.addEventListener('onlycloz-open-cookie-settings', openPreferences)
    return () => window.removeEventListener('onlycloz-open-cookie-settings', openPreferences)
  }, [])

  const saveConsent = (allowAnalytics: boolean) => {
    const consent: Consent = {
      essential: true,
      analytics: allowAnalytics,
      choiceMade: true,
      updatedAt: new Date().toISOString(),
    }

    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent))
    setAnalytics(allowAnalytics)
    setVisible(false)
    setPreferencesOpen(false)
    window.dispatchEvent(new CustomEvent('onlycloz-cookie-consent', { detail: consent }))
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] p-3 sm:p-5" role="dialog" aria-modal="false" aria-label="Gestion des cookies">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#16281B] shadow-2xl">
        <div className="flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-3xl items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFE957]/15 text-[#FEF08A]">
              <Cookie size={21} />
            </div>
            <div>
              <h2 className="mb-2 font-heading text-lg font-bold text-white">Votre choix concernant les cookies</h2>
              <p className="text-sm leading-6 text-white/65">
                Nous utilisons des cookies strictement nécessaires au fonctionnement du site. Avec votre accord, nous pouvons également utiliser des cookies statistiques pour améliorer votre expérience.
              </p>
              {preferencesOpen && (
                <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                  <input
                    type="checkbox"
                    checked={analytics}
                    onChange={(event) => setAnalytics(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#FFE957]"
                  />
                  <span>
                    <strong className="block text-sm text-white">Mesure d'audience</strong>
                    <span className="mt-1 block text-xs leading-5 text-white/55">Autoriser les cookies statistiques optionnels.</span>
                  </span>
                </label>
              )}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 lg:justify-end">
            {preferencesOpen ? (
              <>
                <button type="button" onClick={() => saveConsent(false)} className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10">
                  Tout refuser
                </button>
                <button type="button" onClick={() => saveConsent(analytics)} className="rounded-full bg-[#FFE957] px-5 py-2.5 text-sm font-bold text-[#111111] transition hover:bg-[#FFF08A]">
                  Valider mes choix
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => saveConsent(false)} className="rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10">
                  Refuser
                </button>
                <button type="button" onClick={() => setPreferencesOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/10">
                  <Settings2 size={15} /> Personnaliser
                </button>
                <button type="button" onClick={() => saveConsent(true)} className="rounded-full bg-[#FFE957] px-5 py-2.5 text-sm font-bold text-[#111111] transition hover:bg-[#FFF08A]">
                  Tout accepter
                </button>
              </>
            )}
          </div>
        </div>

        {preferencesOpen && (
          <button type="button" onClick={() => setPreferencesOpen(false)} aria-label="Fermer les préférences" className="absolute right-7 top-7 text-white/40 transition hover:text-white">
            <X size={18} />
          </button>
        )}
      </div>
    </div>
  )
}
