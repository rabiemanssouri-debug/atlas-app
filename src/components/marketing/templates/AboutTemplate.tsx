import { ShieldCheck, HardHat, Leaf, Handshake, Wrench, Clock3, FileCheck2, Users } from 'lucide-react'
import { Breadcrumbs } from '../Breadcrumbs'
import { CtaSection } from '../CtaSection'
import { JsonLd } from '../JsonLd'
import { ImageBlock } from '../ImageBlock'
import { UI, SITE_URL, CONTACT, BRAND } from '@/content/site'
import type { Lang } from '@/types/marketing'

// TODO (RY Forest): completar con datos reales de la empresa —año de inicio de
// actividad, nombre y foto del responsable/equipo, y certificaciones concretas
// (poda en altura, PRL, manejo de maquinaria)— para reforzar E-E-A-T en cuanto
// estén disponibles.

const COPY: Record<
  Lang,
  {
    h1: string
    intro: string
    historyTitle: string
    historyText: string
    valuesTitle: string
    values: { icon: typeof ShieldCheck; title: string; text: string }[]
    diffTitle: string
    diffs: { icon: typeof ShieldCheck; title: string; text: string }[]
    insuranceTitle: string
    insuranceText: string
    ctaTitle: string
    ctaSubtitle: string
  }
> = {
  es: {
    h1: 'Quiénes somos',
    intro:
      'RY Forest es una empresa de servicios forestales y jardinería con base en el polígono industrial de Vilablareix (Girona), especializada en desbroce, tala controlada, poda en altura y prevención de incendios forestales en toda la provincia.',
    historyTitle: 'Nuestro enfoque',
    historyText:
      'Trabajamos cada finca como si fuera nuestra: con maquinaria adecuada al terreno, personal formado en trabajos forestales y en altura, y un conocimiento detallado de la normativa de prevención de incendios de la Generalitat de Catalunya, que aplicamos en cada trabajo que ejecutamos en la provincia de Girona.',
    valuesTitle: 'Nuestros valores',
    values: [
      { icon: ShieldCheck, title: 'Seguridad', text: 'Priorizamos la seguridad del equipo, de los clientes y de las fincas en cada trabajo, especialmente en tala y poda en altura.' },
      { icon: Leaf, title: 'Respeto al medio ambiente', text: 'Gestionamos los residuos vegetales de forma responsable, priorizando el triturado y el aprovechamiento como biomasa.' },
      { icon: Handshake, title: 'Trato cercano', text: 'Explicamos con claridad cada trabajo y su presupuesto, sin tecnicismos innecesarios ni sorpresas de última hora.' },
      { icon: Clock3, title: 'Puntualidad', text: 'Cumplimos los plazos acordados y avisamos con antelación ante cualquier imprevisto.' },
    ],
    diffTitle: 'Qué nos diferencia',
    diffs: [
      { icon: Wrench, title: 'Maquinaria adaptada a cada terreno', text: 'Desde desbrozadoras manuales hasta retroexcavadora con cabezal forestal, según lo que necesite tu finca.' },
      { icon: FileCheck2, title: 'Conocimiento de la normativa catalana', text: 'Aplicamos la normativa de prevención de incendios y de tala de la Generalitat en cada proyecto.' },
      { icon: HardHat, title: 'Presupuestos claros y sin sorpresas', text: 'Visitamos la finca antes de presupuestar y detallamos exactamente qué incluye cada trabajo.' },
    ],
    insuranceTitle: 'Seguro de responsabilidad civil',
    insuranceText:
      'Nuestros trabajos forestales están cubiertos por un seguro de responsabilidad civil, algo especialmente relevante en tareas de riesgo como la tala controlada o la poda en altura.',
    ctaTitle: '¿Quieres que cuidemos tu finca o jardín?',
    ctaSubtitle: 'Cuéntanos tu proyecto y te damos un presupuesto sin compromiso.',
  },
  ca: {
    h1: 'Qui som',
    intro:
      'RY Forest és una empresa de serveis forestals i jardineria amb seu al polígon industrial de Vilablareix (Girona), especialitzada en desbrossament, tala controlada, esporga en alçada i prevenció d\'incendis forestals a tota la província.',
    historyTitle: 'El nostre enfocament',
    historyText:
      'Treballem cada finca com si fos nostra: amb maquinària adequada al terreny, personal format en treballs forestals i en alçada, i un coneixement detallat de la normativa de prevenció d\'incendis de la Generalitat de Catalunya, que apliquem a cada feina que executem a la província de Girona.',
    valuesTitle: 'Els nostres valors',
    values: [
      { icon: ShieldCheck, title: 'Seguretat', text: 'Prioritzem la seguretat de l\'equip, dels clients i de les finques en cada feina, especialment en tala i esporga en alçada.' },
      { icon: Leaf, title: 'Respecte pel medi ambient', text: 'Gestionem els residus vegetals de manera responsable, prioritzant el triturat i l\'aprofitament com a biomassa.' },
      { icon: Handshake, title: 'Tracte proper', text: 'Expliquem amb claredat cada feina i el seu pressupost, sense tecnicismes innecessaris ni sorpreses d\'última hora.' },
      { icon: Clock3, title: 'Puntualitat', text: 'Complim els terminis acordats i avisem amb antelació davant qualsevol imprevist.' },
    ],
    diffTitle: 'Què ens diferencia',
    diffs: [
      { icon: Wrench, title: 'Maquinària adaptada a cada terreny', text: 'Des de desbrossadores manuals fins a retroexcavadora amb capçal forestal, segons el que necessiti la teva finca.' },
      { icon: FileCheck2, title: 'Coneixement de la normativa catalana', text: 'Apliquem la normativa de prevenció d\'incendis i de tala de la Generalitat a cada projecte.' },
      { icon: HardHat, title: 'Pressupostos clars i sense sorpreses', text: 'Visitem la finca abans de pressupostar i detallem exactament què inclou cada feina.' },
    ],
    insuranceTitle: 'Assegurança de responsabilitat civil',
    insuranceText:
      'Les nostres feines forestals estan cobertes per una assegurança de responsabilitat civil, especialment rellevant en tasques de risc com la tala controlada o l\'esporga en alçada.',
    ctaTitle: 'Vols que cuidem la teva finca o jardí?',
    ctaSubtitle: 'Explica\'ns el teu projecte i et donem un pressupost sense compromís.',
  },
}

export function AboutTemplate({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const ui = UI[lang]

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: BRAND.name,
          url: SITE_URL,
          email: CONTACT.email,
          telephone: CONTACT.phone1E164,
          address: {
            '@type': 'PostalAddress',
            streetAddress: CONTACT.addressLine,
            addressLocality: CONTACT.city,
            addressRegion: CONTACT.province,
            addressCountry: 'ES',
          },
        }}
      />

      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: t.h1, href: ui.aboutHref },
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
        <ImageBlock icon={Users} seedKey="quienes-somos" className="h-48 rounded-xl sm:h-56" />
      </div>

      <header className="mx-auto max-w-3xl px-4 pb-2 pt-6 sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{t.h1}</h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600">{t.intro}</p>
      </header>

      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">{t.historyTitle}</h2>
        <p className="mt-3 leading-relaxed text-zinc-600">{t.historyText}</p>

        <h2 className="mt-12 text-xl font-bold text-zinc-900 sm:text-2xl">{t.valuesTitle}</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {t.values.map((v) => (
            <div key={v.title} className="rounded-xl border border-[var(--color-border)] bg-white p-5">
              <v.icon className="h-5 w-5 text-green-800" strokeWidth={1.8} />
              <h3 className="mt-3 font-semibold text-zinc-900">{v.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{v.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 text-xl font-bold text-zinc-900 sm:text-2xl">{t.diffTitle}</h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {t.diffs.map((v) => (
            <div key={v.title} className="rounded-xl border border-[var(--color-border)] bg-white p-5">
              <v.icon className="h-5 w-5 text-green-800" strokeWidth={1.8} />
              <h3 className="mt-3 font-semibold text-zinc-900">{v.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{v.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-green-200 bg-green-50 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-green-900">
            <ShieldCheck className="h-5 w-5" /> {t.insuranceTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-green-900/90">{t.insuranceText}</p>
        </div>
      </section>

      <CtaSection lang={lang} title={t.ctaTitle} subtitle={t.ctaSubtitle} />
    </>
  )
}
