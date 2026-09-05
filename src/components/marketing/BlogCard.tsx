import Link from 'next/link'
import { CalendarDays, ArrowRight } from 'lucide-react'
import { UI } from '@/content/site'
import type { BlogPost, Lang } from '@/types/marketing'
import { formatDateLong } from '@/lib/utils'

export function BlogCard({ lang, post }: { lang: Lang; post: BlogPost }) {
  const ui = UI[lang]
  return (
    <Link
      href={`${ui.blogHref}/${post.slug[lang]}`}
      className="group flex flex-col rounded-xl border border-[var(--color-border)] bg-white p-6 transition-shadow hover:shadow-md"
    >
      <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
        <CalendarDays className="h-3.5 w-3.5" />
        {formatDateLong(post.date)}
      </span>
      <h3 className="mt-3 text-base font-semibold leading-snug text-zinc-900">{post.title[lang]}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{post.metaDescription[lang]}</p>
      <span className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-green-800">
        {ui.readMore}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
