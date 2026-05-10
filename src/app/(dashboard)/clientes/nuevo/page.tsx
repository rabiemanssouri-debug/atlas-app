import { Header } from '@/components/layout/Header'
import { ClienteForm } from '@/components/clientes/ClienteForm'

export default function NuevoClientePage() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Nuevo cliente" subtitle="Añade los datos del cliente" />
      <div className="flex-1 p-6 max-w-2xl">
        <ClienteForm />
      </div>
    </div>
  )
}
