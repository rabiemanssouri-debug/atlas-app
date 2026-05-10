import { z } from 'zod'

export const clienteSchema = z.object({
  tipo: z.enum(['particular', 'empresa', 'autonomo']),
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  apellidos: z.string().optional(),
  razon_social: z.string().optional(),
  nif: z.string().optional(),
  email: z.string().optional(),
  telefono: z.string().optional(),
  whatsapp: z.string().optional(),
  direccion_fiscal: z.object({
    calle: z.string().optional(),
    ciudad: z.string().optional(),
    cp: z.string().optional(),
    provincia: z.string().optional(),
    pais: z.string().optional(),
  }).optional(),
  notas: z.string().optional(),
})

export type ClienteFormData = z.infer<typeof clienteSchema>
