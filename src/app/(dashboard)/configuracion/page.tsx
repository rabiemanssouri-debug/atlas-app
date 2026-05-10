import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'

export default async function ConfiguracionPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const user = session?.user
  const { data: usuario } = await supabase
    .from('usuarios')
    .select('*, empresas(*)')
    .eq('id', user!.id)
    .single()

  const empresa = (usuario as any)?.empresas

  return (
    <div className="flex flex-col flex-1">
      <Header title="Configuración" subtitle="Datos de tu empresa y ajustes" />

      <div className="flex-1 p-6 max-w-2xl space-y-6">
        {/* Datos empresa */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
          <h2 className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase tracking-wide mb-4">Tu empresa</h2>
          <div className="space-y-3 text-sm">
            {[
              { label: 'Nombre', value: empresa?.nombre },
              { label: 'NIF/CIF', value: empresa?.nif ?? '—' },
              { label: 'Email', value: empresa?.email },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2 border-b border-[var(--color-border)] last:border-0">
                <span className="text-[var(--color-muted-foreground)]">{label}</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Configuración facturación */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
          <h2 className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase tracking-wide mb-4">Facturación</h2>
          <div className="space-y-3 text-sm">
            {[
              { label: 'Serie presupuesto', value: empresa?.configuracion?.serie_presupuesto ?? 'P' },
              { label: 'Serie factura', value: empresa?.configuracion?.serie_factura ?? 'F' },
              { label: 'IVA por defecto', value: `${empresa?.configuracion?.iva_defecto ?? 21}%` },
              { label: 'Validez presupuesto', value: `${empresa?.configuracion?.dias_validez_presupuesto ?? 30} días` },
              { label: 'Vencimiento factura', value: `${empresa?.configuracion?.dias_vencimiento_factura ?? 30} días` },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-2 border-b border-[var(--color-border)] last:border-0">
                <span className="text-[var(--color-muted-foreground)]">{label}</span>
                <span className="font-medium font-mono">{value}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--color-muted-foreground)] mt-4">Edición de configuración disponible próximamente.</p>
        </div>

        {/* Tu cuenta */}
        <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5">
          <h2 className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase tracking-wide mb-4">Tu cuenta</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-[var(--color-border)]">
              <span className="text-[var(--color-muted-foreground)]">Nombre</span>
              <span className="font-medium">{usuario?.nombre}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[var(--color-border)]">
              <span className="text-[var(--color-muted-foreground)]">Email</span>
              <span className="font-medium">{usuario?.email}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[var(--color-muted-foreground)]">Rol</span>
              <span className="font-medium capitalize">{usuario?.rol}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
