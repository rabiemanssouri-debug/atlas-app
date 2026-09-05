import { Header } from '@/components/marketing/Header'
import { Footer } from '@/components/marketing/Footer'
import { WhatsAppFloat } from '@/components/marketing/WhatsAppFloat'
import { CookieBanner } from '@/components/marketing/CookieBanner'
import { JsonLd } from '@/components/marketing/JsonLd'
import { organizationSchema, localBusinessSchema } from '@/lib/schema'

// Layout compartido por todas las páginas públicas de marketing en catalán
// (bajo el prefijo /ca). La versión española usa el layout de (marketing-es).
export default function MarketingCaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={organizationSchema()} />
      <JsonLd data={localBusinessSchema('ca')} />
      <Header lang="ca" />
      <main className="flex-1">{children}</main>
      <Footer lang="ca" />
      <WhatsAppFloat lang="ca" />
      <CookieBanner lang="ca" />
    </div>
  )
}
