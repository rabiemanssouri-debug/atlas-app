import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow } from 'date-fns'
import { es } from 'date-fns/locale'
import type { PresupuestoEstado, FacturaEstado, ProyectoEstado } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'EUR'): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'dd/MM/yyyy', { locale: es })
}

export function formatDateLong(date: string | Date): string {
  return format(new Date(date), "d 'de' MMMM 'de' yyyy", { locale: es })
}

export function formatRelative(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { locale: es, addSuffix: true })
}

export function calcularLinea(
  cantidad: number,
  precioUnitario: number,
  descuento: number,
  iva: number
) {
  const base = cantidad * precioUnitario
  const descuentoImporte = base * (descuento / 100)
  const baseConDescuento = base - descuentoImporte
  const ivaImporte = baseConDescuento * (iva / 100)
  return {
    subtotal: baseConDescuento,
    ivaImporte,
    total: baseConDescuento + ivaImporte,
  }
}

export function calcularTotales(lineas: Array<{
  cantidad: number
  precio_unitario: number
  descuento: number
  iva: number
  subtotal: number
}>) {
  const subtotal = lineas.reduce((acc, l) => acc + l.cantidad * l.precio_unitario, 0)
  const descuento_total = lineas.reduce(
    (acc, l) => acc + l.cantidad * l.precio_unitario * (l.descuento / 100),
    0
  )
  const base_imponible = subtotal - descuento_total
  const iva_total = lineas.reduce(
    (acc, l) => acc + l.subtotal * (l.iva / 100),
    0
  )
  const total = base_imponible + iva_total
  return { subtotal, descuento_total, base_imponible, iva_total, total }
}

export function generarNumeroPresupuesto(serie: string, ultimo: number): string {
  const year = new Date().getFullYear()
  const num = String(ultimo + 1).padStart(4, '0')
  return `${serie}-${year}-${num}`
}

export function generarNumeroFactura(serie: string, ultimo: number): string {
  const year = new Date().getFullYear()
  const num = String(ultimo + 1).padStart(4, '0')
  return `${serie}-${year}-${num}`
}

export const PRESUPUESTO_ESTADO_CONFIG: Record<
  PresupuestoEstado,
  { label: string; color: string; bg: string }
> = {
  borrador:   { label: 'Borrador',   color: 'text-zinc-600',   bg: 'bg-zinc-100' },
  enviado:    { label: 'Enviado',    color: 'text-blue-600',   bg: 'bg-blue-50' },
  visto:      { label: 'Visto',      color: 'text-purple-600', bg: 'bg-purple-50' },
  aceptado:   { label: 'Aceptado',   color: 'text-green-600',  bg: 'bg-green-50' },
  rechazado:  { label: 'Rechazado',  color: 'text-red-600',    bg: 'bg-red-50' },
  expirado:   { label: 'Expirado',   color: 'text-orange-600', bg: 'bg-orange-50' },
  convertido: { label: 'Convertido', color: 'text-teal-600',   bg: 'bg-teal-50' },
}

export const FACTURA_ESTADO_CONFIG: Record<
  FacturaEstado,
  { label: string; color: string; bg: string }
> = {
  pendiente:            { label: 'Pendiente',   color: 'text-yellow-700', bg: 'bg-yellow-50' },
  parcialmente_pagada:  { label: 'Parcial',     color: 'text-blue-600',   bg: 'bg-blue-50' },
  pagada:               { label: 'Pagada',      color: 'text-green-600',  bg: 'bg-green-50' },
  vencida:              { label: 'Vencida',     color: 'text-red-600',    bg: 'bg-red-50' },
  anulada:              { label: 'Anulada',     color: 'text-zinc-500',   bg: 'bg-zinc-100' },
}

export const PROYECTO_ESTADO_CONFIG: Record<
  ProyectoEstado,
  { label: string; color: string; bg: string; step: number }
> = {
  pendiente:     { label: 'Pendiente',     color: 'text-zinc-600',   bg: 'bg-zinc-100',   step: 0 },
  planificacion: { label: 'Planificación', color: 'text-blue-600',   bg: 'bg-blue-50',    step: 1 },
  excavacion:    { label: 'Excavación',    color: 'text-orange-600', bg: 'bg-orange-50',  step: 2 },
  instalacion:   { label: 'Instalación',  color: 'text-purple-600', bg: 'bg-purple-50',  step: 3 },
  acabado:       { label: 'Acabado',      color: 'text-indigo-600', bg: 'bg-indigo-50',  step: 4 },
  entregado:     { label: 'Entregado',    color: 'text-green-600',  bg: 'bg-green-50',   step: 5 },
  cancelado:     { label: 'Cancelado',    color: 'text-red-600',    bg: 'bg-red-50',     step: -1 },
}
