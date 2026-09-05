import type { Metadata } from 'next'
import { LegalTemplate } from '@/components/marketing/templates/LegalTemplate'
import { AVISO_LEGAL } from '@/content/legal'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/aviso-legal', ca: '/ca/avis-legal' },
  title: 'Avís legal | RY Forest',
  description: 'Avís legal del lloc web de RY Forest, serveis forestals i jardineria a Girona.',
})

export default function AvisLegalPage() {
  return <LegalTemplate lang="ca" title="Avís legal" href="/ca/avis-legal" sections={AVISO_LEGAL.ca} />
}
