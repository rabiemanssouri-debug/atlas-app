import { SITE_URL, CONTACT, BRAND } from '@/content/site'
import type { Lang, FaqItem, ServiceContent, BlogPost } from '@/types/marketing'

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: BRAND.name,
    url: SITE_URL,
    email: CONTACT.email,
    telephone: [CONTACT.phone1E164, CONTACT.phone2E164],
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.addressLine,
      addressLocality: CONTACT.city,
      addressRegion: CONTACT.province,
      addressCountry: 'ES',
    },
  }
}

export function localBusinessSchema(lang: Lang) {
  const description: Record<Lang, string> = {
    es: 'Servicios forestales y jardinería en toda la provincia de Girona: desbroce, tala controlada, poda en altura, franja de prevención de incendios y mantenimiento de zonas verdes.',
    ca: 'Serveis forestals i jardineria a tota la província de Girona: desbrossament, tala controlada, esporga en alçada, franja de prevenció d\'incendis i manteniment de zones verdes.',
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#localbusiness`,
    name: BRAND.name,
    description: description[lang],
    url: SITE_URL,
    telephone: CONTACT.phone1E164,
    email: CONTACT.email,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.addressLine,
      addressLocality: CONTACT.city,
      addressRegion: CONTACT.province,
      postalCode: CONTACT.postalCodePlaceholder,
      addressCountry: 'ES',
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Provincia de Girona',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    sameAs: [],
  }
}

export function faqPageSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function serviceSchema(lang: Lang, service: ServiceContent) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title[lang],
    description: service.metaDescription[lang],
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Provincia de Girona',
    },
    url: `${SITE_URL}${lang === 'ca' ? '/ca' : ''}/${lang === 'ca' ? 'serveis' : 'servicios'}/${service.slug[lang]}`,
  }
}

export function articleSchema(lang: Lang, post: BlogPost, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title[lang],
    description: post.metaDescription[lang],
    datePublished: post.date,
    dateModified: post.date,
    url,
    author: {
      '@type': 'Organization',
      name: BRAND.name,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
