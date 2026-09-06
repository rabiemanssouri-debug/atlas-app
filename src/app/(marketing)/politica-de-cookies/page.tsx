import type { Metadata } from "next"
import Link from "next/link"
import { SITE } from "@/lib/site/data"

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Política de cookies de RY Forest: qué cookies usamos, con qué finalidad y cómo desactivarlas.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE.domain}/politica-de-cookies` },
}

export default function CookiesPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-16">
      <nav className="mb-4 text-xs text-zinc-500">
        <Link href="/" className="hover:text-zinc-800">Inicio</Link> · <span>Política de cookies</span>
      </nav>
      <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">Política de cookies</h1>

      <div className="mt-8 ry-prose">
        <h2>¿Qué son las cookies?</h2>
        <p>
          Las cookies son pequeños archivos que se almacenan en tu navegador cuando visitas un
          sitio web. Se usan para recordar tus preferencias, mejorar la experiencia de navegación
          y, en algunos casos, obtener estadísticas de uso.
        </p>

        <h2>Cookies que utilizamos</h2>
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Finalidad</th>
              <th>¿Requiere consentimiento?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Necesarias</td>
              <td>
                Recordar tu decisión sobre el banner de cookies (ry_cookie_consent) y
                funcionamiento básico del sitio.
              </td>
              <td>No</td>
            </tr>
            <tr>
              <td>Analíticas (Google Analytics, si está activo)</td>
              <td>Analizar de forma agregada cómo se usa el sitio web para mejorarlo.</td>
              <td>Sí</td>
            </tr>
          </tbody>
        </table>
        <p className="text-sm text-zinc-500">
          No instalamos cookies analíticas ni de publicidad hasta que aceptas expresamente su uso
          en el banner de cookies.
        </p>

        <h2>Cómo gestionar las cookies</h2>
        <p>
          Puedes aceptar, rechazar o configurar las cookies desde el banner que aparece en tu
          primera visita al sitio web. También puedes eliminar o bloquear las cookies en
          cualquier momento desde la configuración de tu navegador:
        </p>
        <ul>
          <li>Google Chrome: Configuración → Privacidad y seguridad → Cookies</li>
          <li>Mozilla Firefox: Opciones → Privacidad y seguridad</li>
          <li>Safari: Preferencias → Privacidad</li>
          <li>Microsoft Edge: Configuración → Cookies y permisos del sitio</li>
        </ul>

        <h2>Más información</h2>
        <p>
          Para más información sobre el tratamiento de tus datos personales, consulta nuestra{" "}
          <Link href="/politica-de-privacidad">política de privacidad</Link>. Para cualquier
          duda, escríbenos a <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>
      </div>
    </section>
  )
}
