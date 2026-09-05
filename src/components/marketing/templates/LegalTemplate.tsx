import { Breadcrumbs } from '../Breadcrumbs'
import { ContentSections } from '../ContentSections'
import { UI, SITE_URL } from '@/content/site'
import type { ContentSection, Lang } from '@/types/marketing'

export function LegalTemplate({
  lang,
  title,
  href,
  sections,
}: {
  lang: Lang
  title: string
  href: string
  sections: ContentSection[]
}) {
  const ui = UI[lang]
  return (
    <>
      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: title, href },
        ]}
      />
      <header className="mx-auto max-w-3xl px-4 pb-2 pt-8 sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{title}</h1>
      </header>
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <ContentSections sections={sections} />
      </article>
    </>
  )
}
