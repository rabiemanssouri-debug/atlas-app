import Link from "next/link"
import type { ReactNode } from "react"
import type { BlogPost } from "@/lib/site/data"
import { SITE } from "@/lib/site/data"
import { JsonLd } from "./JsonLd"
import { FaqAccordion, type FaqItem } from "./FaqAccordion"
import { CtaBanner } from "./CtaBanner"
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/site/schema"

export function BlogPostTemplate({
  post,
  respuestaDirecta,
  children,
  faqs,
}: {
  post: BlogPost
  respuestaDirecta: string
  children: ReactNode
  faqs: FaqItem[]
}) {
  const url = `${SITE.domain}/blog/${post.slug}`

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: post.titulo,
            description: post.resumen,
            slug: post.slug,
            datePublished: post.fecha,
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Inicio", url: SITE.domain },
            { name: "Blog", url: `${SITE.domain}/blog` },
            { name: post.titulo, url },
          ]),
        ]}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <Link href="/blog" className="hover:text-white">Blog</Link>
          </nav>
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ry-gold)]">
            {post.categoria}
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-white text-balance">
            {post.titulo}
          </h1>
          <p className="mt-4 max-w-2xl text-white/80 leading-relaxed">{respuestaDirecta}</p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="ry-prose">{children}</div>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-zinc-900">Preguntas frecuentes</h2>
          <div className="mt-4">
            <FaqAccordion items={faqs} />
          </div>
        </section>
      </article>

      <CtaBanner
        title="¿Necesitas ayuda con tu finca o jardín en Girona?"
        subtitle="Pide tu presupuesto sin compromiso."
      />
    </>
  )
}
