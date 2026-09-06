import type { MetadataRoute } from "next"
import { SITE } from "@/lib/site/data"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // El panel de gestión interno no debe indexarse (ver también los
        // metadatos "robots: noindex" en (auth) y (dashboard)).
        disallow: ["/dashboard", "/login", "/registro", "/clientes", "/facturas", "/presupuestos", "/proyectos", "/configuracion", "/setup", "/api"],
      },
    ],
    sitemap: `${SITE.domain}/sitemap.xml`,
  }
}
