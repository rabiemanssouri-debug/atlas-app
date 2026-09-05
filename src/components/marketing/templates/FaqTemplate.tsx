import { JsonLd } from '../JsonLd'
import { Breadcrumbs } from '../Breadcrumbs'
import { FaqAccordion } from '../FaqAccordion'
import { CtaSection } from '../CtaSection'
import { GENERAL_FAQS } from '@/content/faq-general'
import { UI, SITE_URL } from '@/content/site'
import { faqPageSchema } from '@/lib/schema'
import type { Lang } from '@/types/marketing'

const COPY: Record<Lang, { h1: string; intro: string; ctaTitle: string; ctaSubtitle: string }> = {
  es: {
    h1: 'Preguntas frecuentes',
    intro:
      'Resolvemos las dudas más habituales sobre nuestros servicios forestales y de jardinería en la provincia de Girona. Si no encuentras respuesta a tu pregunta, contáctanos directamente.',
    ctaTitle: '¿Tienes otra pregunta?',
    ctaSubtitle: 'Escríbenos y te respondemos lo antes posible.',
  },
  ca: {
    h1: 'Preguntes freqüents',
    intro:
      'Resolem els dubtes més habituals sobre els nostres serveis forestals i de jardineria a la província de Girona. Si no trobes resposta a la teva pregunta, contacta\'ns directament.',
    ctaTitle: 'Tens una altra pregunta?',
    ctaSubtitle: 'Escriu-nos i et responem al més aviat possible.',
  },
}

export function FaqTemplate({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const ui = UI[lang]
  const faqs = GENERAL_FAQS.map((f) => ({ q: f.q[lang], a: f.a[lang] }))

  return (
    <>
      <JsonLd data={faqPageSchema(faqs)} />

      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: t.h1, href: ui.faqHref },
        ]}
      />

      <header className="mx-auto max-w-3xl px-4 pb-2 pt-8 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{t.h1}</h1>
        <p className="mt-4 text-zinc-600">{t.intro}</p>
      </header>

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <FaqAccordion items={faqs} />
      </section>

      <CtaSection lang={lang} title={t.ctaTitle} subtitle={t.ctaSubtitle} />
    </>
  )
}
