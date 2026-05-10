import { cn } from '@/lib/utils'
import { PRESUPUESTO_ESTADO_CONFIG, FACTURA_ESTADO_CONFIG, PROYECTO_ESTADO_CONFIG } from '@/lib/utils'
import type { PresupuestoEstado, FacturaEstado, ProyectoEstado } from '@/types'

export function PresupuestoBadge({ estado }: { estado: PresupuestoEstado }) {
  const config = PRESUPUESTO_ESTADO_CONFIG[estado]
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium', config.color, config.bg)}>
      {config.label}
    </span>
  )
}

export function FacturaBadge({ estado }: { estado: FacturaEstado }) {
  const config = FACTURA_ESTADO_CONFIG[estado]
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium', config.color, config.bg)}>
      {config.label}
    </span>
  )
}

export function ProyectoBadge({ estado }: { estado: ProyectoEstado }) {
  const config = PROYECTO_ESTADO_CONFIG[estado]
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium', config.color, config.bg)}>
      {config.label}
    </span>
  )
}
