import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ServiceIcon } from './icon-map'
import { UI } from '@/content/site'
import type { Lang, ServiceContent } from '@/types/marketing'

export function ServiceCard({ lang, service }: { lang: Lang; service: ServiceContent }) {
  const ui = UI[lang]
  return (
    <Link
      href={`${ui.servicesHref}/${service.slug[lang]}`}
      className="group flex flex-col rounded-xl border border-[var(--color-border)] bg-white p-6 transition-shadow hover:shadow-md"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-50 text-green-800">
        <ServiceIcon name={service.icon} className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-zinc-900">{service.shortTitle[lang]}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{service.cardSummary[lang]}</p>
      <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-green-800">
        {ui.ctaSeeMore}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
