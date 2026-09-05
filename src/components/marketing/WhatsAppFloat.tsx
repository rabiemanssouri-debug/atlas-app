'use client'

import { MessageCircle } from 'lucide-react'
import { whatsappHref } from '@/content/site'
import type { Lang } from '@/types/marketing'

export function WhatsAppFloat({ lang }: { lang: Lang }) {
  return (
    <a
      href={whatsappHref(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2} fill="white" />
    </a>
  )
}
