import type { Metadata } from 'next'
import { BlogListTemplate } from '@/components/marketing/templates/BlogListTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/blog', ca: '/ca/blog' },
  title: 'Blog | RY Forest',
  description:
    'Guías sobre normativa de prevención de incendios, desbroce, tala y mantenimiento de fincas y jardines en la provincia de Girona.',
})

export default function BlogPage() {
  return <BlogListTemplate lang="es" />
}
