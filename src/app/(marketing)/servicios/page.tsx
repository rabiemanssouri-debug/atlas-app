import type { Metadata } from "next"
import Link from "next/link"
import { SITE, SERVICIOS } from "@/lib/site/data"
import { ServiceCard } from "@/components/site/ServiceCard"
import { CtaBanner } from "@/components/site/CtaBanner"
import { JsonLd } from "@/components/site/JsonLd"
import { breadcrumbSchema } from "@/lib/site/schema"

export const metadata: Metadata = {
  title: "Servicios forestales en Girona",
  description:
    "Todos los servicios forestales y de jardinería de RY Forest en Girona: desbroce, tala, poda, franja de incendios, mantenimiento de jardines, vallados, gestión de residuos y paisajismo.",
  alternates: { canonical: `${SITE.domain}/servicios` },
}

export default function ServiciosPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", url: SITE.domain },
          { name: "Servicios", url: `${SITE.domain}/servicios` },
        ])}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <span className="text-white/80">Servicios</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Servicios forestales y de jardinería en Girona
          </h1>
          <p className="mt-4 max-w-2xl text-white/80 leading-relaxed">
            RY Forest ofrece un servicio forestal completo en toda la provincia de Girona: desde
            el desbroce y la tala hasta el mantenimiento continuo de jardines y zonas verdes.
            Elige el servicio que necesitas para ver el detalle, precios orientativos y preguntas
            frecuentes.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICIOS.map((s) => (
            <ServiceCard key={s.slug} servicio={s} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
