import type { Metadata } from 'next'
import { FaqTemplate } from '@/components/marketing/templates/FaqTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/faq', ca: '/ca/preguntes-frequents' },
  title: 'Preguntas frecuentes | RY Forest',
  description:
    'Resolvemos las dudas más habituales sobre desbroce, tala, poda, franja de prevención de incendios y otros servicios forestales en Girona.',
})

export default function FaqPage() {
  return <FaqTemplate lang="es" />
}
