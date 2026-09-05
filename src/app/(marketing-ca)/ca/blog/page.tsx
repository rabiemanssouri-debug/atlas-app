import type { Metadata } from 'next'
import { BlogListTemplate } from '@/components/marketing/templates/BlogListTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/blog', ca: '/ca/blog' },
  title: 'Blog | RY Forest',
  description:
    'Guies sobre normativa de prevenció d\'incendis, desbrossament, tala i manteniment de finques i jardins a la província de Girona.',
})

export default function BlogPageCa() {
  return <BlogListTemplate lang="ca" />
}
