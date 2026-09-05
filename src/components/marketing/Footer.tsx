import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import { NAV, LEGAL_LINKS, UI, CONTACT, BRAND } from '@/content/site'
import { SERVICES } from '@/content/services'
import type { Lang } from '@/types/marketing'

export function Footer({ lang }: { lang: Lang }) {
  const nav = NAV[lang]
  const legal = LEGAL_LINKS[lang]
  const ui = UI[lang]
  const year = new Date().getFullYear()

  const servicesLabel = lang === 'es' ? 'Servicios' : 'Serveis'
  const companyLabel = lang === 'es' ? 'Empresa' : 'Empresa'
  const legalLabel = lang === 'es' ? 'Legal' : 'Legal'
  const loginLabel = ui.clientLogin

  return (
    <footer className="border-t border-[var(--color-border)] bg-zinc-950 text-zinc-300">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-700 text-sm font-bold text-white">
              RY
            </span>
            <span className="text-base font-semibold text-white">{BRAND.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            {lang === 'es'
              ? 'Servicios forestales y jardinería en toda la provincia de Girona.'
              : 'Serveis forestals i jardineria a tota la província de Girona.'}
          </p>
          <div className="mt-4 space-y-2 text-sm text-zinc-400">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
              {CONTACT.addressLine}, {CONTACT.city} ({CONTACT.province})
            </p>
            <a href={CONTACT.phone1Href} className="flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
              {CONTACT.phone1}
            </a>
            <a href={CONTACT.phone2Href} className="flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
              {CONTACT.phone2}
            </a>
            <a href={CONTACT.emailHref} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
              {CONTACT.email}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{servicesLabel}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link
                  href={`${ui.servicesHref}/${s.slug[lang]}`}
                  className="text-zinc-400 hover:text-white"
                >
                  {s.shortTitle[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{companyLabel}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-zinc-400 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/login" className="text-zinc-500 hover:text-white">
                {loginLabel}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white">{legalLabel}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-zinc-400 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800 px-4 py-6 text-center text-xs text-zinc-500 sm:px-6">
        © {year} {BRAND.name}. {ui.footerRights}
      </div>
    </footer>
  )
}
