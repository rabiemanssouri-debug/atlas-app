import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServiceDetailTemplate } from '@/components/marketing/templates/ServiceDetailTemplate'
import { SERVICES, getServiceBySlug } from '@/content/services'
import { buildMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug.es }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug('es', slug)
  if (!service) return {}
  return buildMetadata({
    lang: 'es',
    paths: { es: `/servicios/${service.slug.es}`, ca: `/ca/serveis/${service.slug.ca}` },
    title: `${service.title.es} | RY Forest`,
    description: service.metaDescription.es,
  })
}

export default async function ServicioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceBySlug('es', slug)
  if (!service) notFound()
  return <ServiceDetailTemplate lang="es" service={service} />
}
