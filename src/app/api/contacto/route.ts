import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { contactoLeadEmailHTML } from '@/lib/email/templates'
import { CONTACT } from '@/content/site'

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body) return NextResponse.json({ error: 'Solicitud no válida' }, { status: 400 })

  const { nombre, telefono, email, servicio, mensaje, privacidad } = body as Record<string, string>

  if (!nombre || !telefono || !email || !privacidad) {
    return NextResponse.json({ error: 'Faltan campos obligatorios' }, { status: 400 })
  }

  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'your_resend_api_key') {
    // Sin proveedor de email configurado: registramos el lead en el log del
    // servidor para no perderlo, pero informamos del fallo al formulario para
    // que el visitante use un canal alternativo (teléfono / WhatsApp / email).
    console.warn('[contacto] RESEND_API_KEY no configurada. Lead recibido:', { nombre, telefono, email, servicio })
    return NextResponse.json({ error: 'Email no configurado' }, { status: 503 })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)

  const { error } = await resend.emails.send({
    from: 'RY Forest — Web <onboarding@resend.dev>',
    to: CONTACT.email,
    replyTo: email,
    subject: `Nueva solicitud de presupuesto — ${nombre}`,
    html: contactoLeadEmailHTML({ nombre, telefono, email, servicio, mensaje }),
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
