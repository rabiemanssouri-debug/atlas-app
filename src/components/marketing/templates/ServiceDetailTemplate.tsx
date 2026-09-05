import Link from 'next/link'
import { JsonLd } from '../JsonLd'
import { Breadcrumbs } from '../Breadcrumbs'
import { ContentSections } from '../ContentSections'
import { FaqAccordion } from '../FaqAccordion'
import { CtaSection } from '../CtaSection'
import { ServiceIcon } from '../icon-map'
import { getServiceById, SERVICES } from '@/content/services'
import { UI, SITE_URL } from '@/content/site'
import { serviceSchema, faqPageSchema } from '@/lib/schema'
import type { Lang, ServiceContent } from '@/types/marketing'

export function ServiceDetailTemplate({ lang, service }: { lang: Lang; service: ServiceContent }) {
  const ui = UI[lang]
  const related = service.related.map(getServiceById).filter(Boolean) as ServiceContent[]

  return (
    <>
      <JsonLd data={serviceSchema(lang, service)} />
      <JsonLd data={faqPageSchema(service.faqs[lang])} />

      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: lang === 'es' ? 'Servicios' : 'Serveis', href: ui.servicesHref },
          { name: service.shortTitle[lang], href: `${ui.servicesHref}/${service.slug[lang]}` },
        ]}
      />

      <header className="mx-auto max-w-3xl px-4 pb-2 pt-8 sm:px-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-800">
          <ServiceIcon name={service.icon} className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-3xl font-bold text-zinc-900 sm:text-4xl">{service.title[lang]}</h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600">{service.aeoAnswer[lang]}</p>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <ContentSections sections={service.sections[lang]} />

        {service.normativa && (
          <div className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-6">
            <h2 className="text-lg font-bold text-amber-900">{service.normativa[lang].heading}</h2>
            {service.normativa[lang].paragraphs?.map((p, i) => (
              <p key={i} className="mt-2 text-sm leading-relaxed text-amber-900/90">
                {p}
              </p>
            ))}
          </div>
        )}

        <div className="mt-10">
          <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">{service.pricing[lang].heading}</h2>
          {service.pricing[lang].paragraphs?.map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-zinc-600">
              {p}
            </p>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">{ui.faqTitle}</h2>
          <div className="mt-5">
            <FaqAccordion items={service.faqs[lang]} />
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-14 border-t border-[var(--color-border)] pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              {ui.relatedServices}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((r) => (
                <li key={r.id}>
                  <Link
                    href={`${ui.servicesHref}/${r.slug[lang]}`}
                    className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-zinc-700 hover:border-green-800 hover:text-green-800"
                  >
                    {r.shortTitle[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <CtaSection
        lang={lang}
        title={ui.ctaQuote}
        subtitle={
          lang === 'es'
            ? `Cuéntanos qué necesitas y te enviamos un presupuesto sin compromiso para ${service.shortTitle.es.toLowerCase()}.`
            : `Explica'ns què necessites i t'enviem un pressupost sense compromís per a ${service.shortTitle.ca.toLowerCase()}.`
        }
        serviceName={service.shortTitle[lang]}
      />
    </>
  )
}

export function allServiceParams(lang: Lang) {
  return SERVICES.map((s) => ({ slug: s.slug[lang] }))
}
