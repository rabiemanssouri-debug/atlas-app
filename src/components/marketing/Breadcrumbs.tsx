import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { JsonLd } from './JsonLd'
import { breadcrumbSchema } from '@/lib/schema'

export interface Crumb {
  name: string
  href: string
}

export function Breadcrumbs({ items, siteUrl }: { items: Crumb[]; siteUrl: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-4 pt-6 text-xs text-zinc-500 sm:px-6">
      <JsonLd data={breadcrumbSchema(items.map((i) => ({ name: i.name, url: `${siteUrl}${i.href}` })))} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3 w-3 text-zinc-400" />}
            {i === items.length - 1 ? (
              <span className="font-medium text-zinc-700">{item.name}</span>
            ) : (
              <Link href={item.href} className="hover:text-green-800">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
