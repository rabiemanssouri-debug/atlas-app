import type { Metadata } from 'next'
import { LegalTemplate } from '@/components/marketing/templates/LegalTemplate'
import { PRIVACIDAD } from '@/content/legal'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/politica-de-privacidad', ca: '/ca/politica-de-privacitat' },
  title: 'Política de privacidad | RY Forest',
  description: 'Política de privacidad y protección de datos del sitio web de RY Forest.',
})

export default function PrivacidadPage() {
  return (
    <LegalTemplate
      lang="es"
      title="Política de privacidad"
      href="/politica-de-privacidad"
      sections={PRIVACIDAD.es}
    />
  )
}
