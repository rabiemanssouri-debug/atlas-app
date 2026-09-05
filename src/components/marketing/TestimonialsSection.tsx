import { Quote } from 'lucide-react'
import { TESTIMONIALS, TESTIMONIALS_ARE_PLACEHOLDER } from '@/content/testimonials'
import type { Lang } from '@/types/marketing'

export function TestimonialsSection({ lang }: { lang: Lang }) {
  const title = lang === 'es' ? 'Lo que dicen nuestros clientes' : 'El que diuen els nostres clients'
  const placeholderNote =
    lang === 'es'
      ? 'Reseñas de ejemplo — se sustituirán por opiniones reales de Google una vez publicadas.'
      : 'Ressenyes d\'exemple — se substituiran per opinions reals de Google un cop publicades.'

  return (
    <section className="bg-zinc-50 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-zinc-900 sm:text-3xl">{title}</h2>
        {TESTIMONIALS_ARE_PLACEHOLDER && (
          <p className="mx-auto mt-2 max-w-xl text-center text-xs text-zinc-500">{placeholderNote}</p>
        )}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.initials + t.serviceId} className="rounded-xl border border-[var(--color-border)] bg-white p-6">
              <Quote className="h-6 w-6 text-green-700" strokeWidth={1.5} />
              <blockquote className="mt-3 text-sm italic leading-relaxed text-zinc-600">
                {t.quote[lang]}
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-zinc-900">
                {t.initials} <span className="font-normal text-zinc-500">— {t.location[lang]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
