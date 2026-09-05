import type { Metadata } from 'next'
import { AboutTemplate } from '@/components/marketing/templates/AboutTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/quienes-somos', ca: '/ca/qui-som' },
  title: 'Qui som | RY Forest',
  description:
    'RY Forest és una empresa de serveis forestals amb seu a Vilablareix (Girona), especialitzada en desbrossament, tala, esporga i prevenció d\'incendis forestals.',
})

export default function QuiSomPage() {
  return <AboutTemplate lang="ca" />
}
