'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { clienteSchema, type ClienteFormData } from '@/lib/validations/cliente'
import { createClient } from '@/lib/supabase/client'

interface ClienteFormProps {
  clienteId?: string
  defaultValues?: Partial<ClienteFormData>
}

export function ClienteForm({ clienteId, defaultValues }: ClienteFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ClienteFormData>({
    resolver: zodResolver(clienteSchema),
    defaultValues: defaultValues ?? { tipo: 'particular' },
  })

  const tipo = watch('tipo')

  async function onSubmit(data: ClienteFormData) {
    setLoading(true)
    setError(null)
    const supabase = createClient()

    const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', (await supabase.auth.getUser()).data.user!.id).single()

    const payload = { ...data, empresa_id: usuario!.empresa_id }

    const { error: err } = clienteId
      ? await supabase.from('clientes').update(payload).eq('id', clienteId)
      : await supabase.from('clientes').insert(payload)

    if (err) { setError(err.message); setLoading(false); return }

    router.push('/clientes')
    router.refresh()
  }

  const inputClass = "w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--background)] transition-all"
  const labelClass = "block text-sm font-medium mb-1.5"
  const errorClass = "text-xs text-red-600 mt-1"

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      {/* Tipo */}
      <div>
        <label className={labelClass}>Tipo de cliente</label>
        <div className="flex gap-2">
          {(['particular', 'empresa', 'autonomo'] as const).map(t => (
            <label key={t} className="flex-1">
              <input type="radio" value={t} {...register('tipo')} className="sr-only" />
              <div className={`text-center py-2 px-3 border rounded-lg text-sm cursor-pointer transition-all ${tipo === t ? 'border-[var(--color-primary)] bg-blue-50 text-[var(--color-primary)] font-medium' : 'border-[var(--color-border)] text-[var(--color-muted-foreground)] hover:border-[var(--color-muted-foreground)]'}`}>
                {t === 'particular' ? 'Particular' : t === 'empresa' ? 'Empresa' : 'Autónomo'}
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Nombre */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Nombre *</label>
          <input {...register('nombre')} placeholder="Carlos" className={inputClass} />
          {errors.nombre && <p className={errorClass}>{errors.nombre.message}</p>}
        </div>
        <div>
          <label className={labelClass}>{tipo === 'empresa' ? 'Razón social' : 'Apellidos'}</label>
          {tipo === 'empresa'
            ? <input {...register('razon_social')} placeholder="Empresa S.L." className={inputClass} />
            : <input {...register('apellidos')} placeholder="García López" className={inputClass} />
          }
        </div>
      </div>

      {/* NIF / Email / Tel */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className={labelClass}>NIF / CIF</label>
          <input {...register('nif')} placeholder="12345678A" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input {...register('email')} type="email" placeholder="cliente@email.com" className={inputClass} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Teléfono</label>
            <input {...register('telefono')} placeholder="+34 600 000 000" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>WhatsApp</label>
            <input {...register('whatsapp')} placeholder="+34 600 000 000" className={inputClass} />
          </div>
        </div>
      </div>

      {/* Dirección fiscal */}
      <div>
        <h3 className="text-sm font-semibold mb-3 text-[var(--color-muted-foreground)] uppercase tracking-wide">Dirección fiscal</h3>
        <div className="space-y-3">
          <input {...register('direccion_fiscal.calle')} placeholder="Calle, número, piso" className={inputClass} />
          <div className="grid grid-cols-3 gap-3">
            <input {...register('direccion_fiscal.cp')} placeholder="CP" className={inputClass} />
            <input {...register('direccion_fiscal.ciudad')} placeholder="Ciudad" className={`${inputClass} col-span-2`} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input {...register('direccion_fiscal.provincia')} placeholder="Provincia" className={inputClass} />
            <input {...register('direccion_fiscal.pais')} placeholder="País" defaultValue="España" className={inputClass} />
          </div>
        </div>
      </div>

      {/* Notas */}
      <div>
        <label className={labelClass}>Notas internas</label>
        <textarea
          {...register('notas')}
          rows={3}
          placeholder="Notas visibles solo para tu equipo..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Acciones */}
      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-all"
        >
          {loading ? 'Guardando...' : clienteId ? 'Actualizar cliente' : 'Crear cliente'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2 border border-[var(--color-border)] rounded-lg text-sm hover:bg-[var(--color-muted)] transition-all"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}
