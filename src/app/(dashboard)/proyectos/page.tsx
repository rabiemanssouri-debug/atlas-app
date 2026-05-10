import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { ProyectoBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import { formatDate } from '@/lib/utils'
import Link from 'next/link'

export default async function ProyectosPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const user = session?.user
  const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user!.id).single()

  const { data: proyectos } = await supabase
    .from('proyectos')
    .select('*, clientes(nombre)')
    .eq('empresa_id', usuario!.empresa_id)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })

  const activos = (proyectos ?? []).filter(p => !['entregado', 'cancelado', 'pendiente'].includes(p.estado))

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Proyectos"
        subtitle={`${activos.length} obras en curso`}
      />

      <div className="flex-1 p-6">
        {/* Kanban simple */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
          {['planificacion','excavacion','instalacion','acabado','entregado'].map(estado => {
            const items = (proyectos ?? []).filter(p => p.estado === estado)
            return (
              <div key={estado} className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-[var(--color-border)] flex items-center justify-between">
                  <ProyectoBadge estado={estado as any} />
                  <span className="text-xs font-semibold text-[var(--color-muted-foreground)]">{items.length}</span>
                </div>
                <div className="p-3 space-y-2 min-h-24">
                  {items.map(p => (
                    <Link key={p.id} href={`/proyectos/${p.id}`} className="block p-3 bg-[var(--color-muted)] rounded-lg hover:bg-[var(--color-border)] transition-colors">
                      <p className="text-xs font-medium text-[var(--foreground)] line-clamp-2">{p.nombre}</p>
                      <p className="text-xs text-[var(--color-muted-foreground)] mt-1">{(p.clientes as any)?.nombre}</p>
                      {p.fecha_fin_prevista && (
                        <p className="text-xs text-[var(--color-muted-foreground)]">{formatDate(p.fecha_fin_prevista)}</p>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Lista completa */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--color-border)]">
            <h2 className="text-sm font-semibold">Todos los proyectos</h2>
          </div>
          {(proyectos ?? []).length === 0 ? (
            <EmptyState
              title="No hay proyectos"
              description="Los proyectos se crean cuando aceptas un presupuesto y arranca la obra."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              }
            />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Proyecto</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden md:table-cell">Cliente</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Estado</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden lg:table-cell">Fin previsto</th>
                  <th />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {proyectos!.map((p: any) => (
                  <tr key={p.id} className="hover:bg-[var(--color-muted)] transition-colors">
                    <td className="px-5 py-3.5 font-medium">{p.nombre}</td>
                    <td className="px-5 py-3.5 hidden md:table-cell text-[var(--color-muted-foreground)]">{p.clientes?.nombre}</td>
                    <td className="px-5 py-3.5"><ProyectoBadge estado={p.estado} /></td>
                    <td className="px-5 py-3.5 hidden lg:table-cell text-[var(--color-muted-foreground)]">{p.fecha_fin_prevista ? formatDate(p.fecha_fin_prevista) : '—'}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link href={`/proyectos/${p.id}`} className="text-xs text-[var(--color-primary)] hover:underline">Ver →</Link>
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
