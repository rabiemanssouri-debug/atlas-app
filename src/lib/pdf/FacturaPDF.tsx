'use client'

import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer'
import type { Factura, Empresa } from '@/types'
import { formatCurrency, formatDate } from '@/lib/utils'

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 36,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e4e4e7',
  },
  empresaNombre: { fontSize: 16, fontFamily: 'Helvetica-Bold', marginBottom: 4 },
  empresaDetalle: { fontSize: 9, color: '#71717a', marginBottom: 2 },
  docTitulo: { fontSize: 22, fontFamily: 'Helvetica-Bold', color: '#09090b', marginBottom: 6, letterSpacing: 1 },
  docNumero: { fontSize: 11, fontFamily: 'Helvetica-Bold', marginBottom: 4 },
  docFecha: { fontSize: 9, color: '#71717a', marginBottom: 2 },
  docInfo: { alignItems: 'flex-end' },
  partiesRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 28 },
  partyBox: { flex: 1, marginRight: 16 },
  partyBoxRight: { flex: 1, alignItems: 'flex-end' },
  partyLabel: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#71717a', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 },
  partyNombre: { fontSize: 11, fontFamily: 'Helvetica-Bold', marginBottom: 3 },
  partyDetalle: { fontSize: 9, color: '#52525b', marginBottom: 2 },
  tableHeader: { flexDirection: 'row', backgroundColor: '#f4f4f5', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 4 },
  tableHeaderText: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#71717a', textTransform: 'uppercase', letterSpacing: 0.5 },
  tableRow: { flexDirection: 'row', paddingVertical: 9, paddingHorizontal: 10, borderBottomWidth: 1, borderBottomColor: '#f4f4f5' },
  tableRowAlt: { backgroundColor: '#fafafa' },
  colDesc: { flex: 3 },
  colCant: { flex: 0.8, alignItems: 'flex-end' },
  colPrecio: { flex: 1.2, alignItems: 'flex-end' },
  colIva: { flex: 0.8, alignItems: 'flex-end' },
  colSubtotal: { flex: 1.2, alignItems: 'flex-end' },
  cellText: { fontSize: 9 },
  cellMuted: { fontSize: 9, color: '#71717a' },
  cellBold: { fontSize: 9, fontFamily: 'Helvetica-Bold' },
  totalesContainer: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 16 },
  totalesBox: { width: 220 },
  totalesRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  totalesLabel: { fontSize: 9, color: '#71717a' },
  totalesValue: { fontSize: 9, fontFamily: 'Helvetica-Bold' },
  totalesDivider: { borderTopWidth: 1, borderTopColor: '#e4e4e7', marginVertical: 6 },
  totalFinalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, backgroundColor: '#09090b', paddingHorizontal: 10, borderRadius: 4, marginTop: 4 },
  totalFinalLabel: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: '#ffffff' },
  totalFinalValue: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: '#ffffff' },
  // Estado badge
  estadoBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4, marginBottom: 8, alignSelf: 'flex-start' },
  estadoText: { fontSize: 9, fontFamily: 'Helvetica-Bold' },
  // Pagos
  pagosSection: { marginTop: 24, paddingTop: 16, borderTopWidth: 1, borderTopColor: '#e4e4e7' },
  pagosLabel: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#71717a', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 },
  pagoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 3 },
  pagoText: { fontSize: 9, color: '#52525b' },
  pagoImporte: { fontSize: 9, fontFamily: 'Helvetica-Bold', color: '#16a34a' },
  footer: {
    position: 'absolute', bottom: 24, left: 50, right: 50,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderTopWidth: 1, borderTopColor: '#e4e4e7', paddingTop: 10,
  },
  footerText: { fontSize: 8, color: '#a1a1aa' },
  footerBadge: { fontSize: 8, color: '#09090b', fontFamily: 'Helvetica-Bold' },
})

interface FacturaPDFProps {
  factura: Factura & { clientes?: any }
  empresa: Partial<Empresa>
  pagos?: Array<{ fecha: string; importe: number; metodo: string; referencia?: string }>
}

export function FacturaPDF({ factura, empresa, pagos = [] }: FacturaPDFProps) {
  const lineas = factura.lineas ?? []
  const cliente = factura.clientes

  return (
    <Document title={`Factura ${factura.numero}`} author={empresa.nombre} creator="Atlas">
      <Page size="A4" style={styles.page}>

        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.empresaNombre}>{empresa.nombre ?? 'Tu empresa'}</Text>
            {empresa.nif && <Text style={styles.empresaDetalle}>NIF: {empresa.nif}</Text>}
            {empresa.email && <Text style={styles.empresaDetalle}>{empresa.email}</Text>}
          </View>
          <View style={styles.docInfo}>
            <Text style={styles.docTitulo}>FACTURA</Text>
            <Text style={styles.docNumero}>{factura.numero}</Text>
            <Text style={styles.docFecha}>Emitida: {formatDate(factura.fecha_emision)}</Text>
            <Text style={styles.docFecha}>Vence: {formatDate(factura.fecha_vencimiento)}</Text>
          </View>
        </View>

        {/* CLIENTE */}
        <View style={styles.partiesRow}>
          <View style={styles.partyBox}>
            <Text style={styles.partyLabel}>Facturar a</Text>
            <Text style={styles.partyNombre}>{cliente?.nombre} {cliente?.apellidos ?? ''}</Text>
            {cliente?.razon_social && <Text style={styles.partyDetalle}>{cliente.razon_social}</Text>}
            {cliente?.nif && <Text style={styles.partyDetalle}>NIF: {cliente.nif}</Text>}
            {cliente?.email && <Text style={styles.partyDetalle}>{cliente.email}</Text>}
          </View>
          <View style={styles.partyBoxRight}>
            <Text style={styles.partyLabel}>Estado</Text>
            <View style={[styles.estadoBadge, { backgroundColor: factura.estado === 'pagada' ? '#dcfce7' : '#fef9c3' }]}>
              <Text style={[styles.estadoText, { color: factura.estado === 'pagada' ? '#16a34a' : '#ca8a04' }]}>
                {factura.estado === 'pagada' ? 'PAGADA' : factura.estado === 'vencida' ? 'VENCIDA' : 'PENDIENTE'}
              </Text>
            </View>
            {Number(factura.total_pendiente) > 0 && (
              <Text style={[styles.partyDetalle, { color: '#dc2626', fontFamily: 'Helvetica-Bold' }]}>
                Pendiente: {formatCurrency(factura.total_pendiente)}
              </Text>
            )}
          </View>
        </View>

        {/* TABLA LÍNEAS */}
        <View style={styles.tableHeader}>
          <View style={styles.colDesc}><Text style={styles.tableHeaderText}>Descripción</Text></View>
          <View style={styles.colCant}><Text style={styles.tableHeaderText}>Cant.</Text></View>
          <View style={styles.colPrecio}><Text style={styles.tableHeaderText}>Precio</Text></View>
          <View style={styles.colIva}><Text style={styles.tableHeaderText}>IVA</Text></View>
          <View style={styles.colSubtotal}><Text style={styles.tableHeaderText}>Subtotal</Text></View>
        </View>

        {lineas.map((l: any, i: number) => (
          <View key={i} style={[styles.tableRow, i % 2 === 1 ? styles.tableRowAlt : {}]}>
            <View style={styles.colDesc}><Text style={styles.cellText}>{l.descripcion}</Text></View>
            <View style={styles.colCant}><Text style={styles.cellMuted}>{l.cantidad} {l.unidad}</Text></View>
            <View style={styles.colPrecio}><Text style={styles.cellMuted}>{formatCurrency(l.precio_unitario)}</Text></View>
            <View style={styles.colIva}><Text style={styles.cellMuted}>{l.iva}%</Text></View>
            <View style={styles.colSubtotal}><Text style={styles.cellBold}>{formatCurrency(l.subtotal)}</Text></View>
          </View>
        ))}

        {/* TOTALES */}
        <View style={styles.totalesContainer}>
          <View style={styles.totalesBox}>
            <View style={styles.totalesRow}>
              <Text style={styles.totalesLabel}>Base imponible</Text>
              <Text style={styles.totalesValue}>{formatCurrency(factura.base_imponible)}</Text>
            </View>
            <View style={styles.totalesRow}>
              <Text style={styles.totalesLabel}>IVA</Text>
              <Text style={styles.totalesValue}>{formatCurrency(factura.iva_total)}</Text>
            </View>
            <View style={styles.totalesDivider} />
            <View style={styles.totalFinalRow}>
              <Text style={styles.totalFinalLabel}>TOTAL</Text>
              <Text style={styles.totalFinalValue}>{formatCurrency(factura.total)}</Text>
            </View>
            {Number(factura.total_pagado) > 0 && (
              <>
                <View style={[styles.totalesRow, { marginTop: 8 }]}>
                  <Text style={[styles.totalesLabel, { color: '#16a34a' }]}>Cobrado</Text>
                  <Text style={[styles.totalesValue, { color: '#16a34a' }]}>-{formatCurrency(factura.total_pagado)}</Text>
                </View>
                <View style={[styles.totalesRow, { borderTopWidth: 1, borderTopColor: '#e4e4e7', paddingTop: 4 }]}>
                  <Text style={[styles.totalesLabel, { color: '#dc2626', fontFamily: 'Helvetica-Bold' }]}>PENDIENTE</Text>
                  <Text style={[styles.totalesValue, { color: '#dc2626' }]}>{formatCurrency(factura.total_pendiente)}</Text>
                </View>
              </>
            )}
          </View>
        </View>

        {/* HISTORIAL DE PAGOS */}
        {pagos.length > 0 && (
          <View style={styles.pagosSection}>
            <Text style={styles.pagosLabel}>Historial de pagos</Text>
            {pagos.map((p, i) => (
              <View key={i} style={styles.pagoRow}>
                <Text style={styles.pagoText}>{formatDate(p.fecha)} · {p.metodo}{p.referencia ? ` · ${p.referencia}` : ''}</Text>
                <Text style={styles.pagoImporte}>+{formatCurrency(p.importe)}</Text>
              </View>
            ))}
          </View>
        )}

        {/* NOTAS */}
        {factura.notas && (
          <View style={{ marginTop: 20, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#e4e4e7' }}>
            <Text style={{ fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#71717a', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>Notas</Text>
            <Text style={{ fontSize: 8.5, color: '#52525b' }}>{factura.notas}</Text>
          </View>
        )}

        {/* FOOTER */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>{empresa.nombre} · {empresa.nif ?? ''} · {empresa.email ?? ''}</Text>
          <Text style={styles.footerBadge}>Atlas</Text>
        </View>

      </Page>
    </Document>
  )
}
