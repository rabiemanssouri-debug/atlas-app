"use client"

import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Menu, Phone, TreePine, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { SITE } from "@/lib/site/data"

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/casos-de-exito", label: "Proyectos" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contacto", label: "Contacto" },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[var(--color-ry-green)] text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0" onClick={() => setOpen(false)}>
          <TreePine className="h-6 w-6 text-[var(--color-ry-gold)]" strokeWidth={1.75} />
          <span className="font-serif text-lg font-bold tracking-wide">
            RY <span className="text-[var(--color-ry-gold)]">Forest</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-colors hover:text-[var(--color-ry-gold)]",
                  active ? "text-[var(--color-ry-gold)]" : "text-white/90"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${SITE.phones[0]}`}
            className="flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-[var(--color-ry-gold)]"
          >
            <Phone className="h-4 w-4" /> {SITE.phonesDisplay[0]}
          </a>
          <Link
            href="/contacto"
            className="rounded-md bg-[var(--color-ry-gold)] px-4 py-2 text-sm font-semibold text-[var(--color-ry-green)] transition-opacity hover:opacity-90"
          >
            Pide tu presupuesto
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="lg:hidden p-2 text-white"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[var(--color-ry-green)] px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm font-medium text-white/90 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={`tel:${SITE.phones[0]}`}
              className="flex items-center justify-center gap-2 rounded-md border border-white/20 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> Llamar: {SITE.phonesDisplay[0]}
            </a>
            <Link
              href="/contacto"
              onClick={() => setOpen(false)}
              className="rounded-md bg-[var(--color-ry-gold)] py-2.5 text-center text-sm font-semibold text-[var(--color-ry-green)]"
            >
              Pide tu presupuesto
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
