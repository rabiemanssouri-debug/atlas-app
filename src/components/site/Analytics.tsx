"use client"

import { useEffect, useState } from "react"
import Script from "next/script"
import { CONSENT_EVENT, getConsent, type ConsentState } from "@/lib/site/consent"

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

/**
 * Carga Google Tag Manager solo si:
 * 1. Se ha configurado NEXT_PUBLIC_GTM_ID, y
 * 2. El usuario ha aceptado cookies analíticas en el banner de consentimiento.
 * Sin ambas condiciones no se ejecuta ningún script de tracking.
 */
export function Analytics() {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    // Igual que en CookieConsent: el consentimiento solo puede leerse en
    // cliente (localStorage), de ahí que se fije en un efecto y no en el render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAllowed(getConsent()?.analytics === true)
    function onChange(e: Event) {
      const detail = (e as CustomEvent<ConsentState>).detail
      setAllowed(detail.analytics)
    }
    window.addEventListener(CONSENT_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_EVENT, onChange)
  }, [])

  if (!GTM_ID || !allowed) return null

  return (
    <>
      <Script id="gtm-script" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="gtm"
        />
      </noscript>
    </>
  )
}
