'use client'

import { useState, type FormEvent } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import type { Lang } from '@/types/marketing'
import { SERVICES } from '@/content/services'
import { CONTACT } from '@/content/site'

const LABELS: Record<Lang, Record<string, string>> = {
  es: {
    name: 'Nombre',
    phone: 'Teléfono',
    email: 'Email',
    service: 'Tipo de servicio',
    serviceDefault: 'Selecciona un servicio',
    message: 'Mensaje',
    privacy: 'He leído y acepto la',
    privacyLink: 'política de privacidad',
    submit: 'Enviar solicitud',
    sending: 'Enviando...',
    success: 'Gracias, hemos recibido tu solicitud. Te contactaremos lo antes posible.',
    error: 'No se ha podido enviar el formulario. Llámanos o escríbenos directamente a',
    other: 'Otro',
  },
  ca: {
    name: 'Nom',
    phone: 'Telèfon',
    email: 'Email',
    service: 'Tipus de servei',
    serviceDefault: 'Selecciona un servei',
    message: 'Missatge',
    privacy: 'He llegit i accepto la',
    privacyLink: 'política de privacitat',
    submit: 'Enviar sol·licitud',
    sending: 'Enviant...',
    success: 'Gràcies, hem rebut la teva sol·licitud. Et contactarem al més aviat possible.',
    error: 'No s\'ha pogut enviar el formulari. Truca\'ns o escriu-nos directament a',
    other: 'Altres',
  },
}

export function ContactForm({ lang }: { lang: Lang }) {
  const t = LABELS[lang]
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    // Honeypot anti-spam: campo oculto que solo rellenan los bots.
    if (data.website) {
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang }),
      })
      if (!res.ok) throw new Error('request failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-6 text-sm text-green-900">
        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0" />
        <p>{t.success}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-zinc-700">{t.name}</label>
          <input
            required
            name="nombre"
            type="text"
            className="w-full rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-zinc-700">{t.phone}</label>
          <input
            required
            name="telefono"
            type="tel"
            className="w-full rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-700">{t.email}</label>
        <input
          required
          name="email"
          type="email"
          className="w-full rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-700">{t.service}</label>
        <select
          name="servicio"
          defaultValue=""
          className="w-full rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none"
        >
          <option value="" disabled>
            {t.serviceDefault}
          </option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.shortTitle[lang]}>
              {s.shortTitle[lang]}
            </option>
          ))}
          <option value={t.other}>{t.other}</option>
        </select>
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-700">{t.message}</label>
        <textarea
          name="mensaje"
          rows={4}
          className="w-full rounded-lg border border-[var(--color-border)] px-3.5 py-2.5 text-sm focus:border-green-700 focus:outline-none"
        />
      </div>
      <label className="flex items-start gap-2 text-xs text-zinc-600">
        <input required type="checkbox" name="privacidad" className="mt-0.5" />
        <span>
          {t.privacy}{' '}
          <a
            href={lang === 'es' ? '/politica-de-privacidad' : '/ca/politica-de-privacitat'}
            className="underline hover:text-green-800"
          >
            {t.privacyLink}
          </a>
          .
        </span>
      </label>

      {status === 'error' && (
        <p className="flex items-start gap-2 rounded-lg bg-red-50 p-3 text-xs text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
          {t.error} {CONTACT.email}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-900 disabled:opacity-60"
      >
        {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === 'sending' ? t.sending : t.submit}
      </button>
    </form>
  )
}
