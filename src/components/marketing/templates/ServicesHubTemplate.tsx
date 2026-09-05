import { SERVICES } from '@/content/services'
import { ServiceCard } from '../ServiceCard'
import { ServiceAreaSection } from '../ServiceAreaSection'
import { CtaSection } from '../CtaSection'
import { Breadcrumbs } from '../Breadcrumbs'
import { UI, SITE_URL } from '@/content/site'
import type { Lang } from '@/types/marketing'

const COPY: Record<Lang, { h1: string; intro: string; ctaTitle: string; ctaSubtitle: string; breadcrumb: string }> = {
  es: {
    h1: 'Servicios forestales y de jardinería en Girona',
    intro:
      'En RY Forest ofrecemos un servicio forestal completo para toda la provincia de Girona: desde el desbroce y la tala controlada hasta el mantenimiento de jardines, la franja de prevención de incendios y la gestión de residuos vegetales. Trabajamos con particulares, comunidades de vecinos, empresas y ayuntamientos.',
    ctaTitle: '¿No sabes qué servicio necesitas?',
    ctaSubtitle: 'Cuéntanos tu caso y te recomendamos la mejor solución para tu finca o jardín.',
    breadcrumb: 'Servicios',
  },
  ca: {
    h1: 'Serveis forestals i de jardineria a Girona',
    intro:
      'A RY Forest oferim un servei forestal complet per a tota la província de Girona: des del desbrossament i la tala controlada fins al manteniment de jardins, la franja de prevenció d\'incendis i la gestió de residus vegetals. Treballem amb particulars, comunitats de veïns, empreses i ajuntaments.',
    ctaTitle: 'No saps quin servei necessites?',
    ctaSubtitle: 'Explica\'ns el teu cas i et recomanem la millor solució per a la teva finca o jardí.',
    breadcrumb: 'Serveis',
  },
}

export function ServicesHubTemplate({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const ui = UI[lang]

  return (
    <>
      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: t.breadcrumb, href: ui.servicesHref },
        ]}
      />
      <section className="mx-auto max-w-4xl px-4 pb-4 pt-8 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{t.h1}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-600">{t.intro}</p>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} lang={lang} service={s} />
          ))}
        </div>
      </section>

      <ServiceAreaSection lang={lang} />

      <CtaSection lang={lang} title={t.ctaTitle} subtitle={t.ctaSubtitle} />
    </>
  )
}
