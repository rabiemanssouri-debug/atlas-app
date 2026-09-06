import { NextResponse } from "next/server"
import { Resend } from "resend"
import { contactoSchema } from "@/lib/validations/contacto"
import { SITE } from "@/lib/site/data"
import { contactoEmailHTML } from "@/lib/email/contacto-template"

// Límite simple de envíos por IP en memoria (mitiga spam/abuso básico).
// En un despliegue con varias instancias esto no es global; para protección
// robusta añadir reCAPTCHA/hCaptcha o un rate-limit a nivel de edge (Cloudflare).
const RATE_LIMIT_WINDOW_MS = 60_000
const RATE_LIMIT_MAX = 3
const hits = new Map<string, number[]>()

function isRateLimited(ip: string) {
  const now = Date.now()
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS)
  timestamps.push(now)
  hits.set(ip, timestamps)
  return timestamps.length > RATE_LIMIT_MAX
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Demasiadas solicitudes, inténtalo en un minuto." }, { status: 429 })
  }

  const json = await req.json().catch(() => null)
  const parsed = contactoSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: "Datos del formulario no válidos" }, { status: 400 })
  }

  const { website, ...data } = parsed.data
  // Honeypot: si el campo oculto viene relleno, es un bot. Respondemos 200
  // "silenciosamente" para no darle pistas de que fue detectado.
  if (website) {
    return NextResponse.json({ success: true })
  }

  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === "your_resend_api_key") {
    return NextResponse.json(
      { error: "El envío de email no está configurado todavía. Contacta por teléfono o WhatsApp." },
      { status: 503 }
    )
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { error } = await resend.emails.send({
    from: `Web RY Forest <onboarding@resend.dev>`,
    to: SITE.email,
    replyTo: data.email || undefined,
    subject: `Nueva solicitud de presupuesto — ${data.nombre}`,
    html: contactoEmailHTML(data),
  })

  if (error) {
    return NextResponse.json({ error: "No se pudo enviar el mensaje, inténtalo de nuevo." }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
