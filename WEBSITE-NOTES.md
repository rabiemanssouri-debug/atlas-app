# Web pública de RY Forest — notas de esta implementación

Este documento resume qué se ha construido en `src/app/(marketing)/` y qué
queda pendiente antes de publicar la web en producción. Sirve como guía para
completar el resto siguiendo el mismo patrón.

## Qué incluye esta entrega

- **Home** (`/`) con hero, bloque de confianza, servicios, zona de servicio,
  bloque de reputación (sin datos inventados), blog destacado y CTA final.
- **8 páginas de servicio** completas en `/servicios/*` (desbroce, tala,
  poda, franja de incendios, mantenimiento de jardines, vallados, residuos
  vegetales y paisajismo), cada una con respuesta directa AEO/GEO, qué
  incluye, tipos de terreno, normativa (cuando aplica), precios orientativos
  y FAQ con schema `FAQPage`.
- **Quiénes somos**, **Proyectos** (`/casos-de-exito`), **Blog** (índice + 3
  artículos completos), **FAQ general** (12 preguntas) y **Contacto** con
  formulario funcional (envía email vía Resend).
- Legales: **Aviso legal**, **Política de privacidad**, **Política de
  cookies** — con placeholders claramente marcados donde faltan datos reales.
- SEO técnico: metadatos por página, `sitemap.xml`, `robots.txt`, JSON-LD
  (`Organization`, `ProfessionalService`, `Service`, `FAQPage`,
  `BreadcrumbList`, `Article`).
- Cookies/RGPD: banner de consentimiento (aceptar/rechazar/configurar), sin
  carga de cookies analíticas hasta aceptar.
- Seguridad: cabeceras HTTP (HSTS, CSP, X-Frame-Options, etc.) en
  `next.config.ts`; honeypot + rate-limit básico en el formulario de
  contacto; rutas del panel interno marcadas `noindex`.
- El panel de gestión (Atlas, CRM de piscinas/reformas) sigue intacto en
  `/dashboard`, `/clientes`, `/facturas`, `/presupuestos`, `/proyectos`,
  `/configuracion`, protegido por `src/proxy.ts`. Se corrigió un bug del
  middleware que exigía sesión de Supabase en **todas** las rutas (incluida
  la web pública): ahora solo se comprueba la sesión en las rutas del panel.

## ⚠️ Pendiente antes de publicar

1. **Datos legales reales**: razón social y NIF/CIF en
   `src/lib/site/data.ts` (`SITE.legalName`, `SITE.nif`) — se usan en Aviso
   Legal y Política de Privacidad. Son obligatorios por la LSSI-CE/RGPD.
2. **Logo y favicon**: no se ha podido incrustar el logo real (llegó como
   imagen en el chat, no como archivo). Sustituir `src/app/favicon.ico` y
   añadir `public/logo.png` (referenciado en `src/lib/site/schema.ts`).
3. **Catalán**: toda la web está en castellano. La estructura de datos
   (`src/lib/site/data.ts`) está pensada para añadir un locale más adelante
   (`next-intl` o similar), pero la traducción no está hecha.
4. **7 artículos de blog restantes** (de los 10 sugeridos originalmente):
   diferencias entre tipos de poda, preparar el jardín para el verano,
   trámites para talar un árbol, ventajas de triturar vs quemar restos,
   mantenimiento para comunidades de vecinos, franja perimetral en detalle,
   servicios forestales para ayuntamientos. Seguir el patrón de
   `BlogPostTemplate`.
5. **Fotos reales y proyectos**: `/casos-de-exito` está preparada mas sin
   fotos ni casos reales (no se han inventado testimonios ni cifras de
   reseñas). Sustituir el bloque "Próximamente" por proyectos reales con
   fotos de antes/después en cuanto estén disponibles.
6. **Variables de entorno** a configurar en el hosting:
   - `RESEND_API_KEY` — para que funcione el formulario de `/contacto`
     (usa `Resend`, ya integrado en el proyecto). Verificar un dominio en
     Resend y cambiar el remitente `onboarding@resend.dev` en
     `src/app/api/contacto/route.ts` por uno del dominio propio.
   - `NEXT_PUBLIC_GTM_ID` — opcional, activa Google Tag Manager (solo se
     carga tras aceptar cookies analíticas). Sin esta variable no se carga
     ningún script de analítica.
   - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — ya
     existentes, necesarias para el panel interno (no afectan a la web
     pública tras el arreglo del middleware).
7. **Google Search Console / GA4**: dar de alta el dominio, verificar
   propiedad y enviar `https://www.ryforest.com/sitemap.xml`.
8. **Google Ads**: cada página de servicio puede usarse como landing page
   por campaña (desbroce, tala/poda, franja de incendios, mantenimiento).
   Configurar conversiones en GTM para: envío del formulario de contacto,
   clic en teléfono (`tel:`) y clic en WhatsApp.
9. **Hardening de servidor** (fuera del alcance del código de la app):
   WAF/Cloudflare, backups automáticos del proyecto Supabase, 2FA para los
   accesos de administración del hosting/Supabase, límite de intentos de
   login a nivel de infraestructura. Las cabeceras de seguridad de
   aplicación ya están en `next.config.ts`.
