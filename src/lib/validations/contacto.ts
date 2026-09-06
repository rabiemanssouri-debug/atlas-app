import { z } from "zod"

export const contactoSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  telefono: z.string().min(6, "Indica un teléfono de contacto"),
  email: z.string().email("Introduce un email válido").optional().or(z.literal("")),
  servicio: z.string().optional(),
  municipio: z.string().optional(),
  mensaje: z.string().min(10, "Cuéntanos brevemente qué necesitas"),
  privacidad: z.literal(true, {
    message: "Debes aceptar la política de privacidad",
  }),
  // Honeypot anti-spam: campo oculto que un humano nunca rellena.
  website: z.string().max(0).optional(),
})

export type ContactoFormData = z.infer<typeof contactoSchema>
