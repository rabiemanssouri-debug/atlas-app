import { Header } from '@/components/marketing/Header'
import { Footer } from '@/components/marketing/Footer'
import { WhatsAppFloat } from '@/components/marketing/WhatsAppFloat'
import { CookieBanner } from '@/components/marketing/CookieBanner'
import { JsonLd } from '@/components/marketing/JsonLd'
import { organizationSchema, localBusinessSchema } from '@/lib/schema'

// Layout compartido por todas las páginas públicas de marketing en español
// (rutas sin prefijo de idioma). La versión catalana usa CaMarketingLayout.
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema('es')} />
      <Header lang="es" />
      <main className="flex-1">{children}</main>
      <Footer lang="es" />
      <WhatsAppFloat lang="es" />
      <CookieBanner lang="es" />
    </div>
  )
}
