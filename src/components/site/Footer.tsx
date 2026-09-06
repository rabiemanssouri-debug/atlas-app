import Link from "next/link"
import { Mail, MapPin, Phone, TreePine } from "lucide-react"
import { SITE, SERVICIOS } from "@/lib/site/data"

export function Footer() {
  return (
    <footer className="bg-[var(--color-ry-green)] text-white/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <TreePine className="h-6 w-6 text-[var(--color-ry-gold)]" />
            <span className="font-serif text-lg font-bold text-white">RY Forest</span>
          </div>
          <p className="text-sm leading-relaxed">
            Servicios forestales y jardinería en toda la provincia de Girona. Más de{" "}
            {SITE.yearsExperience} años cuidando fincas, urbanizaciones y zonas verdes.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--color-ry-gold)]">
            Servicios
          </h3>
          <ul className="space-y-2 text-sm">
            {SERVICIOS.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="hover:text-white">
                  {s.tituloCorto}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/servicios" className="hover:text-white underline underline-offset-2">
                Ver todos los servicios
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--color-ry-gold)]">
            Empresa
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/quienes-somos" className="hover:text-white">Quiénes somos</Link></li>
            <li><Link href="/casos-de-exito" className="hover:text-white">Proyectos</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/faq" className="hover:text-white">Preguntas frecuentes</Link></li>
            <li><Link href="/contacto" className="hover:text-white">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--color-ry-gold)]">
            Contacto
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[var(--color-ry-gold)]" />
              <span>{SITE.addressFull}</span>
            </li>
            {SITE.phones.map((p, i) => (
              <li key={p} className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-ry-gold)]" />
                <a href={`tel:${p}`} className="hover:text-white">{SITE.phonesDisplay[i]}</a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-[var(--color-ry-gold)]" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {SITE.brand}. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link href="/aviso-legal" className="hover:text-white">Aviso legal</Link>
            <Link href="/politica-de-privacidad" className="hover:text-white">Política de privacidad</Link>
            <Link href="/politica-de-cookies" className="hover:text-white">Política de cookies</Link>
            <Link href="/login" className="hover:text-white">Acceso privado</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
