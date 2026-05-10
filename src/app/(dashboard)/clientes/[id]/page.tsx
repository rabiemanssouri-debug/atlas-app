import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { PresupuestoBadge, FacturaBadge } from '@/components/shared/StatusBadge'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function ClienteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const [{ data: cliente }, { data: presupuestos }, { data: facturas }] = await Promise.all([
    supabase.from('clientes').select('*').eq('id', id).single(),
    supabase.from('presupuestos').select('id, numero, titulo, estado, total, fecha_emision').eq('cliente_id', id).order('created_at', { ascending: false }).limit(10),
    supabase.from('facturas').select('id, numero, estado, total, total_pendiente, fecha_vencimiento').eq('cliente_id', id).order('created_at', { ascending: false }).limit(10),
  ])

  if (!cliente) notFound()

  const totalFacturado = (facturas ?? []).filter(f => f.estado !== 'anulada').reduce((a, f) => a + Number(f.total), 0)

  return (
    <div className="flex flex-col flex-1">
      <Header
        title={`${cliente.nombre} ${cliente.apellidos ?? ''}`}
        subtitle={cliente.razon_social ?? cliente.email ?? ''}
        actions={
          <Link
            href={`/clientes/${id}/editar`}
            className="px-3 py-1.5 border border-[var(--color-border)] rounded-lg text-xs font-medium hover:bg-[var(--color-muted)] transition-all"
          >
            Editar
          </Link>
        }
      />

      <div className="flex-1 p-6 space-y-6">
        {/* Info cliente */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Datos */}
          <div className="md:col-span-2 bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
            <h2 className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase tracking-wide mb-4">Datos del cliente</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                { label: 'Tipo', value: cliente.tipo },
                { label: 'NIF', value: cliente.nif ?? '—' },
                { label: 'Email', value: cliente.email ?? '—' },
                { label: 'Teléfono', value: cliente.telefono ?? '—' },
                { label: 'WhatsApp', value: cliente.whatsapp ?? '—' },
                { label: 'Alta', value: formatDate(cliente.created_at) },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-[var(--color-muted-foreground)] mb-0.5">{label}</p>
                  <p className="font-medium">{value}</p>
                </div>
              ))}
            </div>
            {cliente.notas && (
              <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
                <p className="text-xs text-[var(--color-muted-foreground)] mb-1">Notas</p>
                <p className="text-sm">{cliente.notas}</p>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="space-y-3">
            <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
              <p className="text-xs text-[var(--color-muted-foreground)] mb-1">Total facturado</p>
              <p className="text-2xl font-semibold">{formatCurrency(totalFacturado)}</p>
            </div>
            <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
              <p className="text-xs text-[var(--color-muted-foreground)] mb-1">Presupuestos</p>
              <p className="text-2xl font-semibold">{presupuestos?.length ?? 0}</p>
            </div>
            <Link
              href={`/presupuestos/nuevo?cliente=${id}`}
              className="flex items-center justify-center gap-2 py-2.5 bg-[var(--color-primary)] text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Nuevo presupuesto
            </Link>
          </div>
        </div>

        {/* Presupuestos del cliente */}
        {(presupuestos ?? []).length > 0 && (
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-semibold">Presupuestos</h2>
            </div>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[var(--color-border)]">
                {presupuestos!.map(p => (
                  <tr key={p.id} className="hover:bg-[var(--color-muted)] transition-colors">
                    <td className="px-5 py-3">
                      <p className="font-medium">{p.titulo}</p>
                      <p className="text-xs text-[var(--color-muted-foreground)]">{p.numero} · {formatDate(p.fecha_emision)}</p>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <PresupuestoBadge estado={p.estado} />
                        <span className="font-medium">{formatCurrency(p.total)}</span>
                        <Link href={`/presupuestos/${p.id}`} className="text-xs text-[var(--color-primary)] hover:underline">Ver →</Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Facturas del cliente */}
        {(facturas ?? []).length > 0 && (
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-semibold">Facturas</h2>
            </div>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[var(--color-border)]">
                {facturas!.map(f => (
                  <tr key={f.id} className="hover:bg-[var(--color-muted)] transition-colors">
                    <td className="px-5 py-3">
                      <p className="font-medium">{f.numero}</p>
                      <p className="text-xs text-[var(--color-muted-foreground)]">Vence {formatDate(f.fecha_vencimiento)}</p>
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <FacturaBadge estado={f.estado} />
                        <span className="font-medium">{formatCurrency(f.total)}</span>
                        <Link href={`/facturas/${f.id}`} className="text-xs text-[var(--color-primary)] hover:underline">Ver →</Link>
                      </div>
                    </td>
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
