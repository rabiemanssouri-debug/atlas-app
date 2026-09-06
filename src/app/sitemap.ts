import type { MetadataRoute } from "next"
import { SITE, SERVICIOS, BLOG_POSTS } from "@/lib/site/data"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/servicios",
    "/quienes-somos",
    "/casos-de-exito",
    "/blog",
    "/faq",
    "/contacto",
    "/aviso-legal",
    "/politica-de-privacidad",
    "/politica-de-cookies",
  ]

  const now = new Date()

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE.domain}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...SERVICIOS.map((s) => ({
      url: `${SITE.domain}/servicios/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...BLOG_POSTS.map((p) => ({
      url: `${SITE.domain}/blog/${p.slug}`,
      lastModified: new Date(p.fecha),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ]
}
