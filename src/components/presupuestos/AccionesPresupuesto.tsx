'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { PresupuestoEstado } from '@/types'

interface Props {
  presupuestoId: string
  estado: PresupuestoEstado
}

export function AccionesPresupuesto({ presupuestoId, estado }: Props) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function cambiarEstado(nuevoEstado: PresupuestoEstado) {
    setLoading(true)
    const supabase = createClient()
    await supabase.from('presupuestos').update({ estado: nuevoEstado }).eq('id', presupuestoId)
    router.refresh()
    setLoading(false)
  }

  async function convertirAFactura() {
    setLoading(true)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user!.id).single()
    const { data: presupuesto } = await supabase.from('presupuestos').select('*, clientes(*)').eq('id', presupuestoId).single()
    if (!presupuesto) { setLoading(false); return }

    const { count } = await supabase.from('facturas').select('*', { count: 'exact', head: true }).eq('empresa_id', usuario!.empresa_id)
    const year = new Date().getFullYear()
    const numero = `F-${year}-${String((count ?? 0) + 1).padStart(4, '0')}`
    const fechaVencimiento = new Date(); fechaVencimiento.setDate(fechaVencimiento.getDate() + 30)

    const { data: factura } = await supabase.from('facturas').insert({
      empresa_id: usuario!.empresa_id,
      cliente_id: presupuesto.cliente_id,
      creado_por_id: user!.id,
      presupuesto_id: presupuestoId,
      numero,
      fecha_vencimiento: fechaVencimiento.toISOString().split('T')[0],
      datos_cliente: presupuesto.clientes ?? {},
      datos_empresa: {},
      lineas: presupuesto.lineas,
      subtotal: presupuesto.subtotal,
      descuento_total: presupuesto.descuento_total,
      base_imponible: presupuesto.base_imponible,
      iva_total: presupuesto.iva_total,
      total: presupuesto.total,
      total_pendiente: presupuesto.total,
    }).select().single()

    await supabase.from('presupuestos').update({ estado: 'convertido' }).eq('id', presupuestoId)

    setLoading(false)
    router.push(`/facturas/${factura!.id}`)
    router.refresh()
  }

  return (
    <div className="flex items-center gap-2">
      {estado === 'borrador' && (
        <button
          onClick={() => cambiarEstado('enviado')}
          disabled={loading}
          className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-medium hover:opacity-90 disabled:opacity-60 transition-all"
        >
          Marcar como enviado
        </button>
      )}
      {estado === 'enviado' || estado === 'visto' ? (
        <>
          <button
            onClick={() => cambiarEstado('aceptado')}
            disabled={loading}
            className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:opacity-90 disabled:opacity-60 transition-all"
          >
            Aceptado
          </button>
          <button
            onClick={() => cambiarEstado('rechazado')}
            disabled={loading}
            className="px-3 py-1.5 bg-red-100 text-red-700 rounded-lg text-xs font-medium hover:bg-red-200 disabled:opacity-60 transition-all"
          >
            Rechazado
          </button>
        </>
      ) : null}
      {estado === 'aceptado' && (
        <button
          onClick={convertirAFactura}
          disabled={loading}
          className="px-3 py-1.5 bg-[var(--color-primary)] text-white rounded-lg text-xs font-medium hover:opacity-90 disabled:opacity-60 transition-all"
        >
          {loading ? 'Convirtiendo...' : '→ Convertir a factura'}
        </button>
      )}
    </div>
  )
}
