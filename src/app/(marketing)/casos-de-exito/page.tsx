import type { Metadata } from "next"
import Link from "next/link"
import { Camera } from "lucide-react"
import { SITE, SERVICIOS } from "@/lib/site/data"
import { CtaBanner } from "@/components/site/CtaBanner"
import { ServiceIcon } from "@/components/site/ServiceIcon"
import { JsonLd } from "@/components/site/JsonLd"
import { breadcrumbSchema } from "@/lib/site/schema"

export const metadata: Metadata = {
  title: "Proyectos y casos de éxito",
  description:
    "Tipos de proyectos forestales y de jardinería que realizamos en Girona: desbroces, talas, franjas de prevención de incendios y mantenimiento de zonas verdes.",
  alternates: { canonical: `${SITE.domain}/casos-de-exito` },
}

export default function ProyectosPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", url: SITE.domain },
          { name: "Proyectos", url: `${SITE.domain}/casos-de-exito` },
        ])}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <span className="text-white/80">Proyectos</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Proyectos y casos de éxito
          </h1>
          <p className="mt-4 max-w-2xl text-white/80 leading-relaxed">
            Cada finca es distinta: superficie, pendiente, tipo de vegetación y objetivo del
            propietario. Estos son los tipos de proyectos que trabajamos habitualmente en toda la
            provincia de Girona.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICIOS.map((s) => (
            <div key={s.slug} className="rounded-xl border border-zinc-200 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--color-ry-cream)]">
                <ServiceIcon icon={s.icon} className="h-5 w-5 text-[var(--color-ry-green)]" />
              </div>
              <h2 className="mt-4 font-semibold text-zinc-900">{s.titulo}</h2>
              <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">{s.resumen}</p>
              <Link
                href={`/servicios/${s.slug}`}
                className="mt-3 inline-block text-sm font-semibold text-[var(--color-ry-green)] underline underline-offset-2"
              >
                Ver detalle del servicio
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center">
          <Camera className="h-8 w-8 text-zinc-400" />
          <h2 className="font-semibold text-zinc-800">
            Estamos preparando la galería de proyectos con fotos de antes y después
          </h2>
          <p className="max-w-xl text-sm text-zinc-600">
            Muy pronto publicaremos aquí casos reales con ubicación, reto inicial, solución
            aplicada y resultado. Mientras tanto, escríbenos y te enseñamos trabajos similares al
            que necesitas.
          </p>
          <Link
            href="/contacto"
            className="mt-2 rounded-md bg-[var(--color-ry-green)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Cuéntanos tu proyecto
          </Link>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
