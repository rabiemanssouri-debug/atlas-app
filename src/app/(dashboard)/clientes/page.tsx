import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { PresupuestoBadge } from '@/components/shared/StatusBadge'
import { EmptyState } from '@/components/shared/EmptyState'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export default async function ClientesPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const user = session?.user
  const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user!.id).single()

  let query = supabase
    .from('clientes')
    .select('*')
    .eq('empresa_id', usuario!.empresa_id)
    .is('deleted_at', null)
    .order('nombre')

  if (q) query = query.ilike('nombre', `%${q}%`)

  const { data: clientes } = await query

  return (
    <div className="flex flex-col flex-1">
      <Header
        title="Clientes"
        subtitle={`${clientes?.length ?? 0} clientes`}
        actions={
          <Link
            href="/clientes/nuevo"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-primary)] text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Nuevo cliente
          </Link>
        }
      />

      <div className="flex-1 p-6">
        {/* Buscador */}
        <form className="mb-4">
          <div className="relative max-w-sm">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-muted-foreground)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              name="q"
              defaultValue={q}
              placeholder="Buscar clientes..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-[var(--color-border)] rounded-lg bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
            />
          </div>
        </form>

        {/* Tabla */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
          {(clientes ?? []).length === 0 ? (
            <EmptyState
              title="No hay clientes"
              description="Añade tu primer cliente para empezar a crear presupuestos y facturas."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
              action={
                <Link href="/clientes/nuevo" className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium">
                  Añadir cliente
                </Link>
              }
            />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)]">
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">Cliente</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden md:table-cell">Contacto</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden lg:table-cell">NIF</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide hidden lg:table-cell">Alta</th>
                  <th className="text-right px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {clientes!.map(cliente => (
                  <tr key={cliente.id} className="hover:bg-[var(--color-muted)] transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-[var(--color-primary)]">
                            {cliente.nombre.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-[var(--foreground)]">
                            {cliente.nombre} {cliente.apellidos ?? ''}
                          </p>
                          {cliente.razon_social && (
                            <p className="text-xs text-[var(--color-muted-foreground)]">{cliente.razon_social}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell text-[var(--color-muted-foreground)]">
                      <div>
                        {cliente.email && <p>{cliente.email}</p>}
                        {cliente.telefono && <p className="text-xs">{cliente.telefono}</p>}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell text-[var(--color-muted-foreground)]">
                      {cliente.nif ?? '—'}
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell text-[var(--color-muted-foreground)]">
                      {formatDate(cliente.created_at)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/clientes/${cliente.id}`}
                        className="text-xs text-[var(--color-primary)] hover:underline"
                      >
                        Ver →
                      </Link>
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
