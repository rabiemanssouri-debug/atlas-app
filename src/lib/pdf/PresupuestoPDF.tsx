'use client'

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from '@react-pdf/renderer'
import type { Presupuesto, Empresa } from '@/types'
import { formatCurrency, formatDate } from '@/lib/utils'

// Estilos del PDF — diseño premium tipo Stripe
const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    paddingTop: 40,
    paddingBottom: 50,
    paddingHorizontal: 50,
    color: '#09090b',
    backgroundColor: '#ffffff',
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 36,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e4e4e7',
  },
  empresa: {
    flex: 1,
  },
  empresaNombre: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    color: '#09090b',
    marginBottom: 4,
  },
  empresaDetalle: {
    fontSize: 9,
    color: '#71717a',
    marginBottom: 2,
  },
  docInfo: {
    alignItems: 'flex-end',
  },
  docTitulo: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    color: '#2563eb',
    marginBottom: 6,
    letterSpacing: 1,
  },
  docNumero: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#09090b',
    marginBottom: 4,
  },
  docFecha: {
    fontSize: 9,
    color: '#71717a',
    marginBottom: 2,
  },
  // Sección cliente/empresa
  partiesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  partyBox: {
    flex: 1,
    marginRight: 16,
  },
  partyBoxLast: {
    flex: 1,
    alignItems: 'flex-end',
  },
  partyLabel: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#71717a',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  partyNombre: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#09090b',
    marginBottom: 3,
  },
  partyDetalle: {
    fontSize: 9,
    color: '#52525b',
    marginBottom: 2,
  },
  // Descripción obra
  obraBox: {
    backgroundColor: '#f4f4f5',
    borderRadius: 4,
    padding: 12,
    marginBottom: 24,
  },
  obraLabel: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#71717a',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  obraText: {
    fontSize: 9,
    color: '#52525b',
  },
  // Tabla de líneas
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f4f4f5',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 4,
    marginBottom: 0,
  },
  tableHeaderText: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#71717a',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f4f4f5',
  },
  tableRowAlt: {
    backgroundColor: '#fafafa',
  },
  colDesc: { flex: 3 },
  colCant: { flex: 0.8, alignItems: 'flex-end' },
  colPrecio: { flex: 1.2, alignItems: 'flex-end' },
  colDto: { flex: 0.8, alignItems: 'flex-end' },
  colIva: { flex: 0.8, alignItems: 'flex-end' },
  colSubtotal: { flex: 1.2, alignItems: 'flex-end' },
  cellText: {
    fontSize: 9,
    color: '#09090b',
  },
  cellSubText: {
    fontSize: 8,
    color: '#71717a',
    marginTop: 2,
  },
  cellMuted: {
    fontSize: 9,
    color: '#71717a',
  },
  cellBold: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
  },
  // Totales
  totalesContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
  },
  totalesBox: {
    width: 220,
  },
  totalesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  totalesLabel: {
    fontSize: 9,
    color: '#71717a',
  },
  totalesValue: {
    fontSize: 9,
    color: '#09090b',
    fontFamily: 'Helvetica-Bold',
  },
  totalesDivider: {
    borderTopWidth: 1,
    borderTopColor: '#e4e4e7',
    marginVertical: 6,
  },
  totalFinalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    backgroundColor: '#2563eb',
    paddingHorizontal: 10,
    borderRadius: 4,
    marginTop: 4,
  },
  totalFinalLabel: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#ffffff',
  },
  totalFinalValue: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#ffffff',
  },
  // Condiciones
  condicionesBox: {
    marginTop: 28,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e4e4e7',
  },
  condicionesLabel: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#71717a',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  condicionesText: {
    fontSize: 8.5,
    color: '#52525b',
    lineHeight: 1.5,
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 24,
    left: 50,
    right: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e4e4e7',
    paddingTop: 10,
  },
  footerText: {
    fontSize: 8,
    color: '#a1a1aa',
  },
  footerBadge: {
    fontSize: 8,
    color: '#2563eb',
    fontFamily: 'Helvetica-Bold',
  },
})

interface PresupuestoPDFProps {
  presupuesto: Presupuesto & { clientes?: any }
  empresa: Partial<Empresa>
}

export function PresupuestoPDF({ presupuesto, empresa }: PresupuestoPDFProps) {
  const lineas = presupuesto.lineas ?? []
  const cliente = presupuesto.clientes

  return (
    <Document
      title={`Presupuesto ${presupuesto.numero}`}
      author={empresa.nombre}
      creator="Atlas — Sistema de gestión"
    >
      <Page size="A4" style={styles.page}>

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.empresa}>
            <Text style={styles.empresaNombre}>{empresa.nombre ?? 'Tu empresa'}</Text>
            {empresa.nif && <Text style={styles.empresaDetalle}>NIF: {empresa.nif}</Text>}
            {empresa.email && <Text style={styles.empresaDetalle}>{empresa.email}</Text>}
            {(empresa.direccion as any)?.calle && (
              <Text style={styles.empresaDetalle}>
                {(empresa.direccion as any).calle}
                {(empresa.direccion as any).cp ? `, ${(empresa.direccion as any).cp}` : ''}
                {(empresa.direccion as any).ciudad ? ` ${(empresa.direccion as any).ciudad}` : ''}
              </Text>
            )}
          </View>
          <View style={styles.docInfo}>
            <Text style={styles.docTitulo}>PRESUPUESTO</Text>
            <Text style={styles.docNumero}>{presupuesto.numero}</Text>
            <Text style={styles.docFecha}>Emitido: {formatDate(presupuesto.fecha_emision)}</Text>
            <Text style={styles.docFecha}>Válido hasta: {formatDate(presupuesto.fecha_validez)}</Text>
          </View>
        </View>

        {/* CLIENTE Y EMPRESA */}
        <View style={styles.partiesRow}>
          <View style={styles.partyBox}>
            <Text style={styles.partyLabel}>Presupuesto para</Text>
            <Text style={styles.partyNombre}>
              {cliente?.nombre} {cliente?.apellidos ?? ''}
            </Text>
            {cliente?.razon_social && <Text style={styles.partyDetalle}>{cliente.razon_social}</Text>}
            {cliente?.nif && <Text style={styles.partyDetalle}>NIF: {cliente.nif}</Text>}
            {cliente?.email && <Text style={styles.partyDetalle}>{cliente.email}</Text>}
            {cliente?.telefono && <Text style={styles.partyDetalle}>{cliente.telefono}</Text>}
          </View>
          {presupuesto.descripcion_obra && (
            <View style={styles.partyBoxLast}>
              <Text style={styles.partyLabel}>Descripción de la obra</Text>
              <Text style={styles.partyDetalle}>{presupuesto.descripcion_obra}</Text>
              {presupuesto.tipo_instalacion && (
                <Text style={styles.partyDetalle}>Tipo: {presupuesto.tipo_instalacion}</Text>
              )}
            </View>
          )}
        </View>

        {/* TABLA DE LÍNEAS */}
        <View style={styles.tableHeader}>
          <View style={styles.colDesc}><Text style={styles.tableHeaderText}>Descripción</Text></View>
          <View style={styles.colCant}><Text style={styles.tableHeaderText}>Cant.</Text></View>
          <View style={styles.colPrecio}><Text style={styles.tableHeaderText}>Precio</Text></View>
          <View style={styles.colDto}><Text style={styles.tableHeaderText}>Dto.</Text></View>
          <View style={styles.colIva}><Text style={styles.tableHeaderText}>IVA</Text></View>
          <View style={styles.colSubtotal}><Text style={styles.tableHeaderText}>Subtotal</Text></View>
        </View>

        {lineas.map((linea: any, i: number) => (
          <View key={i} style={[styles.tableRow, i % 2 === 1 ? styles.tableRowAlt : {}]}>
            <View style={styles.colDesc}>
              <Text style={styles.cellText}>{linea.descripcion}</Text>
              {linea.detalle && <Text style={styles.cellSubText}>{linea.detalle}</Text>}
            </View>
            <View style={styles.colCant}>
              <Text style={styles.cellMuted}>{linea.cantidad} {linea.unidad}</Text>
            </View>
            <View style={styles.colPrecio}>
              <Text style={styles.cellMuted}>{formatCurrency(linea.precio_unitario)}</Text>
            </View>
            <View style={styles.colDto}>
              <Text style={styles.cellMuted}>{linea.descuento > 0 ? `${linea.descuento}%` : '—'}</Text>
            </View>
            <View style={styles.colIva}>
              <Text style={styles.cellMuted}>{linea.iva}%</Text>
            </View>
            <View style={styles.colSubtotal}>
              <Text style={styles.cellBold}>{formatCurrency(linea.subtotal)}</Text>
            </View>
          </View>
        ))}

        {/* TOTALES */}
        <View style={styles.totalesContainer}>
          <View style={styles.totalesBox}>
            <View style={styles.totalesRow}>
              <Text style={styles.totalesLabel}>Subtotal</Text>
              <Text style={styles.totalesValue}>{formatCurrency(presupuesto.subtotal)}</Text>
            </View>
            {presupuesto.descuento_total > 0 && (
              <View style={styles.totalesRow}>
                <Text style={[styles.totalesLabel, { color: '#16a34a' }]}>Descuento</Text>
                <Text style={[styles.totalesValue, { color: '#16a34a' }]}>-{formatCurrency(presupuesto.descuento_total)}</Text>
              </View>
            )}
            <View style={styles.totalesRow}>
              <Text style={styles.totalesLabel}>Base imponible</Text>
              <Text style={styles.totalesValue}>{formatCurrency(presupuesto.base_imponible)}</Text>
            </View>
            <View style={styles.totalesRow}>
              <Text style={styles.totalesLabel}>IVA</Text>
              <Text style={styles.totalesValue}>{formatCurrency(presupuesto.iva_total)}</Text>
            </View>
            <View style={styles.totalesDivider} />
            <View style={styles.totalFinalRow}>
              <Text style={styles.totalFinalLabel}>TOTAL</Text>
              <Text style={styles.totalFinalValue}>{formatCurrency(presupuesto.total)}</Text>
            </View>
          </View>
        </View>

        {/* CONDICIONES */}
        {presupuesto.condiciones && (
          <View style={styles.condicionesBox}>
            <Text style={styles.condicionesLabel}>Condiciones y términos</Text>
            <Text style={styles.condicionesText}>{presupuesto.condiciones}</Text>
          </View>
        )}

        {/* NOTAS PARA EL CLIENTE */}
        {presupuesto.notas_cliente && (
          <View style={{ marginTop: 16 }}>
            <Text style={styles.condicionesLabel}>Notas</Text>
            <Text style={styles.condicionesText}>{presupuesto.notas_cliente}</Text>
          </View>
        )}

        {/* FOOTER */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            {empresa.nombre} · {empresa.nif ?? ''} · {empresa.email ?? ''}
          </Text>
          <Text style={styles.footerBadge}>Generado con Atlas</Text>
        </View>

      </Page>
    </Document>
  )
}
