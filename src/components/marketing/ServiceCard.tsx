import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ImageBlock } from './ImageBlock'
import { UI } from '@/content/site'
import type { Lang, ServiceContent } from '@/types/marketing'

export function ServiceCard({ lang, service }: { lang: Lang; service: ServiceContent }) {
  const ui = UI[lang]
  return (
    <Link
      href={`${ui.servicesHref}/${service.slug[lang]}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-white transition-shadow hover:shadow-md"
    >
      <ImageBlock iconName={service.icon} seedKey={service.id} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-base font-semibold text-zinc-900">{service.shortTitle[lang]}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{service.cardSummary[lang]}</p>
        <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-green-800">
          {ui.ctaSeeMore}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
