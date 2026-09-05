import type { Metadata } from 'next'
import { ContactTemplate } from '@/components/marketing/templates/ContactTemplate'
import { buildMetadata } from '@/lib/seo'

export const metadata: Metadata = buildMetadata({
  lang: 'es',
  paths: { es: '/contacto', ca: '/ca/contacte' },
  title: 'Contacto | RY Forest',
  description:
    'Pide tu presupuesto gratis para desbroce, tala, poda o jardinería en Girona. Llama, escribe por WhatsApp o rellena el formulario.',
})

export default function ContactoPage() {
  return <ContactTemplate lang="es" />
}
