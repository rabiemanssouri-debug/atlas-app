import type { Metadata } from 'next'
import { SITE_URL } from '@/content/site'
import type { Lang } from '@/types/marketing'

export function buildMetadata({
  lang,
  paths,
  title,
  description,
}: {
  lang: Lang
  /** Rutas absolutas (con barra inicial) de esta misma página en cada idioma. */
  paths: { es: string; ca: string }
  title: string
  description: string
}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}${paths[lang]}`,
      languages: {
        es: `${SITE_URL}${paths.es}`,
        ca: `${SITE_URL}${paths.ca}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${paths[lang]}`,
      siteName: 'RY Forest',
      locale: lang === 'es' ? 'es_ES' : 'ca_ES',
      type: 'website',
    },
  }
}
