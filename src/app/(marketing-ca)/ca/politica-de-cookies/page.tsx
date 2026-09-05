import type { Metadata } from 'next'
import { LegalTemplate } from '@/components/marketing/templates/LegalTemplate'
import { COOKIES } from '@/content/legal'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/politica-de-cookies', ca: '/ca/politica-de-cookies' },
  title: 'Política de cookies | RY Forest',
  description: 'Informació sobre l\'ús de cookies al lloc web de RY Forest.',
})

export default function PoliticaCookiesCaPage() {
  return (
    <LegalTemplate lang="ca" title="Política de cookies" href="/ca/politica-de-cookies" sections={COOKIES.ca} />
  )
}
