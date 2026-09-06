import type { Metadata } from "next"
import Link from "next/link"
import { Award, MapPin, ShieldCheck, Truck, Users, Wrench } from "lucide-react"
import { SITE } from "@/lib/site/data"
import { CtaBanner } from "@/components/site/CtaBanner"
import { JsonLd } from "@/components/site/JsonLd"
import { breadcrumbSchema, organizationSchema } from "@/lib/site/schema"

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "Conoce a RY Forest: más de 8 años de experiencia en servicios forestales y jardinería en la provincia de Girona. Seguro de responsabilidad civil y personal formado.",
  alternates: { canonical: `${SITE.domain}/quienes-somos` },
}

const DIFERENCIADORES = [
  {
    icon: Wrench,
    titulo: "Maquinaria propia",
    texto: "Contamos con maquinaria forestal propia para desbroce, tala y triturado, sin depender de subcontratas.",
  },
  {
    icon: Users,
    titulo: "Respuesta rápida",
    texto: "Atendemos consultas y visitas técnicas con rapidez, especialmente en temporada de prevención de incendios.",
  },
  {
    icon: Award,
    titulo: "Presupuestos claros",
    texto: "Presupuesto detallado antes de empezar cualquier trabajo, sin sorpresas ni costes ocultos.",
  },
  {
    icon: MapPin,
    titulo: "Conocimiento del territorio",
    texto: "Conocemos la orografía y la normativa de las comarcas de Girona porque trabajamos en ellas cada día.",
  },
]

export default function QuienesSomosPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Inicio", url: SITE.domain },
            { name: "Quiénes somos", url: `${SITE.domain}/quienes-somos` },
          ]),
        ]}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <span className="text-white/80">Quiénes somos</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Quiénes somos</h1>
          <p className="mt-4 max-w-2xl text-white/80 leading-relaxed">
            RY Forest es una empresa de servicios forestales y jardinería con sede en el
            Polígono Industrial de Vilablareix, en Girona. Desde hace más de {SITE.yearsExperience}{" "}
            años trabajamos en toda la provincia, ayudando a propietarios, comunidades y
            ayuntamientos a mantener sus fincas y zonas verdes seguras y cuidadas.
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-16">
        <section className="ry-prose">
          <h2>Nuestra experiencia</h2>
          <p>
            Llevamos más de {SITE.yearsExperience} años trabajando el terreno forestal en la
            provincia de Girona: desbroces, talas, podas en altura, franjas de prevención de
            incendios y mantenimiento de jardines y zonas verdes. Hemos trabajado con
            propietarios de fincas rústicas, comunidades de vecinos, administradores de fincas,
            empresas de polígonos industriales y ayuntamientos de la zona.
          </p>
          <p>
            Esa experiencia directa sobre el terreno —en pendientes pronunciadas, fincas de
            difícil acceso y bajo la normativa catalana de prevención de incendios— es lo que nos
            permite dar un servicio realista, adaptado a cada parcela y a cada cliente.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-zinc-900 mb-6">Qué nos diferencia</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {DIFERENCIADORES.map(({ icon: Icon, titulo, texto }) => (
              <div key={titulo} className="flex gap-3 rounded-xl border border-zinc-200 p-5">
                <Icon className="h-5 w-5 shrink-0 text-[var(--color-ry-green)]" />
                <div>
                  <h3 className="font-semibold text-zinc-900 text-sm">{titulo}</h3>
                  <p className="mt-1 text-sm text-zinc-600 leading-relaxed">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-xl bg-[var(--color-ry-cream)] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[var(--color-ry-green)]" />
            <div>
              <h2 className="text-lg font-bold text-zinc-900">Seguro y garantías</h2>
              <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                Todos nuestros trabajos se realizan con seguro de responsabilidad civil, y nuestro
                personal cuenta con formación en trabajos en altura y manejo de maquinaria
                forestal. Trabajamos siguiendo la normativa de prevención de riesgos laborales
                aplicable a nuestro sector.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <div className="flex items-start gap-3">
            <Truck className="h-6 w-6 shrink-0 text-[var(--color-ry-green)]" />
            <div>
              <h2 className="text-lg font-bold text-zinc-900">Zona de servicio</h2>
              <p className="mt-2 text-sm text-zinc-700 leading-relaxed">
                Trabajamos en toda la provincia de Girona: Gironès, Pla de l&apos;Estany, La
                Selva, La Garrotxa, Ripollès, Costa Brava, Baix Empordà y Alt Empordà. Nuestra
                base está en el Polígono Industrial de Vilablareix, lo que nos permite
                desplazarnos con rapidez a cualquier punto de la provincia.
              </p>
            </div>
          </div>
        </section>
      </article>

      <CtaBanner />
    </>
  )
}
