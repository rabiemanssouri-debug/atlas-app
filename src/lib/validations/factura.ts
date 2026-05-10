import { z } from 'zod'

export const facturaSchema = z.object({
  cliente_id: z.string().min(1, 'Selecciona un cliente'),
  fecha_vencimiento: z.string().min(1, 'La fecha de vencimiento es obligatoria'),
  serie: z.string().default('F'),
  lineas: z.array(z.object({
    id: z.string(),
    orden: z.number(),
    descripcion: z.string().min(1),
    cantidad: z.number().min(0),
    unidad: z.string().default('ud'),
    precio_unitario: z.number().min(0),
    descuento: z.number().min(0).max(100).default(0),
    iva: z.number().min(0).default(21),
    subtotal: z.number(),
  })).min(1, 'Añade al menos una línea'),
  notas: z.string().optional(),
})

export const pagoSchema = z.object({
  importe: z.number().min(0.01, 'El importe debe ser mayor a 0'),
  metodo: z.enum(['transferencia', 'efectivo', 'tarjeta', 'cheque', 'bizum', 'domiciliacion']),
  referencia: z.string().optional(),
  notas: z.string().optional(),
})

export type FacturaFormData = z.infer<typeof facturaSchema>
export type PagoFormData = z.infer<typeof pagoSchema>
