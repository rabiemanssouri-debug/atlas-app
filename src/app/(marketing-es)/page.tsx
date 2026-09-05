import type { Metadata } from 'next'
import { HomeTemplate } from '@/components/marketing/templates/HomeTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/', ca: '/ca' },
  title: 'Servicios forestales y jardinería en Girona | RY Forest',
  description:
    'Expertos en desbroce, tala controlada y poda de árboles en toda la provincia de Girona. Cumplimos la normativa de prevención de incendios. Presupuesto gratis.',
})

export default function HomePage() {
  return <HomeTemplate lang="es" />
}
