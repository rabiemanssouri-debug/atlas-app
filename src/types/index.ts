export type ClienteTipo = 'particular' | 'empresa' | 'autonomo'
export type PresupuestoEstado = 'borrador' | 'enviado' | 'visto' | 'aceptado' | 'rechazado' | 'expirado' | 'convertido'
export type FacturaEstado = 'pendiente' | 'parcialmente_pagada' | 'pagada' | 'vencida' | 'anulada'
export type ProyectoEstado = 'pendiente' | 'planificacion' | 'excavacion' | 'instalacion' | 'acabado' | 'entregado' | 'cancelado'
export type MetodoPago = 'transferencia' | 'efectivo' | 'tarjeta' | 'cheque' | 'bizum' | 'domiciliacion'
export type RolUsuario = 'admin' | 'empleado'

export interface Empresa {
  id: string
  nombre: string
  nif: string
  email: string
  telefono?: string
  logo?: string
  direccion?: DireccionJson
  configuracion?: EmpresaConfig
  created_at: string
}

export interface EmpresaConfig {
  iva_defecto: number
  moneda: string
  serie_presupuesto: string
  serie_factura: string
  dias_validez_presupuesto: number
  dias_vencimiento_factura: number
  condiciones_defecto?: string
}

export interface DireccionJson {
  calle?: string
  ciudad?: string
  cp?: string
  provincia?: string
  pais?: string
}

export interface Usuario {
  id: string
  empresa_id: string
  nombre: string
  email: string
  avatar?: string
  rol: RolUsuario
  created_at: string
}

export interface Cliente {
  id: string
  empresa_id: string
  tipo: ClienteTipo
  nombre: string
  apellidos?: string
  razon_social?: string
  nif?: string
  email?: string
  telefono?: string
  whatsapp?: string
  direccion_fiscal?: DireccionJson
  direccion_obra?: DireccionJson
  notas?: string
  etiquetas?: string[]
  created_at: string
  updated_at: string
}

export interface CatalogoItem {
  id: string
  empresa_id: string
  categoria: string
  codigo?: string
  nombre: string
  descripcion?: string
  unidad: string
  precio_base: number
  iva: number
  activo: boolean
  created_at: string
}

export interface LineaItem {
  id: string
  orden: number
  tipo: 'producto' | 'servicio' | 'mano_obra' | 'material' | 'seccion'
  descripcion: string
  detalle?: string
  cantidad: number
  unidad: string
  precio_unitario: number
  descuento: number
  iva: number
  subtotal: number
  catalogo_item_id?: string
}

export interface Presupuesto {
  id: string
  empresa_id: string
  cliente_id: string
  creado_por_id: string
  numero: string
  titulo: string
  estado: PresupuestoEstado
  fecha_emision: string
  fecha_validez: string
  fecha_aceptacion?: string
  fecha_rechazo?: string
  direccion_obra?: DireccionJson
  descripcion_obra?: string
  tipo_instalacion?: string
  lineas: LineaItem[]
  subtotal: number
  descuento_total: number
  base_imponible: number
  iva_total: number
  total: number
  condiciones?: string
  notas?: string
  notas_cliente?: string
  token_publico: string
  visto_en?: string
  cliente?: Cliente
  created_at: string
  updated_at: string
}

export interface Factura {
  id: string
  empresa_id: string
  cliente_id: string
  creado_por_id: string
  presupuesto_id?: string
  numero: string
  serie: string
  estado: FacturaEstado
  fecha_emision: string
  fecha_vencimiento: string
  datos_cliente: Record<string, unknown>
  datos_empresa: Record<string, unknown>
  lineas: LineaItem[]
  subtotal: number
  descuento_total: number
  base_imponible: number
  iva_total: number
  total: number
  total_pagado: number
  total_pendiente: number
  notas?: string
  pdf?: string
  token_publico: string
  cliente?: Cliente
  pagos?: Pago[]
  created_at: string
  updated_at: string
}

export interface Pago {
  id: string
  factura_id: string
  fecha: string
  importe: number
  metodo: MetodoPago
  referencia?: string
  notas?: string
}

export interface Proyecto {
  id: string
  empresa_id: string
  cliente_id: string
  nombre: string
  descripcion?: string
  estado: ProyectoEstado
  prioridad: number
  tipo: string
  modelo?: string
  dimensiones?: { largo?: number; ancho?: number; profundidad?: number }
  fecha_inicio?: string
  fecha_fin_prevista?: string
  fecha_fin_real?: string
  equipo_asignado?: string[]
  notas?: string
  cliente?: Cliente
  created_at: string
  updated_at: string
}

export interface DashboardStats {
  facturacion_mes: number
  facturacion_mes_anterior: number
  presupuestos_pendientes: number
  presupuestos_pendientes_valor: number
  facturas_vencidas: number
  facturas_vencidas_valor: number
  proyectos_activos: number
  cobrado_mes: number
}
