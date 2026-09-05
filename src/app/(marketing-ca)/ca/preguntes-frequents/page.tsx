import type { Metadata } from 'next'
import { FaqTemplate } from '@/components/marketing/templates/FaqTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/faq', ca: '/ca/preguntes-frequents' },
  title: 'Preguntes freqüents | RY Forest',
  description:
    'Resolem els dubtes més habituals sobre desbrossament, tala, esporga, franja de prevenció d\'incendis i altres serveis forestals a Girona.',
})

export default function PreguntesFrequentsPage() {
  return <FaqTemplate lang="ca" />
}
