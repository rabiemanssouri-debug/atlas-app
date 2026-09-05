import { Phone, MessageCircle, Mail } from 'lucide-react'
import { CONTACT, UI, whatsappHref } from '@/content/site'
import { PineSkyline } from './decorative'
import type { Lang } from '@/types/marketing'
import Link from 'next/link'

export function CtaSection({
  lang,
  title,
  subtitle,
  serviceName,
}: {
  lang: Lang
  title: string
  subtitle?: string
  serviceName?: string
}) {
  const ui = UI[lang]
  return (
    <section className="relative overflow-hidden bg-green-900 py-16 text-white">
      <PineSkyline className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full text-green-950/60" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
        {subtitle && <p className="mx-auto mt-3 max-w-2xl text-green-100">{subtitle}</p>}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={ui.contactHref}
            className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-green-900 transition-colors hover:bg-green-50"
          >
            {ui.ctaQuote}
          </Link>
          <a
            href={CONTACT.phone1Href}
            className="flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <Phone className="h-4 w-4" /> {ui.ctaCall}
          </a>
          <a
            href={whatsappHref(lang, serviceName)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" /> {ui.ctaWhatsapp}
          </a>
        </div>
        <a href={CONTACT.emailHref} className="mt-5 inline-flex items-center gap-2 text-sm text-green-100 hover:text-white">
          <Mail className="h-3.5 w-3.5" /> {CONTACT.email}
        </a>
      </div>
    </section>
  )
}
