import type { Metadata } from "next"
import Link from "next/link"
import { SITE } from "@/lib/site/data"

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Política de privacidad de RY Forest conforme al RGPD y la LOPDGDD.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE.domain}/politica-de-privacidad` },
}

export default function PrivacidadPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-16">
      <nav className="mb-4 text-xs text-zinc-500">
        <Link href="/" className="hover:text-zinc-800">Inicio</Link> · <span>Política de privacidad</span>
      </nav>
      <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">Política de privacidad</h1>

      <div className="mt-3 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
        ⚠️ Completar la razón social y el NIF/CIF reales antes de publicar. Si en el futuro se
        contrata un proveedor de hosting, email marketing o analítica adicional, debe añadirse a
        la lista de encargados del tratamiento.
      </div>

      <div className="mt-8 ry-prose">
        <h2>1. Responsable del tratamiento</h2>
        <ul>
          <li><strong>Responsable:</strong> {SITE.legalName} ({SITE.brand})</li>
          <li><strong>NIF/CIF:</strong> {SITE.nif}</li>
          <li><strong>Domicilio:</strong> {SITE.addressFull}</li>
          <li><strong>Email de contacto:</strong> {SITE.email}</li>
        </ul>

        <h2>2. Qué datos recogemos</h2>
        <p>A través del formulario de contacto de este sitio web recogemos los siguientes datos:</p>
        <ul>
          <li>Nombre y apellidos</li>
          <li>Teléfono de contacto</li>
          <li>Correo electrónico (opcional)</li>
          <li>Municipio de la finca y servicio solicitado (opcional)</li>
          <li>El contenido del mensaje que nos envíes</li>
        </ul>
        <p>
          También podemos recoger datos técnicos de navegación (dirección IP, tipo de
          navegador) con fines de seguridad y, si aceptas las cookies analíticas, de estadística
          de uso del sitio web.
        </p>

        <h2>3. Con qué finalidad tratamos tus datos</h2>
        <ul>
          <li>Responder a tus solicitudes de información o presupuesto.</li>
          <li>Gestionar la relación comercial en caso de contratar nuestros servicios.</li>
          <li>Analizar el uso del sitio web (solo si aceptas cookies analíticas).</li>
        </ul>

        <h2>4. Legitimación</h2>
        <p>
          La base legal para el tratamiento de tus datos es el consentimiento que nos otorgas al
          marcar la casilla de aceptación al enviar el formulario de contacto, así como el
          interés legítimo en responder a tu solicitud.
        </p>

        <h2>5. Conservación de los datos</h2>
        <p>
          Conservaremos tus datos mientras exista una relación comercial o hasta que solicites su
          supresión, y en todo caso durante los plazos legalmente exigibles para atender posibles
          responsabilidades.
        </p>

        <h2>6. Destinatarios y encargados del tratamiento</h2>
        <p>
          Tus datos no se ceden a terceros salvo obligación legal. Utilizamos proveedores
          tecnológicos (por ejemplo, servicios de envío de email y alojamiento web) que actúan
          como encargados del tratamiento bajo contrato conforme al RGPD, y que solo tratan tus
          datos para prestarnos el servicio contratado.
        </p>

        <h2>7. Tus derechos</h2>
        <p>
          Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición,
          limitación del tratamiento y portabilidad de los datos escribiendo a{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>, indicando el derecho que deseas
          ejercer y adjuntando copia de un documento que acredite tu identidad. También tienes
          derecho a presentar una reclamación ante la Agencia Española de Protección de Datos
          (www.aepd.es) si consideras que el tratamiento no se ajusta a la normativa vigente.
        </p>

        <h2>8. Medidas de seguridad</h2>
        <p>
          Aplicamos las medidas técnicas y organizativas necesarias para garantizar la seguridad
          de tus datos personales y evitar su alteración, pérdida, tratamiento o acceso no
          autorizado.
        </p>
      </div>
    </section>
  )
}
