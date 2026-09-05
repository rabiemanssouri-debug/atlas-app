import type { ContentSection } from '@/types/marketing'

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <div key={section.heading}>
          <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">{section.heading}</h2>
          {section.paragraphs?.map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-zinc-600">
              {p}
            </p>
          ))}
          {section.list && (
            <ul className="mt-3 space-y-2">
              {section.list.map((item, i) => (
                <li key={i} className="flex gap-2 leading-relaxed text-zinc-600">
                  <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-700" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {section.subsections && (
            <div className="mt-5 space-y-5">
              {section.subsections.map((sub) => (
                <div key={sub.heading}>
                  <h3 className="text-base font-semibold text-zinc-800">{sub.heading}</h3>
                  {sub.paragraphs?.map((p, i) => (
                    <p key={i} className="mt-2 leading-relaxed text-zinc-600">
                      {p}
                    </p>
                  ))}
                  {sub.list && (
                    <ul className="mt-2 space-y-1.5">
                      {sub.list.map((item, i) => (
                        <li key={i} className="flex gap-2 leading-relaxed text-zinc-600">
                          <span className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-700" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
