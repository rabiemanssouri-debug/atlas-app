import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { PresupuestoBadge } from '@/components/shared/StatusBadge'
import { formatCurrency, formatDate, formatDateLong } from '@/lib/utils'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { AccionesPresupuesto } from '@/components/presupuestos/AccionesPresupuesto'
import { DescargarPDF } from '@/components/shared/DescargarPDF'
import { EnviarEmail } from '@/components/shared/EnviarEmail'

export default async function PresupuestoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: presupuesto } = await supabase
    .from('presupuestos')
    .select('*, clientes(*)')
    .eq('id', id)
    .single()

  if (!presupuesto) notFound()

  const lineas = presupuesto.lineas as any[]
  const cliente = presupuesto.clientes as any

  return (
    <div className="flex flex-col flex-1">
      <Header
        title={presupuesto.titulo}
        subtitle={`${presupuesto.numero} · ${cliente?.nombre}`}
        actions={
          <div className="flex items-center gap-2">
            <DescargarPDF href={`/api/presupuestos/${id}/pdf`} label="PDF" />
            <EnviarEmail
              apiEndpoint={`/api/presupuestos/${id}/email`}
              label="Enviar"
              disabled={!cliente?.email}
              disabledReason="El cliente no tiene email"
            />
            <Link
              href={`/presupuestos/${id}/editar`}
              className="px-3 py-1.5 border border-[var(--color-border)] rounded-lg text-xs hover:bg-[var(--color-muted)] transition-all"
            >
              Editar
            </Link>
            <AccionesPresupuesto presupuestoId={id} estado={presupuesto.estado} />
          </div>
        }
      />

      <div className="flex-1 p-6 max-w-4xl space-y-5">
        {/* Meta info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Estado', value: <PresupuestoBadge estado={presupuesto.estado} /> },
            { label: 'Fecha emisión', value: formatDate(presupuesto.fecha_emision) },
            { label: 'Válido hasta', value: formatDate(presupuesto.fecha_validez) },
            { label: 'Total', value: <span className="font-semibold text-base">{formatCurrency(presupuesto.total)}</span> },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-lg p-3">
              <p className="text-xs text-[var(--color-muted-foreground)] mb-1">{label}</p>
              <div className="text-sm">{value}</div>
            </div>
          ))}
        </div>

        {/* Datos cliente */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-[var(--color-muted-foreground)] mb-1 uppercase tracking-wide font-medium">Cliente</p>
              <p className="font-semibold">{cliente?.nombre} {cliente?.apellidos ?? ''}</p>
              {cliente?.razon_social && <p className="text-sm text-[var(--color-muted-foreground)]">{cliente.razon_social}</p>}
              {cliente?.nif && <p className="text-sm text-[var(--color-muted-foreground)]">NIF: {cliente.nif}</p>}
              {cliente?.email && <p className="text-sm text-[var(--color-muted-foreground)]">{cliente.email}</p>}
              {cliente?.telefono && <p className="text-sm text-[var(--color-muted-foreground)]">{cliente.telefono}</p>}
            </div>
            {presupuesto.descripcion_obra && (
              <div className="text-right max-w-xs">
                <p className="text-xs text-[var(--color-muted-foreground)] mb-1 uppercase tracking-wide font-medium">Obra</p>
                <p className="text-sm">{presupuesto.descripcion_obra}</p>
              </div>
            )}
          </div>
        </div>

        {/* Tabla líneas */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--color-muted)] border-b border-[var(--color-border)]">
                <th className="text-left px-5 py-3 font-medium text-[var(--color-muted-foreground)]">Descripción</th>
                <th className="text-right px-3 py-3 font-medium text-[var(--color-muted-foreground)] hidden md:table-cell">Cant.</th>
                <th className="text-right px-3 py-3 font-medium text-[var(--color-muted-foreground)] hidden md:table-cell">Precio</th>
                <th className="text-right px-3 py-3 font-medium text-[var(--color-muted-foreground)] hidden lg:table-cell">Dto.</th>
                <th className="text-right px-3 py-3 font-medium text-[var(--color-muted-foreground)] hidden lg:table-cell">IVA</th>
                <th className="text-right px-5 py-3 font-medium text-[var(--color-muted-foreground)]">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {lineas.map((linea: any, i: number) => (
                <tr key={i}>
                  <td className="px-5 py-3">
                    <p className="font-medium">{linea.descripcion}</p>
                    {linea.detalle && <p className="text-xs text-[var(--color-muted-foreground)] mt-0.5">{linea.detalle}</p>}
                  </td>
                  <td className="px-3 py-3 text-right text-[var(--color-muted-foreground)] hidden md:table-cell">{linea.cantidad} {linea.unidad}</td>
                  <td className="px-3 py-3 text-right text-[var(--color-muted-foreground)] hidden md:table-cell">{formatCurrency(linea.precio_unitario)}</td>
                  <td className="px-3 py-3 text-right text-[var(--color-muted-foreground)] hidden lg:table-cell">{linea.descuento > 0 ? `${linea.descuento}%` : '—'}</td>
                  <td className="px-3 py-3 text-right text-[var(--color-muted-foreground)] hidden lg:table-cell">{linea.iva}%</td>
                  <td className="px-5 py-3 text-right font-medium">{formatCurrency(linea.subtotal)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Totales */}
          <div className="px-5 py-4 border-t border-[var(--color-border)] bg-[var(--color-muted)] flex justify-end">
            <div className="w-64 space-y-1.5 text-sm">
              <div className="flex justify-between text-[var(--color-muted-foreground)]">
                <span>Base imponible</span>
                <span>{formatCurrency(presupuesto.base_imponible)}</span>
              </div>
              {presupuesto.descuento_total > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Descuento total</span>
                  <span>-{formatCurrency(presupuesto.descuento_total)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--color-muted-foreground)]">
                <span>IVA</span>
                <span>{formatCurrency(presupuesto.iva_total)}</span>
              </div>
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-[var(--color-border)]">
                <span>TOTAL</span>
                <span>{formatCurrency(presupuesto.total)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Condiciones */}
        {presupuesto.condiciones && (
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
            <p className="text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide mb-2">Condiciones</p>
            <p className="text-sm text-[var(--foreground)] whitespace-pre-line">{presupuesto.condiciones}</p>
          </div>
        )}
      </div>
    </div>
  )
}
