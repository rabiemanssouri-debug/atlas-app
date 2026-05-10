import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { FacturaBadge } from '@/components/shared/StatusBadge'
import { formatCurrency, formatDate } from '@/lib/utils'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { RegistrarPago } from '@/components/facturas/RegistrarPago'
import { DescargarPDF } from '@/components/shared/DescargarPDF'
import { EnviarEmail } from '@/components/shared/EnviarEmail'

export default async function FacturaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: factura }, { data: pagos }] = await Promise.all([
    supabase.from('facturas').select('*, clientes(*)').eq('id', id).single(),
    supabase.from('pagos').select('*').eq('factura_id', id).order('fecha', { ascending: false }),
  ])

  if (!factura) notFound()

  const lineas = factura.lineas as any[]
  const cliente = factura.clientes as any

  return (
    <div className="flex flex-col flex-1">
      <Header
        title={`Factura ${factura.numero}`}
        subtitle={cliente?.nombre}
        actions={
          <div className="flex items-center gap-2">
            <DescargarPDF href={`/api/facturas/${id}/pdf`} label="PDF" />
            <EnviarEmail
              apiEndpoint={`/api/facturas/${id}/email`}
              label="Enviar"
              disabled={!cliente?.email}
              disabledReason="El cliente no tiene email"
            />
            {factura.estado !== 'pagada' && factura.estado !== 'anulada' && (
              <RegistrarPago facturaId={id} totalPendiente={factura.total_pendiente} />
            )}
          </div>
        }
      />

      <div className="flex-1 p-6 max-w-4xl space-y-5">
        {/* KPIs factura */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Estado', value: <FacturaBadge estado={factura.estado} /> },
            { label: 'Emitida', value: formatDate(factura.fecha_emision) },
            { label: 'Vencimiento', value: formatDate(factura.fecha_vencimiento) },
            { label: 'Pendiente', value: <span className={`font-semibold text-base ${Number(factura.total_pendiente) > 0 ? 'text-red-600' : 'text-green-600'}`}>{formatCurrency(factura.total_pendiente)}</span> },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-lg p-3">
              <p className="text-xs text-[var(--color-muted-foreground)] mb-1">{label}</p>
              <div className="text-sm">{value}</div>
            </div>
          ))}
        </div>

        {/* Datos cliente + empresa */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
            <p className="text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide mb-3">Facturar a</p>
            <p className="font-semibold">{cliente?.nombre} {cliente?.apellidos ?? ''}</p>
            {cliente?.razon_social && <p className="text-sm">{cliente.razon_social}</p>}
            {cliente?.nif && <p className="text-sm text-[var(--color-muted-foreground)]">NIF: {cliente.nif}</p>}
            {cliente?.email && <p className="text-sm text-[var(--color-muted-foreground)]">{cliente.email}</p>}
          </div>
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
            <p className="text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide mb-3">Detalles</p>
            <div className="space-y-1 text-sm text-[var(--color-muted-foreground)]">
              <p>Número: <span className="font-mono text-[var(--foreground)]">{factura.numero}</span></p>
              {factura.presupuesto_id && (
                <p>Presupuesto: <Link href={`/presupuestos/${factura.presupuesto_id}`} className="text-[var(--color-primary)] hover:underline">ver origen</Link></p>
              )}
            </div>
          </div>
        </div>

        {/* Líneas */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--color-muted)] border-b border-[var(--color-border)]">
                <th className="text-left px-5 py-3 font-medium text-[var(--color-muted-foreground)]">Descripción</th>
                <th className="text-right px-3 py-3 font-medium text-[var(--color-muted-foreground)] hidden md:table-cell">Cant.</th>
                <th className="text-right px-3 py-3 font-medium text-[var(--color-muted-foreground)] hidden md:table-cell">Precio</th>
                <th className="text-right px-3 py-3 font-medium text-[var(--color-muted-foreground)] hidden lg:table-cell">IVA</th>
                <th className="text-right px-5 py-3 font-medium text-[var(--color-muted-foreground)]">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {lineas.map((l: any, i: number) => (
                <tr key={i}>
                  <td className="px-5 py-3"><p className="font-medium">{l.descripcion}</p></td>
                  <td className="px-3 py-3 text-right text-[var(--color-muted-foreground)] hidden md:table-cell">{l.cantidad} {l.unidad}</td>
                  <td className="px-3 py-3 text-right text-[var(--color-muted-foreground)] hidden md:table-cell">{formatCurrency(l.precio_unitario)}</td>
                  <td className="px-3 py-3 text-right text-[var(--color-muted-foreground)] hidden lg:table-cell">{l.iva}%</td>
                  <td className="px-5 py-3 text-right font-medium">{formatCurrency(l.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {/* Totales */}
          <div className="px-5 py-4 border-t border-[var(--color-border)] bg-[var(--color-muted)] flex justify-end">
            <div className="w-64 space-y-1.5 text-sm">
              <div className="flex justify-between text-[var(--color-muted-foreground)]"><span>Base imponible</span><span>{formatCurrency(factura.base_imponible)}</span></div>
              <div className="flex justify-between text-[var(--color-muted-foreground)]"><span>IVA</span><span>{formatCurrency(factura.iva_total)}</span></div>
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-[var(--color-border)]"><span>TOTAL</span><span>{formatCurrency(factura.total)}</span></div>
              {Number(factura.total_pagado) > 0 && (
                <>
                  <div className="flex justify-between text-green-600"><span>Cobrado</span><span>-{formatCurrency(factura.total_pagado)}</span></div>
                  <div className="flex justify-between font-semibold text-red-600"><span>Pendiente</span><span>{formatCurrency(factura.total_pendiente)}</span></div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Historial de pagos */}
        {(pagos ?? []).length > 0 && (
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-semibold">Historial de pagos</h2>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left px-5 py-2.5 text-xs font-medium text-[var(--color-muted-foreground)]">Fecha</th>
                  <th className="text-left px-5 py-2.5 text-xs font-medium text-[var(--color-muted-foreground)]">Método</th>
                  <th className="text-left px-5 py-2.5 text-xs font-medium text-[var(--color-muted-foreground)] hidden md:table-cell">Referencia</th>
                  <th className="text-right px-5 py-2.5 text-xs font-medium text-[var(--color-muted-foreground)]">Importe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {pagos!.map(pago => (
                  <tr key={pago.id}>
                    <td className="px-5 py-2.5">{formatDate(pago.fecha)}</td>
                    <td className="px-5 py-2.5 capitalize text-[var(--color-muted-foreground)]">{pago.metodo}</td>
                    <td className="px-5 py-2.5 hidden md:table-cell text-[var(--color-muted-foreground)]">{pago.referencia ?? '—'}</td>
                    <td className="px-5 py-2.5 text-right font-semibold text-green-600">{formatCurrency(pago.importe)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
