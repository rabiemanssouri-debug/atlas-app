import type { Metadata } from "next"
import Link from "next/link"
import { SITE, BLOG_POSTS } from "@/lib/site/data"
import { formatDateLong } from "@/lib/utils"
import { CtaBanner } from "@/components/site/CtaBanner"
import { JsonLd } from "@/components/site/JsonLd"
import { breadcrumbSchema } from "@/lib/site/schema"

export const metadata: Metadata = {
  title: "Blog forestal",
  description:
    "Artículos sobre normativa de incendios, desbroce, poda y jardinería en Girona, escritos por el equipo de RY Forest.",
  alternates: { canonical: `${SITE.domain}/blog` },
}

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", url: SITE.domain },
          { name: "Blog", url: `${SITE.domain}/blog` },
        ])}
      />

      <section className="bg-[var(--color-ry-green)] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav className="mb-4 text-xs text-white/60">
            <Link href="/" className="hover:text-white">Inicio</Link> ·{" "}
            <span className="text-white/80">Blog</span>
          </nav>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Blog forestal</h1>
          <p className="mt-4 max-w-2xl text-white/80 leading-relaxed">
            Consejos, normativa y guías prácticas para propietarios de fincas y jardines en la
            provincia de Girona, escritos con la experiencia de nuestro equipo sobre el terreno.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-16">
        <div className="flex flex-col gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-xl border border-zinc-200 p-6 hover:border-[var(--color-ry-green)]"
            >
              <div className="flex items-center gap-3 text-xs text-zinc-500">
                <span className="font-semibold uppercase tracking-wide text-[var(--color-ry-gold)]">
                  {post.categoria}
                </span>
                <span>·</span>
                <time dateTime={post.fecha}>{formatDateLong(post.fecha)}</time>
              </div>
              <h2 className="mt-2 text-lg font-semibold text-zinc-900">{post.titulo}</h2>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{post.resumen}</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
