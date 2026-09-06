import { Axe, Fence, Flame, Leaf, Recycle, Scissors, Sprout, TreePine, type LucideProps } from "lucide-react"
import type { ServicioResumen } from "@/lib/site/data"

const ICONS: Record<ServicioResumen["icon"], React.ComponentType<LucideProps>> = {
  TreePine,
  Axe,
  Scissors,
  Flame,
  Sprout,
  Fence,
  Recycle,
  Leaf,
}

export function ServiceIcon({ icon, ...props }: { icon: ServicioResumen["icon"] } & LucideProps) {
  const Icon = ICONS[icon]
  return <Icon {...props} />
}
