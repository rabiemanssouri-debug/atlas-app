import type { Metadata } from 'next'
import { LegalTemplate } from '@/components/marketing/templates/LegalTemplate'
import { PRIVACIDAD } from '@/content/legal'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/politica-de-privacidad', ca: '/ca/politica-de-privacitat' },
  title: 'Política de privacitat | RY Forest',
  description: 'Política de privacitat i protecció de dades del lloc web de RY Forest.',
})

export default function PoliticaPrivacitatPage() {
  return (
    <LegalTemplate
      lang="ca"
      title="Política de privacitat"
      href="/ca/politica-de-privacitat"
      sections={PRIVACIDAD.ca}
    />
  )
}
