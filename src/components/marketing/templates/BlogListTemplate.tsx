import { Breadcrumbs } from '../Breadcrumbs'
import { BlogCard } from '../BlogCard'
import { BLOG_POSTS } from '@/content/blog'
import { UI, SITE_URL } from '@/content/site'
import type { Lang } from '@/types/marketing'

const COPY: Record<Lang, { h1: string; intro: string }> = {
  es: {
    h1: 'Blog de RY Forest',
    intro:
      'Guías y artículos sobre normativa, desbroce, tala, poda y mantenimiento de fincas y jardines en la provincia de Girona.',
  },
  ca: {
    h1: 'Blog de RY Forest',
    intro:
      'Guies i articles sobre normativa, desbrossament, tala, esporga i manteniment de finques i jardins a la província de Girona.',
  },
}

export function BlogListTemplate({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const ui = UI[lang]

  return (
    <>
      <Breadcrumbs
        siteUrl={SITE_URL}
        items={[
          { name: lang === 'es' ? 'Inicio' : 'Inici', href: ui.homeHref },
          { name: 'Blog', href: ui.blogHref },
        ]}
      />

      <header className="mx-auto max-w-3xl px-4 pb-2 pt-8 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-zinc-900 sm:text-4xl">{t.h1}</h1>
        <p className="mt-4 text-zinc-600">{t.intro}</p>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((p) => (
            <BlogCard key={p.id} lang={lang} post={p} />
          ))}
        </div>
      </section>
    </>
  )
}
