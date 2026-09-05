import { MapPin } from 'lucide-react'
import { COMARCAS } from '@/content/site'
import type { Lang } from '@/types/marketing'

export function ServiceAreaSection({ lang }: { lang: Lang }) {
  const title = lang === 'es' ? 'Zona de servicio' : 'Zona de servei'
  const text =
    lang === 'es'
      ? 'Trabajamos en toda la provincia de Girona: desde la Costa Brava hasta el Ripollès, pasando por el Pla de l\'Estany y La Garrotxa.'
      : 'Treballem a tota la província de Girona: des de la Costa Brava fins al Ripollès, passant pel Pla de l\'Estany i La Garrotxa.'

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-zinc-600">{text}</p>
      </div>
      <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
        {COMARCAS[lang].map((c) => (
          <div key={c} className="flex items-start gap-2 rounded-lg border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-zinc-700">
            <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-800" strokeWidth={1.8} />
            {c}
          </div>
        ))}
      </div>
    </section>
  )
}
