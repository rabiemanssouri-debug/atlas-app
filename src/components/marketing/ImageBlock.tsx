import type { LucideIcon } from 'lucide-react'
import { DotTexture } from './decorative'
import { SERVICE_ICONS } from './icon-map'
import { Leaf } from 'lucide-react'

const GRADIENTS = [
  'from-green-700 to-green-950',
  'from-emerald-600 to-green-950',
  'from-teal-700 to-green-950',
  'from-green-800 to-emerald-950',
]

function hashSeed(id: string) {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
  return h
}

/**
 * Cabecera "fotográfica" ilustrada para tarjetas y páginas: un degradado en
 * tonos verdes con textura de puntos y un icono grande. No sustituye a una
 * fotografía real, pero evita que la web se vea plana mientras no hay
 * fotos reales de trabajos de RY Forest que mostrar.
 */
export function ImageBlock({
  iconName,
  icon: IconProp,
  seedKey,
  className = 'h-36',
}: {
  iconName?: string
  icon?: LucideIcon
  seedKey: string
  className?: string
}) {
  const gradient = GRADIENTS[hashSeed(seedKey) % GRADIENTS.length]
  const Icon = IconProp ?? (iconName ? SERVICE_ICONS[iconName] : undefined) ?? Leaf

  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${className}`}>
      <DotTexture className="absolute inset-0 text-white/10" />
      <div className="absolute -bottom-6 -right-6 h-28 w-28 rounded-full bg-white/5" />
      <div className="absolute -left-4 -top-4 h-16 w-16 rounded-full bg-white/5" />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20 backdrop-blur-sm">
        <Icon className="h-7 w-7 text-white" strokeWidth={1.6} />
      </div>
    </div>
  )
}
