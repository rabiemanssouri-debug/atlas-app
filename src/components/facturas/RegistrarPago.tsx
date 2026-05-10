'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { pagoSchema, type PagoFormData } from '@/lib/validations/factura'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency } from '@/lib/utils'

interface Props {
  facturaId: string
  totalPendiente: number
}

export function RegistrarPago({ facturaId, totalPendiente }: Props) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<PagoFormData>({
    resolver: zodResolver(pagoSchema),
    defaultValues: { importe: totalPendiente, metodo: 'transferencia' },
  })

  async function onSubmit(data: PagoFormData) {
    setLoading(true)
    const supabase = createClient()
    await supabase.from('pagos').insert({ ...data, factura_id: facturaId })
    setLoading(false)
    setOpen(false)
    reset()
    router.refresh()
  }

  const inputClass = "w-full px-3 py-2 border border-[var(--color-border)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] bg-[var(--background)]"

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-xs font-medium hover:opacity-90 transition-opacity"
      >
        Registrar pago
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl shadow-xl w-full max-w-md p-6 animate-in">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-base font-semibold">Registrar pago</h2>
                <p className="text-sm text-[var(--color-muted-foreground)]">Pendiente: {formatCurrency(totalPendiente)}</p>
              </div>
              <button onClick={() => setOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[var(--color-muted)] text-[var(--color-muted-foreground)]">✕</button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Importe *</label>
                <input {...register('importe', { valueAsNumber: true })} type="number" step="0.01" min="0.01" className={inputClass} />
                {errors.importe && <p className="text-xs text-red-600 mt-1">{errors.importe.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Método de pago *</label>
                <select {...register('metodo')} className={inputClass}>
                  <option value="transferencia">Transferencia bancaria</option>
                  <option value="efectivo">Efectivo</option>
                  <option value="tarjeta">Tarjeta</option>
                  <option value="bizum">Bizum</option>
                  <option value="cheque">Cheque</option>
                  <option value="domiciliacion">Domiciliación</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Referencia</label>
                <input {...register('referencia')} placeholder="Nº transferencia, concepto..." className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Notas</label>
                <textarea {...register('notas')} rows={2} className={`${inputClass} resize-none`} />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="flex-1 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-all">
                  {loading ? 'Guardando...' : 'Registrar cobro'}
                </button>
                <button type="button" onClick={() => setOpen(false)} className="px-4 py-2.5 border border-[var(--color-border)] rounded-lg text-sm hover:bg-[var(--color-muted)] transition-all">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
