import type { Metadata } from 'next'
import { LegalTemplate } from '@/components/marketing/templates/LegalTemplate'
import { COOKIES } from '@/content/legal'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/politica-de-cookies', ca: '/ca/politica-de-cookies' },
  title: 'Política de cookies | RY Forest',
  description: 'Información sobre el uso de cookies en el sitio web de RY Forest.',
})

export default function CookiesPage() {
  return (
    <LegalTemplate lang="es" title="Política de cookies" href="/politica-de-cookies" sections={COOKIES.es} />
  )
}
