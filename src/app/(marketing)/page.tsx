import type { Metadata } from "next"
import Link from "next/link"
import {
  Award,
  BadgeCheck,
  Flame,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react"
import { SITE, SERVICIOS, COMARCAS, MUNICIPIOS_DESTACADOS, BLOG_POSTS } from "@/lib/site/data"
import { ServiceCard } from "@/components/site/ServiceCard"
import { CtaBanner } from "@/components/site/CtaBanner"

export const metadata: Metadata = {
  title: "Servicios forestales y jardinería en Girona",
  description:
    "Empresa de servicios forestales en Girona: desbroce, tala, poda en altura y franja de prevención de incendios. Más de 8 años trabajando en toda la provincia. Presupuesto gratis.",
  alternates: { canonical: SITE.domain },
}

const CONFIANZA = [
  {
    icon: Award,
    text: `Más de ${SITE.yearsExperience} años cuidando fincas y zonas verdes en toda la provincia de Girona`,
  },
  {
    icon: ShieldCheck,
    text: "Seguro de responsabilidad civil incluido en todos los trabajos que realizamos",
  },
  {
    icon: BadgeCheck,
    text: "Personal con formación en trabajos en altura y manejo de maquinaria forestal",
  },
  {
    icon: Flame,
    text: "Cumplimos la normativa de la Generalitat de Catalunya en prevención de incendios",
  },
  {
    icon: Users,
    text: "Presupuestos claros y detallados, sin sorpresas ni costes ocultos",
  },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[var(--color-ry-green)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,164,92,0.18),transparent_45%),radial-gradient(circle_at_80%_60%,rgba(201,164,92,0.12),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-ry-gold)]">
            <MapPin className="h-3.5 w-3.5" /> Toda la provincia de Girona
          </p>
          <h1 className="mx-auto max-w-3xl text-balance text-3xl sm:text-5xl font-bold leading-tight text-white">
            Servicios forestales y jardinería en Girona
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-base sm:text-lg text-white/80">
            Expertos en desbroce, tala y poda de árboles en toda la provincia de Girona. Cumplimos
            la normativa de prevención de incendios y cuidamos tu finca como si fuera nuestra.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contacto"
              className="rounded-md bg-[var(--color-ry-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-ry-green)] hover:opacity-90"
            >
              Pide tu presupuesto gratis
            </Link>
            <a
              href={`tel:${SITE.phones[0]}`}
              className="rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Llama ahora: {SITE.phonesDisplay[0]}
            </a>
            <a
              href={`https://wa.me/${SITE.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* CONFIANZA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        <h2 className="text-center text-2xl sm:text-3xl font-bold text-zinc-900">
          Por qué confiar en RY Forest
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {CONFIANZA.map(({ icon: Icon, text }) => (
            <div key={text} className="flex flex-col items-center text-center gap-3 px-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-ry-cream)]">
                <Icon className="h-5 w-5 text-[var(--color-ry-green)]" />
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICIOS */}
      <section className="bg-[var(--color-ry-cream)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
              Nuestros servicios forestales y de jardinería
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-zinc-600">
              Desde el desbroce de una finca rústica hasta el mantenimiento continuo de zonas
              verdes de comunidades y empresas: cubrimos todo el ciclo forestal en Girona.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICIOS.map((s) => (
              <ServiceCard key={s.slug} servicio={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ZONA DE SERVICIO */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">Dónde trabajamos</h2>
            <p className="mt-4 text-zinc-600 leading-relaxed">
              Trabajamos en toda la provincia de Girona: desde la Costa Brava hasta el Ripollès,
              pasando por el Pla de l&apos;Estany, La Garrotxa, La Selva y el Gironès. Atendemos
              fincas en Vilablareix, Fornells de la Selva, Cassà de la Selva, Llagostera, Santa
              Cristina d&apos;Aro, Girona capital y muchos más municipios.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {COMARCAS.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-[var(--color-ry-cream)] p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-ry-green)]">
              Algunos municipios donde trabajamos
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-zinc-700">
              {MUNICIPIOS_DESTACADOS.map((m) => (
                <li key={m} className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--color-ry-gold)]" /> {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CONFIANZA / RESEÑAS */}
      <section className="bg-zinc-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
            Un equipo forestal de confianza en Girona
          </h2>
          <p className="mt-4 text-zinc-600 leading-relaxed">
            Llevamos {SITE.yearsExperience} años trabajando en fincas, urbanizaciones, comunidades
            de vecinos y ayuntamientos de toda la provincia de Girona. Nos avala la experiencia
            directa sobre el terreno, el conocimiento de la normativa catalana de prevención de
            incendios y un trato cercano con cada cliente.
          </p>
          <div className="mt-6">
            <a
              href="https://www.google.com/search?q=RY+Forest+Girona"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--color-ry-green)] underline underline-offset-2"
            >
              Búscanos en Google como &quot;RY Forest Girona&quot; →
            </a>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
              Consejos y normativa para propietarios en Girona
            </h2>
            <p className="mt-2 text-zinc-600">
              Artículos escritos por nuestro equipo con la normativa y experiencia real sobre el
              terreno en la provincia de Girona.
            </p>
          </div>
          <Link
            href="/blog"
            className="shrink-0 text-sm font-semibold text-[var(--color-ry-green)] underline underline-offset-2"
          >
            Ver todos los artículos
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex flex-col rounded-xl border border-zinc-200 p-5 hover:border-[var(--color-ry-green)]"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ry-gold)]">
                {post.categoria}
              </span>
              <h3 className="mt-2 font-semibold text-zinc-900 leading-snug">{post.titulo}</h3>
              <p className="mt-2 text-sm text-zinc-600 line-clamp-3">{post.resumen}</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
