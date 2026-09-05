import Link from 'next/link'
import { Phone, MessageCircle, ShieldCheck, Award, Users, Flame as FlameIcon } from 'lucide-react'
import { SERVICES } from '@/content/services'
import { BLOG_POSTS } from '@/content/blog'
import { CONTACT, UI, TRUST_BULLETS, whatsappHref } from '@/content/site'
import { ServiceCard } from '../ServiceCard'
import { BlogCard } from '../BlogCard'
import { ServiceAreaSection } from '../ServiceAreaSection'
import { TestimonialsSection } from '../TestimonialsSection'
import { ProjectCard } from '../ProjectCard'
import { CtaSection } from '../CtaSection'
import { PROJECTS } from '@/content/projects'
import { PineSkyline } from '../decorative'
import type { Lang } from '@/types/marketing'

const TRUST_ICONS = [ShieldCheck, Award, Users, FlameIcon]

const COPY: Record<Lang, Record<string, string>> = {
  es: {
    h1: 'Servicios forestales y jardinería en Girona',
    subtitle:
      'Expertos en desbroce, tala y poda de árboles en toda la provincia de Girona. Cumplimos la normativa de prevención de incendios y cuidamos tu finca como si fuera nuestra.',
    servicesTitle: 'Nuestros servicios',
    servicesSubtitle: 'Soluciones forestales y de jardinería para fincas, comunidades, empresas y ayuntamientos.',
    projectsTitle: 'Casos de éxito',
    projectsSubtitle: 'Algunos de los trabajos que realizamos en fincas de la provincia de Girona.',
    projectsCta: 'Ver todos los proyectos',
    blogTitle: 'Recursos y guías',
    blogSubtitle: 'Todo lo que debes saber sobre normativa, desbroce, tala y mantenimiento de tu finca en Girona.',
    blogCta: 'Ver todo el blog',
    ctaFinalTitle: '¿Tienes una finca o zona verde en Girona?',
    ctaFinalSubtitle: 'Te ayudamos a dejarla segura, limpia y cuidada. Pide tu presupuesto sin compromiso.',
  },
  ca: {
    h1: 'Serveis forestals i jardineria a Girona',
    subtitle:
      'Experts en desbrossament, tala i esporga d\'arbres a tota la província de Girona. Complim la normativa de prevenció d\'incendis i cuidem la teva finca com si fos nostra.',
    servicesTitle: 'Els nostres serveis',
    servicesSubtitle: 'Solucions forestals i de jardineria per a finques, comunitats, empreses i ajuntaments.',
    projectsTitle: 'Casos d\'èxit',
    projectsSubtitle: 'Alguns dels treballs que fem en finques de la província de Girona.',
    projectsCta: 'Veure tots els projectes',
    blogTitle: 'Recursos i guies',
    blogSubtitle: 'Tot el que has de saber sobre normativa, desbrossament, tala i manteniment de la teva finca a Girona.',
    blogCta: 'Veure tot el blog',
    ctaFinalTitle: 'Tens una finca o zona verda a Girona?',
    ctaFinalSubtitle: 'T\'ajudem a deixar-la segura, neta i cuidada. Demana el teu pressupost sense compromís.',
  },
}

export function HomeTemplate({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const ui = UI[lang]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-gradient-to-b from-green-950 to-green-900 text-white">
        <PineSkyline className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full text-black/15 sm:h-40" />
        <PineSkyline
          count={14}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-green-950/70 sm:h-28"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{t.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-green-100 sm:text-lg">{t.subtitle}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={ui.contactHref}
              className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-green-900 transition-colors hover:bg-green-50"
            >
              {ui.ctaQuote}
            </Link>
            <a
              href={CONTACT.phone1Href}
              className="flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> {ui.ctaCall}
            </a>
            <a
              href={whatsappHref(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" /> {ui.ctaWhatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-[var(--color-border)] bg-white py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {TRUST_BULLETS[lang].map((bullet, i) => {
            const Icon = TRUST_ICONS[i % TRUST_ICONS.length]
            return (
              <div key={bullet} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-800" strokeWidth={1.8} />
                <p className="text-sm text-zinc-700">{bullet}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Servicios */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">{t.servicesTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-zinc-600">{t.servicesSubtitle}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} lang={lang} service={s} />
          ))}
        </div>
      </section>

      <ServiceAreaSection lang={lang} />

      <TestimonialsSection lang={lang} />

      {/* Casos de éxito */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">{t.projectsTitle}</h2>
            <p className="mt-2 max-w-xl text-zinc-600">{t.projectsSubtitle}</p>
          </div>
          <Link href={ui.projectsHref} className="whitespace-nowrap text-sm font-semibold text-green-800 hover:underline">
            {t.projectsCta} →
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.slice(0, 3).map((p) => (
            <ProjectCard key={p.id} lang={lang} project={p} />
          ))}
        </div>
      </section>

      {/* Blog destacado */}
      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">{t.blogTitle}</h2>
              <p className="mt-2 max-w-xl text-zinc-600">{t.blogSubtitle}</p>
            </div>
            <Link href={ui.blogHref} className="whitespace-nowrap text-sm font-semibold text-green-800 hover:underline">
              {t.blogCta} →
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((p) => (
              <BlogCard key={p.id} lang={lang} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection lang={lang} title={t.ctaFinalTitle} subtitle={t.ctaFinalSubtitle} />
    </>
  )
}
