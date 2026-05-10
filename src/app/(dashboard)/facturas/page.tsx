import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { FacturaBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'

const ESTADOS = ['todos', 'pendiente', 'parcialmente_pagada', 'pagada', 'vencida'] as const

export default async function FacturasPage({
  searchParams,
}: {
  searchParams: Promise<{ estado?: string; q?: string }>
}) {
  const { estado, q } = await searchParams
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const user = session?.user
  const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user!.id).single()

  let query = supabase
    .from('facturas')
    .select('*, clientes(nombre)')
    .eq('empresa_id', usuario!.empresa_id)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })

  if (estado && estado !== 'todos') query = query.eq('estado', estado)

  const { data: facturas } = await query

  const totalPendiente = (facturas ?? []).filter(f => f.estado === 'pendiente' || f.estado === 'parcialmente_pagada' || f.estado === 'vencida')
    .reduce((a, f) => a + Number(f.total_pendiente), 0)

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Facturas"
        subtitle={`${facturas?.length ?? 0} facturas`}
        actions={
          <Link
            href="/facturas/nueva"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-primary)] text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Nueva factura
          </Link>
        }
      />

      <div className="flex-1 p-6">
        {totalPendiente > 0 && (
          <div className="mb-4 px-4 py-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-center gap-3">
            <svg className="w-4 h-4 text-yellow-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm text-yellow-800">
              Tienes <span className="font-semibold">{formatCurrency(totalPendiente)}</span> pendientes de cobro
            </p>
          </div>
        )}

        {/* Filtros estado */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <div className="flex gap-1 bg-[var(--color-muted)] rounded-lg p-1">
            {ESTADOS.map(e => (
              <Link
                key={e}
                href={`/facturas${e === 'todos' ? '' : `?estado=${e}`}`}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                  (e === 'todos' && !estado) || estado === e
                    ? 'bg-[var(--background)] text-[var(--foreground)] shadow-sm'
                    : 'text-[var(--color-muted-foreground)] hover:text-[var(--foreground)]'
                }`}
              >
                {e === 'todos' ? 'Todas' : e === 'parcialmente_pagada' ? 'Parcial' : e.charAt(0).toUpperCase() + e.slice(1)}
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
          {(facturas ?? []).length === 0 ? (
            <EmptyState
              title="No hay facturas"
              description="Las facturas se crean desde un presupuesto aceptado o manualmente."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
              action={
                <Link href="/facturas/nueva" className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium">
                  Crear factura
                </Link>
              }
            />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Nº</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Cliente</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden lg:table-cell">Vencimiento</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Estado</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Total</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden md:table-cell">Pendiente</th>
                  <th className="text-right px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {facturas!.map((f: any) => (
                  <tr key={f.id} className="hover:bg-[var(--color-muted)] transition-colors">
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--color-muted-foreground)]">{f.numero}</td>
                    <td className="px-5 py-3.5 font-medium">{f.clientes?.nombre}</td>
                    <td className="px-5 py-3.5 hidden lg:table-cell text-[var(--color-muted-foreground)]">{formatDate(f.fecha_vencimiento)}</td>
                    <td className="px-5 py-3.5"><FacturaBadge estado={f.estado} /></td>
                    <td className="px-5 py-3.5 text-right font-semibold">{formatCurrency(f.total)}</td>
                    <td className="px-5 py-3.5 text-right hidden md:table-cell">
                      {f.total_pendiente > 0
                        ? <span className="text-red-600 font-medium">{formatCurrency(f.total_pendiente)}</span>
                        : <span className="text-green-600">✓</span>
                      }
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link href={`/facturas/${f.id}`} className="text-xs text-[var(--color-primary)] hover:underline">Ver →</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
