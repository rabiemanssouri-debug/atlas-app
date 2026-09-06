// Constructores de datos estructurados schema.org (JSON-LD) para SEO/AEO/GEO.
import { COMARCAS, SITE } from "./data"

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.domain}/#organization`,
    name: SITE.brand,
    url: SITE.domain,
    logo: `${SITE.domain}/logo.png`,
    foundingDate: String(SITE.founded),
    email: SITE.email,
    telephone: SITE.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.addressLine,
      addressLocality: SITE.locality,
      addressRegion: "Girona",
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
  }
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.domain}/#localbusiness`,
    name: SITE.brand,
    image: `${SITE.domain}/logo.png`,
    description:
      "Empresa de servicios forestales y jardinería en Girona: desbroce, tala, poda, franja de prevención de incendios, mantenimiento de jardines y paisajismo en toda la provincia de Girona.",
    url: SITE.domain,
    telephone: SITE.phones[0],
    email: SITE.email,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.addressLine,
      addressLocality: SITE.locality,
      addressRegion: "Girona",
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
    areaServed: COMARCAS.map((c) => ({ "@type": "AdministrativeArea", name: c })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [] as string[],
  }
}

export function serviceSchema({
  name,
  description,
  url,
}: {
  name: string
  description: string
  url: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url,
    provider: { "@id": `${SITE.domain}/#localbusiness` },
    areaServed: COMARCAS.map((c) => ({ "@type": "AdministrativeArea", name: c })),
  }
}

export function faqSchema(items: { pregunta: string; respuesta: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.respuesta,
      },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function articleSchema({
  title,
  description,
  slug,
  datePublished,
}: {
  title: string
  description: string
  slug: string
  datePublished: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: datePublished,
    author: {
      "@type": "Organization",
      name: SITE.brand,
      url: SITE.domain,
    },
    publisher: { "@id": `${SITE.domain}/#organization` },
    mainEntityOfPage: `${SITE.domain}/blog/${slug}`,
  }
}
