import type { Metadata } from 'next'
import { ServicesHubTemplate } from '@/components/marketing/templates/ServicesHubTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/servicios', ca: '/ca/serveis' },
  title: 'Servicios forestales y de jardinería en Girona | RY Forest',
  description:
    'Desbroce, tala controlada, poda en altura, franja de prevención de incendios, mantenimiento de jardines y más servicios forestales en toda la provincia de Girona.',
})

export default function ServiciosPage() {
  return <ServicesHubTemplate lang="es" />
}
