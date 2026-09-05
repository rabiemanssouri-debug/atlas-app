import { Breadcrumbs } from '../Breadcrumbs'
import { ProjectCard } from '../ProjectCard'
import { CtaSection } from '../CtaSection'
import { PROJECTS } from '@/content/projects'
import { UI, SITE_URL } from '@/content/site'
import type { Lang } from '@/types/marketing'

const COPY: Record<Lang, { h1: string; intro: string; ctaTitle: string; ctaSubtitle: string; note: string }> = {
  es: {
    h1: 'Casos de éxito',
    intro:
      'Una muestra de los trabajos forestales y de jardinería que realizamos en fincas, urbanizaciones, empresas y ayuntamientos de la provincia de Girona.',
    ctaTitle: '¿Quieres ser nuestro próximo caso de éxito?',
    ctaSubtitle: 'Cuéntanos tu proyecto y te damos un presupuesto sin compromiso.',
    note: 'Casos representativos del tipo de trabajo que realizamos; se irán ampliando con fotos y testimonios reales de clientes.',
  },
  ca: {
    h1: 'Casos d\'èxit',
    intro:
      'Una mostra dels treballs forestals i de jardineria que fem en finques, urbanitzacions, empreses i ajuntaments de la província de Girona.',
    ctaTitle: 'Vols ser el nostre proper cas d\'èxit?',
    ctaSubtitle: 'Explica\'ns el teu projecte i et donem un pressupost sense compromís.',
    note: 'Casos representatius del tipus de feina que fem; s\'aniran ampliant amb fotos i testimonis reals de clients.',
  },
}

export function ProjectsTemplate({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const ui = UI[lang]

  return (
    <>
      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: t.h1, href: ui.projectsHref },
        ]}
      />

      <header className="mx-auto max-w-3xl px-4 pb-2 pt-8 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{t.h1}</h1>
        <p className="mt-4 text-zinc-600">{t.intro}</p>
        <p className="mt-2 text-xs text-zinc-400">{t.note}</p>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} lang={lang} project={p} />
          ))}
        </div>
      </section>

      <CtaSection lang={lang} title={t.ctaTitle} subtitle={t.ctaSubtitle} />
    </>
  )
}
