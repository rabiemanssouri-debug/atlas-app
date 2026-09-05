import type { Metadata } from 'next'
import { ProjectsTemplate } from '@/components/marketing/templates/ProjectsTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/casos-de-exito', ca: '/ca/casos-dexit' },
  title: 'Casos de éxito | RY Forest',
  description:
    'Descubre proyectos reales de desbroce, tala, poda y franjas de prevención de incendios realizados por RY Forest en la provincia de Girona.',
})

export default function CasosDeExitoPage() {
  return <ProjectsTemplate lang="es" />
}
