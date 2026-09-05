'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import type { Lang } from '@/types/marketing'

const STORAGE_KEY = 'ryforest-cookie-consent'
const CONSENT_EVENT = 'ryforest-cookie-consent-changed'
// Marcador usado mientras no sabemos el valor real (durante el renderizado en
// el servidor, donde localStorage no existe), para evitar un salto visual o
// un desajuste de hidratación.
const UNKNOWN = '__unknown__'

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(CONSENT_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(CONSENT_EVENT, callback)
  }
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? 'none'
  } catch {
    return 'none'
  }
}

function getServerSnapshot() {
  return UNKNOWN
}

function setConsent(value: 'accepted' | 'rejected') {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // localStorage no disponible: igualmente ocultamos el banner en esta visita
  }
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

const TEXT: Record<Lang, { text: string; accept: string; reject: string; link: string; href: string }> = {
  es: {
    text: 'Usamos cookies propias y de terceros para analizar la navegación y mejorar nuestros servicios.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    link: 'Más información',
    href: '/politica-de-cookies',
  },
  ca: {
    text: 'Fem servir cookies pròpies i de tercers per analitzar la navegació i millorar els nostres serveis.',
    accept: 'Acceptar',
    reject: 'Rebutjar',
    link: 'Més informació',
    href: '/ca/politica-de-cookies',
  },
}

export function CookieBanner({ lang }: { lang: Lang }) {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const visible = consent === 'none'
  const t = TEXT[lang]

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--color-border)] bg-white/98 px-4 py-4 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <p className="text-xs text-zinc-600 sm:text-sm">
          {t.text}{' '}
          <Link href={t.href} className="underline hover:text-green-800">
            {t.link}
          </Link>
        </p>
        <div className="flex flex-shrink-0 gap-2">
          <button
            onClick={() => setConsent('rejected')}
            className="rounded-md border border-[var(--color-border)] px-3.5 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
          >
            {t.reject}
          </button>
          <button
            onClick={() => setConsent('accepted')}
            className="rounded-md bg-green-800 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-green-900"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  )
}
