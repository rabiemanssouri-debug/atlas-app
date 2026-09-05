import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/content/site'
import { SERVICES } from '@/content/services'
import { BLOG_POSTS } from '@/content/blog'

const STATIC_PATHS: { es: string; ca: string }[] = [
  { es: '/', ca: '/ca' },
  { es: '/servicios', ca: '/ca/serveis' },
  { es: '/quienes-somos', ca: '/ca/qui-som' },
  { es: '/casos-de-exito', ca: '/ca/casos-dexit' },
  { es: '/blog', ca: '/ca/blog' },
  { es: '/faq', ca: '/ca/preguntes-frequents' },
  { es: '/contacto', ca: '/ca/contacte' },
  { es: '/aviso-legal', ca: '/ca/avis-legal' },
  { es: '/politica-de-privacidad', ca: '/ca/politica-de-privacitat' },
  { es: '/politica-de-cookies', ca: '/ca/politica-de-cookies' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const { es, ca } of STATIC_PATHS) {
    entries.push({
      url: `${SITE_URL}${es}`,
      alternates: { languages: { es: `${SITE_URL}${es}`, ca: `${SITE_URL}${ca}` } },
    })
    entries.push({
      url: `${SITE_URL}${ca}`,
      alternates: { languages: { es: `${SITE_URL}${es}`, ca: `${SITE_URL}${ca}` } },
    })
  }

  for (const s of SERVICES) {
    const es = `/servicios/${s.slug.es}`
    const ca = `/ca/serveis/${s.slug.ca}`
    entries.push({ url: `${SITE_URL}${es}`, alternates: { languages: { es: `${SITE_URL}${es}`, ca: `${SITE_URL}${ca}` } } })
    entries.push({ url: `${SITE_URL}${ca}`, alternates: { languages: { es: `${SITE_URL}${es}`, ca: `${SITE_URL}${ca}` } } })
  }

  for (const p of BLOG_POSTS) {
    const es = `/blog/${p.slug.es}`
    const ca = `/ca/blog/${p.slug.ca}`
    entries.push({
      url: `${SITE_URL}${es}`,
      lastModified: p.date,
      alternates: { languages: { es: `${SITE_URL}${es}`, ca: `${SITE_URL}${ca}` } },
    })
    entries.push({
      url: `${SITE_URL}${ca}`,
      lastModified: p.date,
      alternates: { languages: { es: `${SITE_URL}${es}`, ca: `${SITE_URL}${ca}` } },
    })
  }

  return entries
}
