"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Cookie } from "lucide-react"
import { getConsent, setConsent } from "@/lib/site/consent"

export function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [configuring, setConfiguring] = useState(false)
  const [analyticsChecked, setAnalyticsChecked] = useState(false)

  useEffect(() => {
    // Se lee localStorage en un efecto (no en el render) a propósito: en el
    // servidor no existe `window`, así que el estado inicial se decide solo
    // en cliente para evitar un desajuste de hidratación.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(getConsent() === null)
  }, [])

  function accept(analytics: boolean) {
    setConsent(analytics)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Configuración de cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white p-4 sm:p-5 shadow-[0_-4px_24px_rgba(0,0,0,0.12)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <Cookie className="hidden sm:block h-6 w-6 shrink-0 text-[var(--color-ry-green)]" />
          <p className="text-sm text-zinc-700 leading-relaxed">
            Usamos cookies propias necesarias para el funcionamiento de la web y, si lo aceptas,
            cookies analíticas para entender cómo usas el sitio. Puedes aceptarlas, rechazarlas o
            configurarlas. Más información en nuestra{" "}
            <Link href="/politica-de-cookies" className="underline underline-offset-2">
              política de cookies
            </Link>
            .
          </p>
        </div>

        {configuring ? (
          <div className="flex flex-col gap-3 sm:min-w-[220px]">
            <label className="flex items-center gap-2 text-sm text-zinc-700">
              <input type="checkbox" checked disabled className="h-4 w-4" />
              Necesarias (siempre activas)
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-700">
              <input
                type="checkbox"
                checked={analyticsChecked}
                onChange={(e) => setAnalyticsChecked(e.target.checked)}
                className="h-4 w-4"
              />
              Analíticas (Google Analytics)
            </label>
            <button
              type="button"
              onClick={() => accept(analyticsChecked)}
              className="rounded-md bg-[var(--color-ry-green)] px-4 py-2 text-sm font-semibold text-white"
            >
              Guardar preferencias
            </button>
          </div>
        ) : (
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => accept(false)}
              className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              Rechazar
            </button>
            <button
              type="button"
              onClick={() => setConfiguring(true)}
              className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              Configurar
            </button>
            <button
              type="button"
              onClick={() => accept(true)}
              className="rounded-md bg-[var(--color-ry-green)] px-4 py-2 text-sm font-semibold text-white"
            >
              Aceptar todas
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
