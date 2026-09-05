'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone } from 'lucide-react'
import { NAV, UI, CONTACT } from '@/content/site'
import type { Lang } from '@/types/marketing'
import { cn } from '@/lib/utils'

export function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const nav = NAV[lang]
  const ui = UI[lang]

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href={ui.homeHref} className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-800 text-sm font-bold text-white">
            RY
          </span>
          <span className="text-base font-semibold text-zinc-900">RY Forest</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium text-zinc-600 transition-colors hover:text-green-800',
                pathname === item.href && 'text-green-800'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href={ui.langSwitchHref}
            className="rounded-md border border-[var(--color-border)] px-2.5 py-1 text-xs font-semibold text-zinc-600 hover:border-green-800 hover:text-green-800"
          >
            {ui.langSwitchLabel}
          </Link>
          <a
            href={CONTACT.phone1Href}
            className="flex items-center gap-1.5 rounded-md bg-green-800 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-900"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            {CONTACT.phone1}
          </a>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-zinc-700 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--color-border)] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={ui.langSwitchHref}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm font-medium text-zinc-500 hover:bg-zinc-50"
            >
              {lang === 'es' ? 'Català' : 'Castellano'}
            </Link>
          </nav>
          <a
            href={CONTACT.phone1Href}
            className="mt-3 flex items-center justify-center gap-1.5 rounded-md bg-green-800 px-3.5 py-2.5 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            {CONTACT.phone1}
          </a>
        </div>
      )}
    </header>
  )
}
