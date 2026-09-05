import type { Lang, Localized } from '@/types/marketing'

// TODO (RY Forest): actualizar con el dominio definitivo cuando se contrate.
export const SITE_URL = 'https://www.ryforest.es'

export const BRAND = {
  name: 'RY Forest',
  legalNamePlaceholder: '[Razón social / NIF de RY Forest — a completar por la empresa]',
}

export const CONTACT = {
  phone1: '631 619 151',
  phone1E164: '+34631619151',
  phone1Href: 'tel:+34631619151',
  whatsapp1: 'https://wa.me/34631619151',
  phone2: '666 806 018',
  phone2E164: '+34666806018',
  phone2Href: 'tel:+34666806018',
  whatsapp2: 'https://wa.me/34666806018',
  email: 'contac.forest@gmail.com',
  emailHref: 'mailto:contac.forest@gmail.com',
  addressLine: 'Polígono Industrial de Vilablareix',
  city: 'Vilablareix',
  province: 'Girona',
  region: 'Catalunya',
  country: 'España',
  postalCodePlaceholder: '17181',
} as const

export function whatsappHref(lang: Lang, service?: string) {
  const messages: Localized = {
    es: `Hola, me interesa un presupuesto para ${service ?? 'un trabajo forestal/jardín'} en Girona.`,
    ca: `Hola, m'interessa un pressupost per a ${service ?? 'una feina forestal/jardí'} a Girona.`,
  }
  return `${CONTACT.whatsapp1}?text=${encodeURIComponent(messages[lang])}`
}

export const COMARCAS: Localized<string[]> = {
  es: [
    'Gironès (Girona capital, Vilablareix, Fornells de la Selva, Sant Gregori)',
    'Costa Brava (Palamós, Sant Feliu de Guíxols, Roses, Begur, Palafrugell)',
    'La Selva (Cassà de la Selva, Llagostera, Santa Cristina d\'Aro, Sils)',
    'Pla de l\'Estany (Banyoles, Cornellà del Terri)',
    'La Garrotxa (Olot, Besalú)',
    'Alt Empordà (Figueres, Castelló d\'Empúries)',
    'Baix Empordà (La Bisbal d\'Empordà)',
    'Ripollès (Ripoll, Camprodon)',
  ],
  ca: [
    'Gironès (Girona ciutat, Vilablareix, Fornells de la Selva, Sant Gregori)',
    'Costa Brava (Palamós, Sant Feliu de Guíxols, Roses, Begur, Palafrugell)',
    'La Selva (Cassà de la Selva, Llagostera, Santa Cristina d\'Aro, Sils)',
    'Pla de l\'Estany (Banyoles, Cornellà del Terri)',
    'La Garrotxa (Olot, Besalú)',
    'Alt Empordà (Figueres, Castelló d\'Empúries)',
    'Baix Empordà (La Bisbal d\'Empordà)',
    'Ripollès (Ripoll, Camprodon)',
  ],
}

export const TRUST_BULLETS: Localized<string[]> = {
  es: [
    'Especialistas en desbroce, tala y poda en toda la provincia de Girona',
    'Seguro de responsabilidad civil para trabajos forestales',
    'Personal formado en poda y trabajos en altura',
    'Conocimiento detallado de la normativa de prevención de incendios de la Generalitat de Catalunya',
  ],
  ca: [
    'Especialistes en desbrossament, tala i esporga a tota la província de Girona',
    'Assegurança de responsabilitat civil per a treballs forestals',
    'Personal format en esporga i treballs en alçada',
    'Coneixement detallat de la normativa de prevenció d\'incendis de la Generalitat de Catalunya',
  ],
}

export const NAV: Localized<{ label: string; href: string }[]> = {
  es: [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/servicios' },
    { label: 'Quiénes somos', href: '/quienes-somos' },
    { label: 'Casos de éxito', href: '/casos-de-exito' },
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contacto', href: '/contacto' },
  ],
  ca: [
    { label: 'Inici', href: '/ca' },
    { label: 'Serveis', href: '/ca/serveis' },
    { label: 'Qui som', href: '/ca/qui-som' },
    { label: 'Casos d\'èxit', href: '/ca/casos-dexit' },
    { label: 'Blog', href: '/ca/blog' },
    { label: 'Preguntes freqüents', href: '/ca/preguntes-frequents' },
    { label: 'Contacte', href: '/ca/contacte' },
  ],
}

export const LEGAL_LINKS: Localized<{ label: string; href: string }[]> = {
  es: [
    { label: 'Aviso legal', href: '/aviso-legal' },
    { label: 'Política de privacidad', href: '/politica-de-privacidad' },
    { label: 'Política de cookies', href: '/politica-de-cookies' },
  ],
  ca: [
    { label: 'Avís legal', href: '/ca/avis-legal' },
    { label: 'Política de privacitat', href: '/ca/politica-de-privacitat' },
    { label: 'Política de cookies', href: '/ca/politica-de-cookies' },
  ],
}

export const UI: Localized<Record<string, string>> = {
  es: {
    homeHref: '/',
    servicesHref: '/servicios',
    contactHref: '/contacto',
    blogHref: '/blog',
    faqHref: '/faq',
    aboutHref: '/quienes-somos',
    projectsHref: '/casos-de-exito',
    langSwitchHref: '/ca',
    langSwitchLabel: 'CA',
    ctaQuote: 'Pide tu presupuesto gratis',
    ctaCall: 'Llama ahora',
    ctaWhatsapp: 'Escríbenos por WhatsApp',
    ctaSeeMore: 'Ver más',
    clientLogin: 'Acceso clientes',
    readMore: 'Leer artículo',
    relatedServices: 'Servicios relacionados',
    relatedArticles: 'Artículos relacionados',
    serviceArea: 'Zona de servicio',
    faqTitle: 'Preguntas frecuentes',
    breadcrumbHome: 'Inicio',
    footerRights: 'Todos los derechos reservados.',
  },
  ca: {
    homeHref: '/ca',
    servicesHref: '/ca/serveis',
    contactHref: '/ca/contacte',
    blogHref: '/ca/blog',
    faqHref: '/ca/preguntes-frequents',
    aboutHref: '/ca/qui-som',
    projectsHref: '/ca/casos-dexit',
    langSwitchHref: '/',
    langSwitchLabel: 'ES',
    ctaQuote: 'Demana el teu pressupost gratuït',
    ctaCall: 'Truca ara',
    ctaWhatsapp: 'Escriu-nos per WhatsApp',
    ctaSeeMore: 'Veure més',
    clientLogin: 'Accés clients',
    readMore: 'Llegir article',
    relatedServices: 'Serveis relacionats',
    relatedArticles: 'Articles relacionats',
    serviceArea: 'Zona de servei',
    faqTitle: 'Preguntes freqüents',
    breadcrumbHome: 'Inici',
    footerRights: 'Tots els drets reservats.',
  },
}
