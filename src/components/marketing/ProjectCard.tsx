import { getServiceById } from '@/content/services'
import { ImageBlock } from './ImageBlock'
import type { Lang, ProjectCase } from '@/types/marketing'

export function ProjectCard({ lang, project }: { lang: Lang; project: ProjectCase }) {
  const service = getServiceById(project.serviceId)
  const labels =
    lang === 'es'
      ? { challenge: 'Reto', solution: 'Solución', result: 'Resultado' }
      : { challenge: 'Repte', solution: 'Solució', result: 'Resultat' }

  return (
    <article className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white">
      <ImageBlock iconName={service?.icon} seedKey={project.id} className="h-40" />
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-green-800">
          {project.location[lang]}
        </p>
        <h3 className="mt-1.5 text-base font-semibold text-zinc-900">{project.title[lang]}</h3>
        <dl className="mt-4 space-y-3 text-sm">
          <div>
            <dt className="font-semibold text-zinc-700">{labels.challenge}</dt>
            <dd className="mt-0.5 text-zinc-600">{project.challenge[lang]}</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-700">{labels.solution}</dt>
            <dd className="mt-0.5 text-zinc-600">{project.solution[lang]}</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-700">{labels.result}</dt>
            <dd className="mt-0.5 text-zinc-600">{project.result[lang]}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
