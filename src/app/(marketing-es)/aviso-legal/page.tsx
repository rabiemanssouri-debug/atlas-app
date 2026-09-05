import type { Metadata } from 'next'
import { LegalTemplate } from '@/components/marketing/templates/LegalTemplate'
import { AVISO_LEGAL } from '@/content/legal'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/aviso-legal', ca: '/ca/avis-legal' },
  title: 'Aviso legal | RY Forest',
  description: 'Aviso legal del sitio web de RY Forest, servicios forestales y jardinería en Girona.',
})

export default function AvisoLegalPage() {
  return <LegalTemplate lang="es" title="Aviso legal" href="/aviso-legal" sections={AVISO_LEGAL.es} />
}
