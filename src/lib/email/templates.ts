// Templates HTML de email — diseño premium tipo Linear/Stripe

export function contactoLeadEmailHTML({
  nombre,
  telefono,
  email,
  servicio,
  mensaje,
}: {
  nombre: string
  telefono: string
  email: string
  servicio?: string
  mensaje?: string
}) {
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Nueva solicitud de presupuesto — RY Forest</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;border:1px solid #e4e4e7;overflow:hidden;">
        <tr><td style="background:#14532d;padding:28px 40px;">
          <span style="color:#ffffff;font-size:20px;font-weight:700;">RY Forest</span>
          <span style="float:right;color:#bbf7d0;font-size:13px;">Nueva solicitud web</span>
        </td></tr>
        <tr><td style="padding:40px;">
          <h1 style="margin:0 0 20px;font-size:22px;font-weight:700;color:#09090b;">Nueva solicitud de presupuesto</h1>
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;border-radius:8px;">
            <tr><td style="padding:20px 24px;">
              <p style="margin:0 0 10px;font-size:14px;color:#27272a;"><strong>Nombre:</strong> ${nombre}</p>
              <p style="margin:0 0 10px;font-size:14px;color:#27272a;"><strong>Teléfono:</strong> ${telefono}</p>
              <p style="margin:0 0 10px;font-size:14px;color:#27272a;"><strong>Email:</strong> ${email}</p>
              ${servicio ? `<p style="margin:0 0 10px;font-size:14px;color:#27272a;"><strong>Servicio:</strong> ${servicio}</p>` : ''}
              ${mensaje ? `<p style="margin:10px 0 0;font-size:14px;color:#27272a;white-space:pre-wrap;"><strong>Mensaje:</strong><br>${mensaje}</p>` : ''}
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="background:#f4f4f5;border-top:1px solid #e4e4e7;padding:16px 40px;text-align:center;">
          <p style="margin:0;font-size:12px;color:#a1a1aa;">Formulario de contacto de ryforest.es</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export function presupuestoEmailHTML({
  clienteNombre,
  empresaNombre,
  presupuestoNumero,
  presupuestoTitulo,
  total,
  validez,
  enlacePublico,
}: {
  clienteNombre: string
  empresaNombre: string
  presupuestoNumero: string
  presupuestoTitulo: string
  total: string
  validez: string
  enlacePublico: string
}) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Presupuesto ${presupuestoNumero}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;border:1px solid #e4e4e7;overflow:hidden;">
        <!-- HEADER -->
        <tr>
          <td style="background:#09090b;padding:28px 40px;">
            <span style="color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.5px;">${empresaNombre}</span>
          </td>
        </tr>
        <!-- BODY -->
        <tr>
          <td style="padding:40px;">
            <p style="margin:0 0 8px;font-size:13px;color:#71717a;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Nuevo presupuesto</p>
            <h1 style="margin:0 0 24px;font-size:24px;font-weight:700;color:#09090b;line-height:1.2;">${presupuestoTitulo}</h1>
            <p style="margin:0 0 24px;font-size:15px;color:#52525b;line-height:1.6;">
              Hola <strong>${clienteNombre}</strong>,<br><br>
              Te adjuntamos el presupuesto <strong>${presupuestoNumero}</strong> con los detalles del trabajo solicitado.
            </p>
            <!-- INFO CARD -->
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;border-radius:8px;margin-bottom:28px;">
              <tr>
                <td style="padding:20px 24px;">
                  <table width="100%">
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid #e4e4e7;">
                        <span style="font-size:13px;color:#71717a;">Número</span>
                        <span style="float:right;font-size:13px;font-weight:600;color:#09090b;font-family:monospace;">${presupuestoNumero}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid #e4e4e7;">
                        <span style="font-size:13px;color:#71717a;">Válido hasta</span>
                        <span style="float:right;font-size:13px;font-weight:600;color:#09090b;">${validez}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:10px 0 6px;">
                        <span style="font-size:15px;font-weight:700;color:#09090b;">Total</span>
                        <span style="float:right;font-size:20px;font-weight:700;color:#2563eb;">${total}</span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
            <!-- CTA -->
            <table width="100%"><tr><td align="center">
              <a href="${enlacePublico}" style="display:inline-block;background:#2563eb;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 32px;border-radius:8px;margin-bottom:28px;">
                Ver presupuesto completo →
              </a>
            </td></tr></table>
            <p style="margin:0;font-size:13px;color:#a1a1aa;text-align:center;">
              El enlace es válido hasta el ${validez}. Si tienes alguna pregunta, responde a este email.
            </p>
          </td>
        </tr>
        <!-- FOOTER -->
        <tr>
          <td style="background:#f4f4f5;border-top:1px solid #e4e4e7;padding:20px 40px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#a1a1aa;">
              Enviado por <strong>${empresaNombre}</strong> usando Atlas
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export function facturaEmailHTML({
  clienteNombre,
  empresaNombre,
  facturaNumero,
  total,
  totalPendiente,
  vencimiento,
  enlacePublico,
}: {
  clienteNombre: string
  empresaNombre: string
  facturaNumero: string
  total: string
  totalPendiente: string
  vencimiento: string
  enlacePublico: string
}) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Factura ${facturaNumero}</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;border:1px solid #e4e4e7;overflow:hidden;">
        <tr>
          <td style="background:#09090b;padding:28px 40px;">
            <span style="color:#ffffff;font-size:20px;font-weight:700;">${empresaNombre}</span>
            <span style="float:right;background:#ffffff;color:#09090b;font-size:11px;font-weight:700;padding:4px 10px;border-radius:20px;">FACTURA</span>
          </td>
        </tr>
        <tr>
          <td style="padding:40px;">
            <p style="margin:0 0 8px;font-size:13px;color:#71717a;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Factura emitida</p>
            <h1 style="margin:0 0 24px;font-size:24px;font-weight:700;color:#09090b;">${facturaNumero}</h1>
            <p style="margin:0 0 24px;font-size:15px;color:#52525b;line-height:1.6;">
              Hola <strong>${clienteNombre}</strong>,<br><br>
              Te enviamos la factura correspondiente a los trabajos realizados.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;border-radius:8px;margin-bottom:28px;">
              <tr>
                <td style="padding:20px 24px;">
                  <table width="100%">
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid #e4e4e7;">
                        <span style="font-size:13px;color:#71717a;">Nº Factura</span>
                        <span style="float:right;font-size:13px;font-weight:600;font-family:monospace;">${facturaNumero}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid #e4e4e7;">
                        <span style="font-size:13px;color:#71717a;">Vencimiento</span>
                        <span style="float:right;font-size:13px;font-weight:600;">${vencimiento}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:6px 0;border-bottom:1px solid #e4e4e7;">
                        <span style="font-size:13px;color:#71717a;">Total factura</span>
                        <span style="float:right;font-size:13px;font-weight:600;">${total}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:10px 0 6px;">
                        <span style="font-size:15px;font-weight:700;color:#dc2626;">Pendiente de pago</span>
                        <span style="float:right;font-size:20px;font-weight:700;color:#dc2626;">${totalPendiente}</span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
            <table width="100%"><tr><td align="center">
              <a href="${enlacePublico}" style="display:inline-block;background:#09090b;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 32px;border-radius:8px;margin-bottom:28px;">
                Ver factura y descargar PDF →
              </a>
            </td></tr></table>
            <p style="margin:0;font-size:13px;color:#a1a1aa;text-align:center;">
              Para cualquier consulta, responde a este email.
            </p>
          </td>
        </tr>
        <tr>
          <td style="background:#f4f4f5;border-top:1px solid #e4e4e7;padding:20px 40px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#a1a1aa;">Enviado por <strong>${empresaNombre}</strong> usando Atlas</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

export function recordatorioPagoHTML({
  clienteNombre,
  empresaNombre,
  facturaNumero,
  totalPendiente,
  vencimiento,
  enlacePublico,
  diasVencida,
}: {
  clienteNombre: string
  empresaNombre: string
  facturaNumero: string
  totalPendiente: string
  vencimiento: string
  enlacePublico: string
  diasVencida: number
}) {
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Recordatorio de pago</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;border:1px solid #fca5a5;overflow:hidden;">
        <tr><td style="background:#dc2626;padding:28px 40px;">
          <span style="color:#ffffff;font-size:20px;font-weight:700;">${empresaNombre}</span>
          <span style="float:right;color:#fca5a5;font-size:13px;">⚠ Recordatorio de pago</span>
        </td></tr>
        <tr><td style="padding:40px;">
          <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:#09090b;">Factura ${diasVencida > 0 ? `vencida hace ${diasVencida} días` : 'próxima a vencer'}</h1>
          <p style="margin:0 0 24px;font-size:15px;color:#52525b;line-height:1.6;">
            Hola <strong>${clienteNombre}</strong>,<br><br>
            Te recordamos que la factura <strong>${facturaNumero}</strong> tiene un saldo pendiente de pago.
          </p>
          <div style="background:#fef2f2;border:1px solid #fca5a5;border-radius:8px;padding:20px 24px;margin-bottom:28px;text-align:center;">
            <p style="margin:0 0 4px;font-size:13px;color:#ef4444;">Importe pendiente</p>
            <p style="margin:0;font-size:32px;font-weight:700;color:#dc2626;">${totalPendiente}</p>
            <p style="margin:4px 0 0;font-size:12px;color:#ef4444;">Vencimiento: ${vencimiento}</p>
          </div>
          <table width="100%"><tr><td align="center">
            <a href="${enlacePublico}" style="display:inline-block;background:#dc2626;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 32px;border-radius:8px;">
              Ver factura →
            </a>
          </td></tr></table>
        </td></tr>
        <tr><td style="background:#f4f4f5;border-top:1px solid #e4e4e7;padding:16px 40px;text-align:center;">
          <p style="margin:0;font-size:12px;color:#a1a1aa;">Si ya has realizado el pago, por favor ignora este mensaje. · ${empresaNombre}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}
