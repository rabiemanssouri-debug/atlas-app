import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { PresupuestoBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'

const ESTADOS = ['todos', 'borrador', 'enviado', 'visto', 'aceptado', 'rechazado', 'expirado'] as const

export default async function PresupuestosPage({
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
    .from('presupuestos')
    .select('*, clientes(nombre, email)')
    .eq('empresa_id', usuario!.empresa_id)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })

  if (estado && estado !== 'todos') query = query.eq('estado', estado)
  if (q) query = query.ilike('titulo', `%${q}%`)

  const { data: presupuestos } = await query

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Presupuestos"
        subtitle={`${presupuestos?.length ?? 0} presupuestos`}
        actions={
          <Link
            href="/presupuestos/nuevo"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-primary)] text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Nuevo presupuesto
          </Link>
        }
      />

      <div className="flex-1 p-6">
        {/* Filtros */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <form>
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-muted-foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input name="q" defaultValue={q} placeholder="Buscar..." className="pl-9 pr-4 py-2 text-sm border border-[var(--color-border)] rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] w-48" />
            </div>
          </form>

          <div className="flex gap-1 bg-[var(--color-muted)] rounded-lg p-1">
            {ESTADOS.map(e => (
              <Link
                key={e}
                href={`/presupuestos${e === 'todos' ? '' : `?estado=${e}`}`}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all capitalize ${
                  (e === 'todos' && !estado) || estado === e
                    ? 'bg-[var(--background)] text-[var(--foreground)] shadow-sm'
                    : 'text-[var(--color-muted-foreground)] hover:text-[var(--foreground)]'
                }`}
              >
                {e === 'todos' ? 'Todos' : e}
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
          {(presupuestos ?? []).length === 0 ? (
            <EmptyState
              title="No hay presupuestos"
              description="Crea tu primer presupuesto y envíaselo a tu cliente en segundos."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              action={
                <Link href="/presupuestos/nuevo" className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium">
                  Crear presupuesto
                </Link>
              }
            />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Presupuesto</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden md:table-cell">Cliente</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden lg:table-cell">Fecha</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Estado</th>
                  <th className="text-right px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Total</th>
                  <th className="text-right px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {presupuestos!.map((p: any) => (
                  <tr key={p.id} className="hover:bg-[var(--color-muted)] transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[var(--foreground)]">{p.titulo}</p>
                      <p className="text-xs text-[var(--color-muted-foreground)]">{p.numero}</p>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell text-[var(--color-muted-foreground)]">
                      {p.clientes?.nombre}
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell text-[var(--color-muted-foreground)]">
                      {formatDate(p.fecha_emision)}
                    </td>
                    <td className="px-5 py-3.5">
                      <PresupuestoBadge estado={p.estado} />
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold">{formatCurrency(p.total)}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link href={`/presupuestos/${p.id}`} className="text-xs text-[var(--color-primary)] hover:underline">Ver →</Link>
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
