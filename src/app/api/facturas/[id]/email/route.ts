import { createClient } from '@/lib/supabase/server'
import { facturaEmailHTML } from '@/lib/email/templates'
import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import { formatCurrency, formatDate } from '@/lib/utils'

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user.id).single()
  if (!usuario) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })

  const [{ data: factura }, { data: empresa }] = await Promise.all([
    supabase.from('facturas').select('*, clientes(*)').eq('id', id).eq('empresa_id', usuario.empresa_id).single(),
    supabase.from('empresas').select('*').eq('id', usuario.empresa_id).single(),
  ])

  if (!factura || !empresa) {
    return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
  }

  const cliente = factura.clientes as any
  if (!cliente?.email) {
    return NextResponse.json({ error: 'El cliente no tiene email' }, { status: 400 })
  }

  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'your_resend_api_key') {
    return NextResponse.json({ error: 'Email no configurado' }, { status: 503 })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const enlacePublico = `${process.env.NEXT_PUBLIC_APP_URL}/f/${factura.token_publico}`

  const { error } = await resend.emails.send({
    from: `${empresa.nombre} <facturas@tudominio.com>`,
    to: cliente.email,
    subject: `Factura ${factura.numero} — ${empresa.nombre}`,
    html: facturaEmailHTML({
      clienteNombre: `${cliente.nombre} ${cliente.apellidos ?? ''}`.trim(),
      empresaNombre: empresa.nombre,
      facturaNumero: factura.numero,
      total: formatCurrency(factura.total),
      totalPendiente: formatCurrency(factura.total_pendiente),
      vencimiento: formatDate(factura.fecha_vencimiento),
      enlacePublico,
    }),
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
