import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { StatCard } from '@/components/shared/StatCard'
import { PresupuestoBadge, FacturaBadge } from '@/components/shared/StatusBadge'
import { formatCurrency, formatDate } from '@/lib/utils'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const user = session?.user

  // Obtener empresa_id del usuario
  let { data: usuario } = await supabase
    .from('usuarios')
    .select('empresa_id, nombre')
    .eq('id', user!.id)
    .single()

  // Si no existe el registro, redirigir a setup (no de vuelta a dashboard)
  if (!usuario) {
    redirect('/setup')
  }

  const empresaId = usuario.empresa_id
  const now = new Date()
  const primerDiaMes = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
  const primerDiaMesAnterior = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().split('T')[0]
  const ultimoDiaMesAnterior = new Date(now.getFullYear(), now.getMonth(), 0).toISOString().split('T')[0]
  const hoy = now.toISOString().split('T')[0]

  // Queries paralelas
  const [
    { data: facturasEsteMes },
    { data: facturasMesAnterior },
    { data: presupuestosPendientes },
    { data: facturasVencidas },
    { data: proyectosActivos },
    { data: ultimosPresupuestos },
    { data: ultimasFacturas },
  ] = await Promise.all([
    supabase.from('facturas').select('total').eq('empresa_id', empresaId).gte('fecha_emision', primerDiaMes).neq('estado', 'anulada'),
    supabase.from('facturas').select('total').eq('empresa_id', empresaId).gte('fecha_emision', primerDiaMesAnterior).lte('fecha_emision', ultimoDiaMesAnterior).neq('estado', 'anulada'),
    supabase.from('presupuestos').select('id, total').eq('empresa_id', empresaId).in('estado', ['enviado', 'visto']),
    supabase.from('facturas').select('id, total_pendiente').eq('empresa_id', empresaId).eq('estado', 'vencida'),
    supabase.from('proyectos').select('id').eq('empresa_id', empresaId).in('estado', ['planificacion', 'excavacion', 'instalacion', 'acabado']),
    supabase.from('presupuestos').select('id, numero, titulo, estado, total, fecha_emision, clientes(nombre)').eq('empresa_id', empresaId).order('created_at', { ascending: false }).limit(5),
    supabase.from('facturas').select('id, numero, estado, total, total_pendiente, fecha_vencimiento, clientes(nombre)').eq('empresa_id', empresaId).order('created_at', { ascending: false }).limit(5),
  ])

  const facturacionMes = (facturasEsteMes ?? []).reduce((a, f) => a + Number(f.total), 0)
  const facturacionMesAnterior = (facturasMesAnterior ?? []).reduce((a, f) => a + Number(f.total), 0)
  const pendienteValor = (presupuestosPendientes ?? []).reduce((a, f) => a + Number(f.total), 0)
  const vencidasValor = (facturasVencidas ?? []).reduce((a, f) => a + Number(f.total_pendiente), 0)
  const cambioMes = facturacionMesAnterior > 0
    ? (((facturacionMes - facturacionMesAnterior) / facturacionMesAnterior) * 100).toFixed(1)
    : null

  return (
    <div className="flex flex-col flex-1">
      <Header
        title={`Buenos días, ${usuario.nombre.split(' ')[0]} 👋`}
        subtitle="Aquí tienes el resumen de hoy"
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

      <div className="flex-1 p-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Facturado este mes"
            value={formatCurrency(facturacionMes)}
            change={cambioMes ? `${cambioMes}% vs mes ant.` : undefined}
            changeType={cambioMes ? (parseFloat(cambioMes) >= 0 ? 'up' : 'down') : 'neutral'}
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatCard
            title="Presupuestos activos"
            value={String(presupuestosPendientes?.length ?? 0)}
            change={formatCurrency(pendienteValor)}
            changeType="neutral"
            sub="en juego"
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          />
          <StatCard
            title="Facturas vencidas"
            value={String(facturasVencidas?.length ?? 0)}
            change={vencidasValor > 0 ? formatCurrency(vencidasValor) : undefined}
            changeType={vencidasValor > 0 ? 'down' : 'neutral'}
            sub={vencidasValor > 0 ? 'pendiente de cobro' : 'Todo al día ✓'}
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <StatCard
            title="Proyectos en curso"
            value={String(proyectosActivos?.length ?? 0)}
            sub="obras activas"
            icon={
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
          />
        </div>

        {/* Tablas recientes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Últimos presupuestos */}
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-semibold">Últimos presupuestos</h2>
              <Link href="/presupuestos" className="text-xs text-[var(--color-primary)] hover:underline">Ver todos →</Link>
            </div>
            <div className="divide-y divide-[var(--color-border)]">
              {(ultimosPresupuestos ?? []).length === 0 ? (
                <p className="text-sm text-[var(--color-muted-foreground)] text-center py-8">No hay presupuestos aún</p>
              ) : (
                ultimosPresupuestos!.map((p: any) => (
                  <Link key={p.id} href={`/presupuestos/${p.id}`} className="flex items-center justify-between px-5 py-3 hover:bg-[var(--color-muted)] transition-colors">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--foreground)] truncate">{p.clientes?.nombre}</p>
                      <p className="text-xs text-[var(--color-muted-foreground)]">{p.numero} · {formatDate(p.fecha_emision)}</p>
                    </div>
                    <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                      <PresupuestoBadge estado={p.estado} />
                      <span className="text-sm font-medium">{formatCurrency(p.total)}</span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* Últimas facturas */}
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
              <h2 className="text-sm font-semibold">Últimas facturas</h2>
              <Link href="/facturas" className="text-xs text-[var(--color-primary)] hover:underline">Ver todas →</Link>
            </div>
            <div className="divide-y divide-[var(--color-border)]">
              {(ultimasFacturas ?? []).length === 0 ? (
                <p className="text-sm text-[var(--color-muted-foreground)] text-center py-8">No hay facturas aún</p>
              ) : (
                ultimasFacturas!.map((f: any) => (
                  <Link key={f.id} href={`/facturas/${f.id}`} className="flex items-center justify-between px-5 py-3 hover:bg-[var(--color-muted)] transition-colors">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--foreground)] truncate">{f.clientes?.nombre}</p>
                      <p className="text-xs text-[var(--color-muted-foreground)]">{f.numero} · vence {formatDate(f.fecha_vencimiento)}</p>
                    </div>
                    <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                      <FacturaBadge estado={f.estado} />
                      <span className="text-sm font-medium">{formatCurrency(f.total)}</span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
