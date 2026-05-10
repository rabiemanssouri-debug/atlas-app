import { createClient } from '@/lib/supabase/server'
import { renderToBuffer } from '@react-pdf/renderer'
import { PresupuestoPDF } from '@/lib/pdf/PresupuestoPDF'
import { NextResponse } from 'next/server'
import React from 'react'
import type { DocumentProps } from '@react-pdf/renderer'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 })

  const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user.id).single()
  if (!usuario) return NextResponse.json({ error: 'No encontrado' }, { status: 404 })

  const [{ data: presupuesto }, { data: empresa }] = await Promise.all([
    supabase.from('presupuestos').select('*, clientes(*)').eq('id', id).eq('empresa_id', usuario.empresa_id).single(),
    supabase.from('empresas').select('*').eq('id', usuario.empresa_id).single(),
  ])

  if (!presupuesto || !empresa) {
    return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
  }

  const doc = (React.createElement(PresupuestoPDF, {
    presupuesto: presupuesto as any,
    empresa: empresa as any,
  }) as unknown) as React.ReactElement<DocumentProps>

  const buffer = await renderToBuffer(doc)

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${presupuesto.numero}.pdf"`,
    },
  })
}
