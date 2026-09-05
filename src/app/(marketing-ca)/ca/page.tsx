import type { Metadata } from 'next'
import { HomeTemplate } from '@/components/marketing/templates/HomeTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/', ca: '/ca' },
  title: 'Serveis forestals i jardineria a Girona | RY Forest',
  description:
    'Experts en desbrossament, tala controlada i esporga d\'arbres a tota la província de Girona. Complim la normativa de prevenció d\'incendis. Pressupost gratuït.',
})

export default function HomePageCa() {
  return <HomeTemplate lang="ca" />
}
