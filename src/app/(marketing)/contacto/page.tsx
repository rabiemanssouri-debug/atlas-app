import type { Metadata } from "next"
import Link from "next/link"
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { SITE, DEFAULT_WHATSAPP_MESSAGE, whatsappHref } from "@/lib/site/data"
import { ContactForm } from "@/components/site/ContactForm"
import { JsonLd } from "@/components/site/JsonLd"
import { breadcrumbSchema, localBusinessSchema } from "@/lib/site/schema"

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con RY Forest para pedir presupuesto de desbroce, tala, poda o mantenimiento de jardines en Girona. Teléfono, WhatsApp, email y formulario.",
  alternates: { canonical: `${SITE.domain}/contacto` },
}

export default function ContactoPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "Inicio", url: SITE.domain },
            { name: "Contacto", url: `${SITE.domain}/contacto` },
          ]),
        ]}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <span className="text-white/80">Contacto</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Contacto</h1>
          <p className="mt-4 max-w-2xl text-white/80 leading-relaxed">
            Cuéntanos qué necesitas y te responderemos con un presupuesto sin compromiso. También
            puedes llamarnos o escribirnos directamente por WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-lg font-bold text-zinc-900">Datos de contacto</h2>
          <ul className="mt-5 flex flex-col gap-4 text-sm">
            {SITE.phones.map((p, i) => (
              <li key={p} className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[var(--color-ry-green)]" />
                <a href={`tel:${p}`} className="font-medium text-zinc-800 hover:underline">
                  {SITE.phonesDisplay[i]}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 shrink-0 text-[var(--color-ry-green)]" />
              <a
                href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-800 hover:underline"
              >
                WhatsApp: {SITE.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-[var(--color-ry-green)]" />
              <a href={`mailto:${SITE.email}`} className="font-medium text-zinc-800 hover:underline">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-[var(--color-ry-green)]" />
              <span className="font-medium text-zinc-800">{SITE.addressFull}</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock3 className="h-5 w-5 shrink-0 text-[var(--color-ry-green)]" />
              <span className="font-medium text-zinc-800">Lunes a viernes, 8:00 - 18:00</span>
            </li>
          </ul>

          <div className="mt-8 rounded-xl bg-[var(--color-ry-cream)] p-5">
            <p className="text-sm text-zinc-700 leading-relaxed">
              Trabajamos en toda la provincia de Girona: Gironès, Pla de l&apos;Estany, La Selva,
              La Garrotxa, Ripollès, Costa Brava, Baix Empordà y Alt Empordà.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 p-6 sm:p-8">
          <h2 className="text-lg font-bold text-zinc-900 mb-5">Pide tu presupuesto</h2>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
