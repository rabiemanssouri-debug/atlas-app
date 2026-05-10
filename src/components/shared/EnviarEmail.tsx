'use client'

import { useState } from 'react'

interface EnviarEmailProps {
  apiEndpoint: string
  label?: string
  disabled?: boolean
  disabledReason?: string
}

export function EnviarEmail({ apiEndpoint, label = 'Enviar por email', disabled, disabledReason }: EnviarEmailProps) {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSend() {
    if (disabled) { setError(disabledReason ?? 'No disponible'); return }
    setLoading(true)
    setError(null)
    const res = await fetch(apiEndpoint, { method: 'POST' })
    const data = await res.json()
    if (!res.ok) {
      setError(data.error ?? 'Error al enviar')
    } else {
      setSent(true)
      setTimeout(() => setSent(false), 4000)
    }
    setLoading(false)
  }

  return (
    <div className="relative">
      <button
        onClick={handleSend}
        disabled={loading || disabled}
        title={disabled ? disabledReason : undefined}
        className="flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-border)] rounded-lg text-xs font-medium hover:bg-[var(--color-muted)] disabled:opacity-50 transition-all"
      >
        {loading ? (
          <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : sent ? (
          <svg className="w-3.5 h-3.5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        )}
        {loading ? 'Enviando...' : sent ? '¡Enviado!' : label}
      </button>
      {error && (
        <div className="absolute right-0 top-full mt-1 z-10 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg px-3 py-2 whitespace-nowrap shadow-sm">
          {error}
        </div>
      )}
    </div>
  )
}
