import { z } from 'zod'

export const lineaSchema = z.object({
  id: z.string(),
  orden: z.number(),
  tipo: z.enum(['producto', 'servicio', 'mano_obra', 'material', 'seccion']),
  descripcion: z.string().min(1, 'La descripción es obligatoria'),
  detalle: z.string().optional(),
  cantidad: z.number().min(0),
  unidad: z.string(),
  precio_unitario: z.number().min(0),
  descuento: z.number().min(0).max(100),
  iva: z.number().min(0),
  subtotal: z.number(),
  catalogo_item_id: z.string().optional(),
})

export const presupuestoSchema = z.object({
  cliente_id: z.string().min(1, 'Selecciona un cliente'),
  titulo: z.string().min(1, 'El título es obligatorio'),
  fecha_validez: z.string().min(1, 'La fecha de validez es obligatoria'),
  tipo_instalacion: z.enum(['nueva', 'reforma', 'mantenimiento', 'reparacion']).optional(),
  descripcion_obra: z.string().optional(),
  direccion_obra: z.object({
    calle: z.string().optional(),
    ciudad: z.string().optional(),
    cp: z.string().optional(),
    provincia: z.string().optional(),
  }).optional(),
  lineas: z.array(lineaSchema).min(1, 'Añade al menos una línea'),
  condiciones: z.string().optional(),
  notas: z.string().optional(),
  notas_cliente: z.string().optional(),
})

export type PresupuestoFormData = z.infer<typeof presupuestoSchema>
export type LineaFormData = z.infer<typeof lineaSchema>
