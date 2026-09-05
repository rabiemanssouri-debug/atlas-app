import Link from 'next/link'
import { CalendarDays, Clock3 } from 'lucide-react'
import { JsonLd } from '../JsonLd'
import { Breadcrumbs } from '../Breadcrumbs'
import { ContentSections } from '../ContentSections'
import { FaqAccordion } from '../FaqAccordion'
import { CtaSection } from '../CtaSection'
import { getServiceById } from '@/content/services'
import { BLOG_POSTS } from '@/content/blog'
import { UI, SITE_URL, CONTACT } from '@/content/site'
import { articleSchema, faqPageSchema } from '@/lib/schema'
import { formatDateLong } from '@/lib/utils'
import type { BlogPost, Lang } from '@/types/marketing'

export function BlogPostTemplate({ lang, post }: { lang: Lang; post: BlogPost }) {
  const ui = UI[lang]
  const url = `${SITE_URL}${ui.blogHref}/${post.slug[lang]}`
  const related = post.relatedServiceIds.map(getServiceById).filter(Boolean)

  return (
    <>
      <JsonLd data={articleSchema(lang, post, url)} />
      <JsonLd data={faqPageSchema(post.faqs[lang])} />

      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: 'Blog', href: ui.blogHref },
          { name: post.title[lang], href: `${ui.blogHref}/${post.slug[lang]}` },
        ]}
      />

      <header className="mx-auto max-w-3xl px-4 pb-2 pt-8 sm:px-6">
        <div className="flex items-center gap-4 text-xs text-zinc-500">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5" /> {formatDateLong(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5" /> {post.readingMinutes} min
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-bold text-zinc-900 sm:text-4xl">{post.title[lang]}</h1>
        <p className="mt-4 text-lg leading-relaxed text-zinc-600">{post.aeoAnswer[lang]}</p>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <ContentSections sections={post.sections[lang]} />

        <div className="mt-14">
          <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">{ui.faqTitle}</h2>
          <div className="mt-5">
            <FaqAccordion items={post.faqs[lang]} />
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-14 border-t border-[var(--color-border)] pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
              {ui.relatedServices}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map(
                (r) =>
                  r && (
                    <li key={r.id}>
                      <Link
                        href={`${ui.servicesHref}/${r.slug[lang]}`}
                        className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-zinc-700 hover:border-green-800 hover:text-green-800"
                      >
                        {r.shortTitle[lang]}
                      </Link>
                    </li>
                  )
              )}
            </ul>
          </div>
        )}
      </article>

      <CtaSection
        lang={lang}
        title={lang === 'es' ? '¿Necesitas ayuda con tu finca o jardín en Girona?' : 'Necessites ajuda amb la teva finca o jardí a Girona?'}
        subtitle={
          lang === 'es'
            ? `Llama o escribe por WhatsApp al ${CONTACT.phone1} / ${CONTACT.phone2}, o escríbenos a ${CONTACT.email}.`
            : `Truca o escriu per WhatsApp al ${CONTACT.phone1} / ${CONTACT.phone2}, o escriu-nos a ${CONTACT.email}.`
        }
      />
    </>
  )
}

export function allBlogParams(lang: Lang) {
  return BLOG_POSTS.map((p) => ({ slug: p.slug[lang] }))
}
