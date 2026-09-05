// Tipos de contenido para la web pública de RY Forest (ES/CA)

export type Lang = 'es' | 'ca'

export interface Localized<T = string> {
  es: T
  ca: T
}

export interface ContentSubsection {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export interface ContentSection {
  heading: string
  paragraphs?: string[]
  list?: string[]
  subsections?: ContentSubsection[]
}

export interface FaqItem {
  q: string
  a: string
}

export interface ServiceContent {
  id: string
  icon: string
  slug: Localized
  title: Localized
  shortTitle: Localized
  metaDescription: Localized
  cardSummary: Localized
  aeoAnswer: Localized
  sections: Localized<ContentSection[]>
  normativa?: Localized<ContentSection>
  pricing: Localized<ContentSection>
  faqs: Localized<FaqItem[]>
  related: string[]
}

export interface BlogPost {
  id: string
  slug: Localized
  title: Localized
  metaDescription: Localized
  date: string
  readingMinutes: number
  aeoAnswer: Localized
  sections: Localized<ContentSection[]>
  faqs: Localized<FaqItem[]>
  relatedServiceIds: string[]
}

export interface ProjectCase {
  id: string
  serviceId: string
  location: Localized
  title: Localized
  challenge: Localized
  solution: Localized
  result: Localized
}

export interface GeneralFaq {
  q: Localized
  a: Localized
}

export interface Testimonial {
  initials: string
  location: Localized
  serviceId: string
  quote: Localized
}
