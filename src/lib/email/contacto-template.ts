// Email interno que recibe RY Forest cuando alguien envía el formulario de
// contacto de la web pública. Mismo estilo que el resto de plantillas de
// email de la app (ver src/lib/email/templates.ts).

export function contactoEmailHTML({
  nombre,
  telefono,
  email,
  servicio,
  municipio,
  mensaje,
}: {
  nombre: string
  telefono: string
  email?: string
  servicio?: string
  municipio?: string
  mensaje: string
}) {
  const row = (label: string, value?: string) =>
    value
      ? `<tr><td style="padding:6px 0;border-bottom:1px solid #e4e4e7;">
           <span style="font-size:13px;color:#71717a;">${label}</span>
           <span style="float:right;font-size:13px;font-weight:600;color:#09090b;">${value}</span>
         </td></tr>`
      : ""

  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>Nueva solicitud — RY Forest</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:40px 0;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;border:1px solid #e4e4e7;overflow:hidden;">
        <tr>
          <td style="background:#0f2f22;padding:28px 40px;">
            <span style="color:#ffffff;font-size:20px;font-weight:700;">RY Forest</span>
          </td>
        </tr>
        <tr>
          <td style="padding:40px;">
            <p style="margin:0 0 8px;font-size:13px;color:#71717a;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;">Nueva solicitud desde la web</p>
            <h1 style="margin:0 0 24px;font-size:22px;font-weight:700;color:#09090b;">${nombre}</h1>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f6f3ea;border-radius:8px;margin-bottom:24px;">
              <tr><td style="padding:16px 20px;">
                <table width="100%">
                  ${row("Teléfono", telefono)}
                  ${row("Email", email)}
                  ${row("Servicio", servicio)}
                  ${row("Municipio", municipio)}
                </table>
              </td></tr>
            </table>
            <p style="margin:0 0 4px;font-size:13px;color:#71717a;font-weight:600;">Mensaje</p>
            <p style="margin:0;font-size:15px;color:#27272a;line-height:1.6;white-space:pre-wrap;">${mensaje}</p>
          </td>
        </tr>
        <tr>
          <td style="background:#f4f4f5;border-top:1px solid #e4e4e7;padding:16px 40px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#a1a1aa;">Enviado automáticamente desde el formulario de contacto de ryforest.com</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}
