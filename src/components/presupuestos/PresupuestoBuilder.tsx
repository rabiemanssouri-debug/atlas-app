'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { presupuestoSchema, type PresupuestoFormData } from '@/lib/validations/presupuesto'
import { createClient } from '@/lib/supabase/client'
import { formatCurrency, calcularTotales } from '@/lib/utils'
import type { Cliente } from '@/types'
import { addDays, format } from 'date-fns'

interface PresupuestoBuilderProps {
  clientes: Cliente[]
  presupuestoId?: string
  defaultValues?: Partial<PresupuestoFormData>
  defaultClienteId?: string
}

const TIPOS_LINEA = [
  { value: 'producto',   label: 'Producto' },
  { value: 'servicio',   label: 'Servicio' },
  { value: 'mano_obra',  label: 'Mano de obra' },
  { value: 'material',   label: 'Material' },
] as const

function newLinea(orden: number) {
  return {
    id: crypto.randomUUID(),
    orden,
    tipo: 'servicio' as const,
    descripcion: '',
    detalle: '',
    cantidad: 1,
    unidad: 'ud',
    precio_unitario: 0,
    descuento: 0,
    iva: 21,
    subtotal: 0,
  }
}

export function PresupuestoBuilder({ clientes, presupuestoId, defaultValues, defaultClienteId }: PresupuestoBuilderProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { register, control, handleSubmit, watch, setValue, formState: { errors } } = useForm<PresupuestoFormData>({
    resolver: zodResolver(presupuestoSchema),
    defaultValues: defaultValues ?? {
      cliente_id: defaultClienteId ?? '',
      titulo: '',
      fecha_validez: format(addDays(new Date(), 30), 'yyyy-MM-dd'),
      lineas: [newLinea(0)],
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'lineas' })
  const lineas = watch('lineas')

  // Recalcular subtotal de una línea al cambiar valores
  const recalcularLinea = useCallback((index: number) => {
    const l = lineas[index]
    if (!l) return
    const base = l.cantidad * l.precio_unitario
    const baseConDesc = base - base * (l.descuento / 100)
    setValue(`lineas.${index}.subtotal`, baseConDesc)
  }, [lineas, setValue])

  const totales = calcularTotales(lineas.map(l => ({
    cantidad: l.cantidad,
    precio_unitario: l.precio_unitario,
    descuento: l.descuento,
    iva: l.iva,
    subtotal: l.subtotal,
  })))

  async function onSubmit(data: PresupuestoFormData) {
    setLoading(true)
    setError(null)
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const { data: usuario } = await supabase.from('usuarios').select('empresa_id').eq('id', user!.id).single()

    // Obtener número siguiente
    const { count } = await supabase
      .from('presupuestos')
      .select('*', { count: 'exact', head: true })
      .eq('empresa_id', usuario!.empresa_id)

    const year = new Date().getFullYear()
    const num = String((count ?? 0) + 1).padStart(4, '0')
    const numero = `P-${year}-${num}`

    const payload = {
      ...data,
      numero,
      empresa_id: usuario!.empresa_id,
      creado_por_id: user!.id,
      lineas: data.lineas,
      ...totales,
    }

    const { error: err, data: result } = presupuestoId
      ? await supabase.from('presupuestos').update(payload).eq('id', presupuestoId).select().single()
      : await supabase.from('presupuestos').insert(payload).select().single()

    if (err) { setError(err.message); setLoading(false); return }

    router.push(`/presupuestos/${result.id}`)
    router.refresh()
  }

  const inputClass = "w-full px-2.5 py-1.5 border border-[var(--color-border)] rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] bg-[var(--background)]"

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      {/* Cabecera */}
      <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5 space-y-4">
        <h2 className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase tracking-wide">Datos generales</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Cliente *</label>
            <select {...register('cliente_id')} className={inputClass}>
              <option value="">Seleccionar cliente...</option>
              {clientes.map(c => (
                <option key={c.id} value={c.id}>
                  {c.nombre} {c.apellidos ?? ''} {c.razon_social ? `— ${c.razon_social}` : ''}
                </option>
              ))}
            </select>
            {errors.cliente_id && <p className="text-xs text-red-600 mt-1">{errors.cliente_id.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Título del presupuesto *</label>
            <input {...register('titulo')} placeholder="Ej: Instalación piscina 8x4m" className={inputClass} />
            {errors.titulo && <p className="text-xs text-red-600 mt-1">{errors.titulo.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Tipo de obra</label>
            <select {...register('tipo_instalacion')} className={inputClass}>
              <option value="">Seleccionar...</option>
              <option value="nueva">Instalación nueva</option>
              <option value="reforma">Reforma</option>
              <option value="mantenimiento">Mantenimiento</option>
              <option value="reparacion">Reparación</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Válido hasta *</label>
            <input {...register('fecha_validez')} type="date" className={inputClass} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Descripción de la obra</label>
          <textarea {...register('descripcion_obra')} rows={2} placeholder="Describe brevemente el trabajo a realizar..." className={`${inputClass} resize-none`} />
        </div>
      </div>

      {/* Líneas */}
      <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[var(--color-border)]">
          <h2 className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase tracking-wide">Líneas del presupuesto</h2>
        </div>

        {/* Header columnas */}
        <div className="hidden md:grid grid-cols-[2fr_0.6fr_0.8fr_1fr_0.7fr_0.7fr_0.8fr_40px] gap-2 px-5 py-2 bg-[var(--color-muted)] text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide border-b border-[var(--color-border)]">
          <span>Descripción</span>
          <span>Cant.</span>
          <span>Ud.</span>
          <span>Precio</span>
          <span>Dto. %</span>
          <span>IVA %</span>
          <span className="text-right">Subtotal</span>
          <span />
        </div>

        <div className="divide-y divide-[var(--color-border)]">
          {fields.map((field, index) => {
            const l = lineas[index]
            const base = (l?.cantidad ?? 0) * (l?.precio_unitario ?? 0)
            const subtotal = base - base * ((l?.descuento ?? 0) / 100)

            return (
              <div key={field.id} className="px-5 py-3 grid grid-cols-1 md:grid-cols-[2fr_0.6fr_0.8fr_1fr_0.7fr_0.7fr_0.8fr_40px] gap-2 items-start">
                <div>
                  <input
                    {...register(`lineas.${index}.descripcion`)}
                    placeholder="Descripción del item..."
                    className={inputClass}
                    onChange={e => { register(`lineas.${index}.descripcion`).onChange(e); recalcularLinea(index) }}
                  />
                  <input
                    {...register(`lineas.${index}.detalle`)}
                    placeholder="Detalle opcional..."
                    className={`${inputClass} mt-1 text-xs text-[var(--color-muted-foreground)]`}
                  />
                </div>
                <input
                  {...register(`lineas.${index}.cantidad`, { valueAsNumber: true })}
                  type="number" min="0" step="0.001"
                  className={inputClass}
                  onChange={e => { register(`lineas.${index}.cantidad`, { valueAsNumber: true }).onChange(e); recalcularLinea(index) }}
                />
                <input {...register(`lineas.${index}.unidad`)} placeholder="ud" className={inputClass} />
                <input
                  {...register(`lineas.${index}.precio_unitario`, { valueAsNumber: true })}
                  type="number" min="0" step="0.01"
                  className={inputClass}
                  onChange={e => { register(`lineas.${index}.precio_unitario`, { valueAsNumber: true }).onChange(e); recalcularLinea(index) }}
                />
                <input
                  {...register(`lineas.${index}.descuento`, { valueAsNumber: true })}
                  type="number" min="0" max="100" step="0.1"
                  className={inputClass}
                  onChange={e => { register(`lineas.${index}.descuento`, { valueAsNumber: true }).onChange(e); recalcularLinea(index) }}
                />
                <select {...register(`lineas.${index}.iva`, { valueAsNumber: true })} className={inputClass}>
                  <option value={0}>0%</option>
                  <option value={10}>10%</option>
                  <option value={21}>21%</option>
                </select>
                <div className="text-right text-sm font-medium pt-1.5">{formatCurrency(subtotal)}</div>
                <button type="button" onClick={() => remove(index)} className="mt-1 w-8 h-8 flex items-center justify-center rounded-md hover:bg-red-50 text-[var(--color-muted-foreground)] hover:text-red-500 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )
          })}
        </div>

        <div className="px-5 py-3 border-t border-[var(--color-border)]">
          <button
            type="button"
            onClick={() => append(newLinea(fields.length))}
            className="flex items-center gap-2 text-sm text-[var(--color-primary)] hover:underline"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Añadir línea
          </button>
        </div>

        {/* Totales */}
        <div className="px-5 py-4 border-t border-[var(--color-border)] bg-[var(--color-muted)] flex justify-end">
          <div className="w-64 space-y-1.5 text-sm">
            <div className="flex justify-between text-[var(--color-muted-foreground)]">
              <span>Subtotal</span>
              <span>{formatCurrency(totales.subtotal)}</span>
            </div>
            {totales.descuento_total > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Descuento</span>
                <span>-{formatCurrency(totales.descuento_total)}</span>
              </div>
            )}
            <div className="flex justify-between text-[var(--color-muted-foreground)]">
              <span>Base imponible</span>
              <span>{formatCurrency(totales.base_imponible)}</span>
            </div>
            <div className="flex justify-between text-[var(--color-muted-foreground)]">
              <span>IVA</span>
              <span>{formatCurrency(totales.iva_total)}</span>
            </div>
            <div className="flex justify-between font-semibold text-base pt-1 border-t border-[var(--color-border)]">
              <span>Total</span>
              <span>{formatCurrency(totales.total)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Condiciones y notas */}
      <div className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-xl p-5 space-y-4">
        <h2 className="text-xs font-semibold text-[var(--color-muted-foreground)] uppercase tracking-wide">Condiciones y notas</h2>
        <div>
          <label className="block text-sm font-medium mb-1.5">Condiciones del presupuesto</label>
          <textarea
            {...register('condiciones')}
            rows={3}
            placeholder="Ej: Precio fijo garantizado. Plazo de ejecución: 3-7 días laborables. Garantía de 2 años..."
            className={`${inputClass} resize-none`}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Notas para el cliente</label>
          <textarea {...register('notas_cliente')} rows={2} placeholder="Visible en el PDF enviado al cliente..." className={`${inputClass} resize-none`} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Notas internas</label>
          <textarea {...register('notas')} rows={2} placeholder="Solo visible para tu equipo..." className={`${inputClass} resize-none`} />
        </div>
      </div>

      {/* Acciones */}
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-60 transition-all"
        >
          {loading ? 'Guardando...' : presupuestoId ? 'Actualizar presupuesto' : 'Crear presupuesto'}
        </button>
        <button type="button" onClick={() => router.back()} className="px-4 py-2.5 border border-[var(--color-border)] rounded-lg text-sm hover:bg-[var(--color-muted)] transition-all">
          Cancelar
        </button>
      </div>
    </form>
  )
}
