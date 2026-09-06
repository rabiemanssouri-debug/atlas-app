import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { ServicioResumen } from "@/lib/site/data"
import { ServiceIcon } from "./ServiceIcon"

export function ServiceCard({ servicio }: { servicio: ServicioResumen }) {
  return (
    <Link
      href={`/servicios/${servicio.slug}`}
      className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-[var(--color-ry-green)]"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-ry-cream)]">
        <ServiceIcon icon={servicio.icon} className="h-5 w-5 text-[var(--color-ry-green)]" />
      </div>
      <h3 className="mt-4 font-semibold text-zinc-900">{servicio.titulo}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{servicio.resumen}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-ry-green)]">
        Ver más
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
