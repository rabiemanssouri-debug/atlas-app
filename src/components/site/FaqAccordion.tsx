"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FaqItem {
  pregunta: string
  respuesta: string
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-zinc-200 border-y border-zinc-200">
      {items.map((item, i) => {
        const open = openIndex === i
        return (
          <div key={item.pregunta}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="font-semibold text-zinc-900">{item.pregunta}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-[var(--color-ry-green)] transition-transform",
                  open && "rotate-180"
                )}
              />
            </button>
            {open && (
              <p className="pb-4 text-sm leading-relaxed text-zinc-600">{item.respuesta}</p>
            )}
          </div>
        )
      })}
    </div>
  )
}
