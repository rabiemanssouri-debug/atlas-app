import Link from "next/link"
import { MessageCircle, Phone } from "lucide-react"
import { DEFAULT_WHATSAPP_MESSAGE, SITE, whatsappHref } from "@/lib/site/data"

export function CtaBanner({
  title = "¿Tienes una finca, urbanización o zona verde en Girona?",
  subtitle = "Te ayudamos a dejarla segura, limpia y cuidada. Presupuesto sin compromiso.",
}: {
  title?: string
  subtitle?: string
}) {
  return (
    <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-balance">{title}</h2>
        <p className="mt-3 text-white/75 text-balance">{subtitle}</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/contacto"
            className="rounded-md bg-[var(--color-ry-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-ry-green)] hover:opacity-90"
          >
            Solicita presupuesto sin compromiso
          </Link>
          <a
            href={`tel:${SITE.phones[0]}`}
            className="flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            <Phone className="h-4 w-4" /> Llama ahora
          </a>
          <a
            href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
