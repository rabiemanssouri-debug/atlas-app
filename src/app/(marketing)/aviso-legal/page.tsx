import type { Metadata } from "next"
import Link from "next/link"
import { SITE } from "@/lib/site/data"

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Aviso legal de RY Forest conforme a la Ley de Servicios de la Sociedad de la Información (LSSI-CE).",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE.domain}/aviso-legal` },
}

export default function AvisoLegalPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-16">
      <nav className="mb-4 text-xs text-zinc-500">
        <Link href="/" className="hover:text-zinc-800">Inicio</Link> · <span>Aviso legal</span>
      </nav>
      <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">Aviso legal</h1>

      <div className="mt-3 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
        ⚠️ Página pendiente de completar con los datos legales reales de la empresa (razón
        social, NIF/CIF y datos registrales) antes de publicar la web. Los campos marcados entre
        corchetes son marcadores de posición.
      </div>

      <div className="mt-8 ry-prose">
        <h2>1. Datos identificativos</h2>
        <p>
          En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la
          Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los
          siguientes datos:
        </p>
        <ul>
          <li><strong>Denominación comercial:</strong> {SITE.brand}</li>
          <li><strong>Razón social:</strong> {SITE.legalName}</li>
          <li><strong>NIF/CIF:</strong> {SITE.nif}</li>
          <li><strong>Domicilio:</strong> {SITE.addressFull}</li>
          <li><strong>Email:</strong> {SITE.email}</li>
          <li><strong>Teléfono:</strong> {SITE.phonesDisplay.join(" / ")}</li>
        </ul>

        <h2>2. Objeto</h2>
        <p>
          El presente aviso legal regula el uso del sitio web {SITE.domain} (en adelante, el
          &quot;sitio web&quot;), del que es titular {SITE.brand}. La navegación por el sitio web
          atribuye la condición de usuario del mismo e implica la aceptación de las condiciones
          incluidas en este aviso legal.
        </p>

        <h2>3. Condiciones de uso</h2>
        <p>
          El usuario se compromete a hacer un uso adecuado de los contenidos del sitio web y a no
          emplearlos para incurrir en actividades ilícitas o contrarias a la buena fe y al orden
          público; difundir contenidos de carácter racista, xenófobo o pornográfico; provocar
          daños en los sistemas físicos y lógicos del sitio web, de sus proveedores o de terceras
          personas.
        </p>

        <h2>4. Propiedad intelectual e industrial</h2>
        <p>
          Todos los contenidos del sitio web (textos, fotografías, gráficos, imágenes, iconos,
          tecnología, software, diseño gráfico y códigos fuente) son propiedad de {SITE.brand} o,
          en su caso, dispone de licencia o autorización expresa para su uso. Queda prohibida su
          reproducción, distribución o comunicación pública total o parcial sin la autorización
          expresa de {SITE.brand}.
        </p>

        <h2>5. Exclusión de responsabilidad</h2>
        <p>
          {SITE.brand} no se hace responsable de los daños y perjuicios que pudieran derivarse de
          interferencias, interrupciones, virus informáticos, averías telefónicas o
          desconexiones en el funcionamiento operativo del sistema electrónico, motivadas por
          causas ajenas a {SITE.brand}.
        </p>

        <h2>6. Legislación aplicable</h2>
        <p>
          Las presentes condiciones se rigen por la legislación española. Para la resolución de
          cualquier controversia, las partes se someten a los Juzgados y Tribunales del domicilio
          de {SITE.brand}, salvo que la ley aplicable disponga otra cosa.
        </p>
      </div>
    </section>
  )
}
