import { createClient } from '@/lib/supabase/server'
import { Header } from '@/components/layout/Header'
import { PresupuestoBuilder } from '@/components/presupuestos/PresupuestoBuilder'

export default async function NuevoPresupuestoPage({
  searchParams,
}: {
  searchParams: Promise<{ cliente?: string }>
}) {
  const { cliente } = await searchParams
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  const user = session?.user
  const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user!.id).single()

  const { data: clientes } = await supabase
    .from('clientes')
    .select('*')
    .eq('empresa_id', usuario!.empresa_id)
    .is('deleted_at', null)
    .order('nombre')

  return (
    <div className="flex flex-col flex-1">
      <Header title="Nuevo presupuesto" subtitle="Crea y envía tu presupuesto en minutos" />
      <div className="flex-1 p-6 max-w-4xl">
        <PresupuestoBuilder
          clientes={clientes ?? []}
          defaultClienteId={cliente}
        />
      </div>
    </div>
  )
}
