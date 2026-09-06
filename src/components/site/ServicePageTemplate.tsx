import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import type { ReactNode } from "react"
import type { ServicioResumen } from "@/lib/site/data"
import { SITE, SERVICIOS } from "@/lib/site/data"
import { JsonLd } from "./JsonLd"
import { ServiceIcon } from "./ServiceIcon"
import { FaqAccordion, type FaqItem } from "./FaqAccordion"
import { CtaBanner } from "./CtaBanner"
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/site/schema"

export interface ServicePageContent {
  servicio: ServicioResumen
  /** Párrafo de respuesta directa de 40-60 palabras, pensado para featured snippets e IA (AEO/GEO). */
  respuestaDirecta: string
  incluye: string[]
  tiposTerreno: { titulo: string; descripcion: string }[]
  normativa?: { titulo: string; contenido: ReactNode }
  precios?: { titulo: string; contenido: ReactNode }
  faqs: FaqItem[]
}

export function ServicePageTemplate({
  servicio,
  respuestaDirecta,
  incluye,
  tiposTerreno,
  normativa,
  precios,
  faqs,
}: ServicePageContent) {
  const url = `${SITE.domain}/servicios/${servicio.slug}`
  const relacionados = SERVICIOS.filter((s) => s.slug !== servicio.slug).slice(0, 3)

  return (
    <>
      <JsonLd
        data={[
          serviceSchema({ name: servicio.titulo, description: respuestaDirecta, url }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Inicio", url: SITE.domain },
            { name: "Servicios", url: `${SITE.domain}/servicios` },
            { name: servicio.titulo, url },
          ]),
        ]}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <Link href="/servicios" className="hover:text-white">Servicios</Link> ·{" "}
            <span className="text-white/80">{servicio.tituloCorto}</span>
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10">
              <ServiceIcon icon={servicio.icon} className="h-5 w-5 text-[var(--color-ry-gold)]" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white text-balance">
              {servicio.titulo} en Girona | RY Forest
            </h1>
          </div>
          <p className="max-w-2xl text-white/80 leading-relaxed">{respuestaDirecta}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
        <section>
          <h2 className="text-xl font-bold text-zinc-900">Qué incluye el servicio</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {incluye.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-zinc-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-ry-green)]" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-zinc-900">Tipos de terreno y situaciones</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {tiposTerreno.map((t) => (
              <div key={t.titulo} className="rounded-lg border border-zinc-200 p-4">
                <h3 className="font-semibold text-zinc-900 text-sm">{t.titulo}</h3>
                <p className="mt-1 text-sm text-zinc-600 leading-relaxed">{t.descripcion}</p>
              </div>
            ))}
          </div>
        </section>

        {normativa && (
          <section className="mt-12 rounded-xl bg-[var(--color-ry-cream)] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-zinc-900">{normativa.titulo}</h2>
            <div className="mt-4 ry-prose">{normativa.contenido}</div>
          </section>
        )}

        <div className="mt-10">
          <MiniCta />
        </div>

        {precios && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-zinc-900">{precios.titulo}</h2>
            <div className="mt-4 ry-prose">{precios.contenido}</div>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-xl font-bold text-zinc-900">Preguntas frecuentes</h2>
          <div className="mt-4">
            <FaqAccordion items={faqs} />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-zinc-900">Otros servicios relacionados</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {relacionados.map((s) => (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="rounded-lg border border-zinc-200 p-4 text-sm font-semibold text-zinc-800 hover:border-[var(--color-ry-green)]"
              >
                {s.tituloCorto} →
              </Link>
            ))}
          </div>
        </section>
      </article>

      <CtaBanner
        title={`¿Necesitas ${servicio.tituloCorto.toLowerCase()} en tu finca de Girona?`}
        subtitle="Pide tu presupuesto sin compromiso, respondemos en menos de 24-48h laborables."
      />
    </>
  )
}

function MiniCta() {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-[var(--color-ry-green)]/20 bg-white p-5">
      <p className="text-sm font-medium text-zinc-800">
        ¿Quieres una visita técnica gratuita para valorar tu finca?
      </p>
      <Link
        href="/contacto"
        className="shrink-0 rounded-md bg-[var(--color-ry-green)] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
      >
        Solicita visita técnica
      </Link>
    </div>
  )
}
