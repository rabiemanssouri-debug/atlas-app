import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServiceDetailTemplate } from '@/components/marketing/templates/ServiceDetailTemplate'
import { SERVICES, getServiceBySlug } from '@/content/services'
import { buildMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug.ca }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug('ca', slug)
  if (!service) return {}
  return buildMetadata({
    lang: 'ca',
    paths: { es: `/servicios/${service.slug.es}`, ca: `/ca/serveis/${service.slug.ca}` },
    title: `${service.title.ca} | RY Forest`,
    description: service.metaDescription.ca,
  })
}

export default async function ServeiPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug('ca', slug)
  if (!service) notFound()
  return <ServiceDetailTemplate lang="ca" service={service} />
}
