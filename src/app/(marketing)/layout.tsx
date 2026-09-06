import { Header } from "@/components/site/Header"
import { Footer } from "@/components/site/Footer"
import { WhatsAppButton } from "@/components/site/WhatsAppButton"
import { CookieConsent } from "@/components/site/CookieConsent"
import { Analytics } from "@/components/site/Analytics"
import { JsonLd } from "@/components/site/JsonLd"
import { localBusinessSchema, organizationSchema } from "@/lib/site/schema"

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      <JsonLd data={[organizationSchema(), localBusinessSchema()]} />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
      <Analytics />
    </div>
  )
}
