import type { Metadata } from 'next'
import { ServicesHubTemplate } from '@/components/marketing/templates/ServicesHubTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/servicios', ca: '/ca/serveis' },
  title: 'Serveis forestals i de jardineria a Girona | RY Forest',
  description:
    'Desbrossament, tala controlada, esporga en alçada, franja de prevenció d\'incendis, manteniment de jardins i més serveis forestals a tota la província de Girona.',
})

export default function ServeisPage() {
  return <ServicesHubTemplate lang="ca" />
}
