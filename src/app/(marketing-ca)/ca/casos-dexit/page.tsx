import type { Metadata } from 'next'
import { ProjectsTemplate } from '@/components/marketing/templates/ProjectsTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/casos-de-exito', ca: '/ca/casos-dexit' },
  title: 'Casos d\'èxit | RY Forest',
  description:
    'Descobreix projectes reals de desbrossament, tala, esporga i franges de prevenció d\'incendis fets per RY Forest a la província de Girona.',
})

export default function CasosDexitPage() {
  return <ProjectsTemplate lang="ca" />
}
