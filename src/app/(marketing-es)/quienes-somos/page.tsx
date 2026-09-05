import type { Metadata } from 'next'
import { AboutTemplate } from '@/components/marketing/templates/AboutTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/quienes-somos', ca: '/ca/qui-som' },
  title: 'Quiénes somos | RY Forest',
  description:
    'RY Forest es una empresa de servicios forestales con base en Vilablareix (Girona), especializada en desbroce, tala, poda y prevención de incendios forestales.',
})

export default function QuienesSomosPage() {
  return <AboutTemplate lang="es" />
}
