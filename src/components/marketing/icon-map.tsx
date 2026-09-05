import {
  Shovel,
  Axe,
  Scissors,
  Flame,
  Sprout,
  Fence,
  Recycle,
  Leaf,
  Building2,
  type LucideIcon,
} from 'lucide-react'

export const SERVICE_ICONS: Record<string, LucideIcon> = {
  Shovel,
  Axe,
  Scissors,
  Flame,
  Sprout,
  Fence,
  Recycle,
  Leaf,
  Building2,
}

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = SERVICE_ICONS[name] ?? Leaf
  return <Icon className={className} strokeWidth={1.8} />
}
