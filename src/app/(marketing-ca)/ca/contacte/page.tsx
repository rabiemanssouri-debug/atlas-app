import type { Metadata } from 'next'
import { ContactTemplate } from '@/components/marketing/templates/ContactTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'ca',
  paths: { es: '/contacto', ca: '/ca/contacte' },
  title: 'Contacte | RY Forest',
  description:
    'Demana el teu pressupost gratuït per a desbrossament, tala, esporga o jardineria a Girona. Truca, escriu per WhatsApp o omple el formulari.',
})

export default function ContactePage() {
  return <ContactTemplate lang="ca" />
}
