import { Phone, Mail, MapPin, Clock3, MessageCircle } from 'lucide-react'
import { Breadcrumbs } from '../Breadcrumbs'
import { ContactForm } from '../ContactForm'
import { COMARCAS, CONTACT, UI, SITE_URL, whatsappHref } from '@/content/site'
import type { Lang } from '@/types/marketing'

const COPY: Record<Lang, { h1: string; intro: string; formTitle: string; infoTitle: string; hours: string; areaTitle: string }> = {
  es: {
    h1: 'Contacto',
    intro:
      'Cuéntanos tu proyecto y te enviamos un presupuesto sin compromiso. Trabajamos en toda la provincia de Girona.',
    formTitle: 'Solicita tu presupuesto',
    infoTitle: 'Datos de contacto',
    hours: 'Lunes a viernes, 8:00 - 18:00',
    areaTitle: 'Zona de servicio',
  },
  ca: {
    h1: 'Contacte',
    intro:
      'Explica\'ns el teu projecte i t\'enviem un pressupost sense compromís. Treballem a tota la província de Girona.',
    formTitle: 'Demana el teu pressupost',
    infoTitle: 'Dades de contacte',
    hours: 'Dilluns a divendres, 8:00 - 18:00',
    areaTitle: 'Zona de servei',
  },
}

export function ContactTemplate({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const ui = UI[lang]

  return (
    <>
      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: t.h1, href: ui.contactHref },
        ]}
      />

      <header className="mx-auto max-w-3xl px-4 pb-2 pt-8 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{t.h1}</h1>
        <p className="mt-4 text-zinc-600">{t.intro}</p>
      </header>

      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-zinc-900">{t.formTitle}</h2>
          <div className="mt-5">
            <ContactForm lang={lang} />
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold text-zinc-900">{t.infoTitle}</h2>
          <div className="mt-5 space-y-4 text-sm">
            <a href={CONTACT.phone1Href} className="flex items-center gap-3 text-zinc-700 hover:text-green-800">
              <Phone className="h-4 w-4 flex-shrink-0" /> {CONTACT.phone1}
            </a>
            <a href={CONTACT.phone2Href} className="flex items-center gap-3 text-zinc-700 hover:text-green-800">
              <Phone className="h-4 w-4 flex-shrink-0" /> {CONTACT.phone2}
            </a>
            <a
              href={whatsappHref(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-zinc-700 hover:text-green-800"
            >
              <MessageCircle className="h-4 w-4 flex-shrink-0" /> WhatsApp
            </a>
            <a href={CONTACT.emailHref} className="flex items-center gap-3 text-zinc-700 hover:text-green-800">
              <Mail className="h-4 w-4 flex-shrink-0" /> {CONTACT.email}
            </a>
            <p className="flex items-start gap-3 text-zinc-700">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
              {CONTACT.addressLine}, {CONTACT.city} ({CONTACT.province})
            </p>
            <p className="flex items-center gap-3 text-zinc-700">
              <Clock3 className="h-4 w-4 flex-shrink-0" /> {t.hours}
            </p>
          </div>

          <h2 className="mt-10 text-lg font-bold text-zinc-900">{t.areaTitle}</h2>
          <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            {COMARCAS[lang].map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-700" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
